import { NextRequest, NextResponse } from 'next/server'
import mammoth from 'mammoth'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { isStudioApiRequest, studioApiUnauthorized } from '@/lib/studio-api-auth'
import { getSanityWriteClient } from '@/cms/lib/writeClient'
import type { UploadedDocxImageRef } from '@/cms/lib/studio/docxToPortableText'
import {
  extractCaseStudyFromHtmlAndImages,
  extractCaseStudyFromPlainText,
} from '@/cms/lib/studio/caseStudyDocImport'

const MAX_FILE_BYTES = 15 * 1024 * 1024 // 15 MB

type PdfTextItem = {
  str?: string
  hasEOL?: boolean
  transform?: number[]
}

async function extractLinesFromPdfBuffer(pdfBuffer: Buffer): Promise<string> {
  const pdfDoc = await getDocument({ data: new Uint8Array(pdfBuffer) }).promise
  const pages: string[] = []

  for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum)
    const content = await page.getTextContent()
    const lines: string[] = []
    let currentLine = ''
    let lastY: number | null = null

    for (const rawItem of content.items) {
      const item = rawItem as PdfTextItem
      const chunk = (item.str || '').trimEnd()
      const y = Array.isArray(item.transform) ? item.transform[5] : null

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2.5) {
        if (currentLine.trim()) lines.push(currentLine.trim())
        currentLine = chunk.trimStart()
      } else if (chunk) {
        currentLine = currentLine ? `${currentLine} ${chunk.trimStart()}` : chunk.trimStart()
      }

      if (item.hasEOL && currentLine.trim()) {
        lines.push(currentLine.trim())
        currentLine = ''
      }

      if (y !== null) lastY = y
    }

    if (currentLine.trim()) lines.push(currentLine.trim())
    if (lines.length > 0) pages.push(lines.join('\n'))
  }

  return pages.join('\n\n')
}

export async function POST(request: NextRequest) {
  if (!isStudioApiRequest(request)) {
    return studioApiUnauthorized()
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: 'Missing Word (.docx) or PDF (.pdf) upload' },
        { status: 400 },
      )
    }

    const lowerName = file.name.toLowerCase()
    const isDocx = lowerName.endsWith('.docx')
    const isPdf = lowerName.endsWith('.pdf')

    if (!isDocx && !isPdf) {
      return NextResponse.json(
        { ok: false, error: 'Only Word (.docx) or PDF (.pdf) files are supported' },
        { status: 400 },
      )
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'File exceeds the 15 MB maximum limit' },
        { status: 400 },
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const canUploadAssets = Boolean(process.env.SANITY_API_WRITE_TOKEN)
    const writeClient = canUploadAssets ? getSanityWriteClient() : null

    if (isPdf) {
      const rawText = await extractLinesFromPdfBuffer(buffer)
      if (!rawText.trim()) {
        return NextResponse.json(
          { ok: false, error: 'No readable text could be extracted from this PDF.' },
          { status: 400 },
        )
      }

      const extracted = extractCaseStudyFromPlainText(rawText)
      let pdfAssetRef: string | undefined
      let pendingPdf: { base64: string; filename: string; contentType: string } | undefined

      if (writeClient) {
        try {
          const uploadedPdf = await writeClient.assets.upload('file', buffer, {
            filename: file.name,
            contentType: 'application/pdf',
          })
          pdfAssetRef = uploadedPdf._id
        } catch {
          // Fall back to client-side Sanity Studio upload
        }
      }
      if (!pdfAssetRef) {
        pendingPdf = {
          base64: buffer.toString('base64'),
          filename: file.name,
          contentType: 'application/pdf',
        }
      }

      return NextResponse.json({
        ok: true,
        fileType: 'pdf',
        fileName: file.name,
        extracted,
        pdfAssetRef,
        pendingPdf,
        pendingImages: [],
        imageCount: 0,
      })
    }

    // Word .docx path
    const uploadedImageRefs = new Map<string, UploadedDocxImageRef>()
    const pendingImages: Array<{
      placeholderRef: string
      base64: string
      contentType: string
      filename: string
      alt?: string
    }> = []
    let imgCounter = 0

    const result = await mammoth.convertToHtml(
      { buffer },
      {
        styleMap: [
          "p[style-name='Title'] => h1:fresh",
          "p.Title => h1:fresh",
          "p[style-name='Subtitle'] => p:fresh",
        ],
        convertImage: mammoth.images.imgElement(async (image) => {
          imgCounter += 1
          const placeholderSrc = `__docx_img_${imgCounter}__`
          const imageAlt =
            'altText' in image && typeof (image as { altText?: unknown }).altText === 'string'
              ? (image as { altText?: string }).altText
              : undefined

          try {
            const imgBuffer = await image.readAsBuffer()
            if (!imgBuffer || imgBuffer.length === 0) {
              return { src: '', alt: imageAlt || '' }
            }
            const contentType = image.contentType || 'image/png'
            const ext = contentType.split('/')[1]?.replace(/[^a-z0-9]/gi, '') || 'png'
            const filename = `case-study-docx-${imgCounter}.${ext}`

            if (writeClient) {
              try {
                const uploaded = await writeClient.assets.upload('image', imgBuffer, {
                  filename,
                  contentType,
                })
                const dims = uploaded.metadata?.dimensions
                uploadedImageRefs.set(placeholderSrc, {
                  assetRef: uploaded._id,
                  alt: imageAlt || undefined,
                  width: dims?.width,
                  height: dims?.height,
                })
                return { src: placeholderSrc, alt: imageAlt || '' }
              } catch {
                // Fall back to client-side Sanity Studio upload
              }
            }

            const pendingRef = `__pending_docx_img_${imgCounter}__`
            uploadedImageRefs.set(placeholderSrc, {
              assetRef: pendingRef,
              alt: imageAlt || undefined,
            })
            pendingImages.push({
              placeholderRef: pendingRef,
              base64: imgBuffer.toString('base64'),
              contentType,
              filename,
              alt: imageAlt || undefined,
            })
          } catch {
            // Skip unreadable image element
          }

          return { src: placeholderSrc, alt: imageAlt || '' }
        }),
      },
    )

    const extracted = extractCaseStudyFromHtmlAndImages(result.value, uploadedImageRefs)
    if (!extracted.title && !extracted.challengeContent?.length && !extracted.approachContent?.length) {
      return NextResponse.json(
        { ok: false, error: 'Could not extract readable case study content from this Word document.' },
        { status: 400 },
      )
    }

    return NextResponse.json({
      ok: true,
      fileType: 'docx',
      fileName: file.name,
      extracted,
      pendingImages,
      imageCount: uploadedImageRefs.size,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to parse document'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
