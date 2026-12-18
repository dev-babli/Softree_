import { NextRequest, NextResponse } from 'next/server'
import mammoth from 'mammoth'
import { isStudioApiRequest, studioApiUnauthorized } from '@/lib/studio-api-auth'
import { getSanityWriteClient } from '@/cms/lib/writeClient'
import {
  estimateReadingTimeFromBlocks,
  extractBlogFieldsFromDocx,
  htmlToPortableTextBlocks,
} from '@/cms/lib/studio/docxToPortableText'

const MAX_DOCX_BYTES = 10 * 1024 * 1024 // 10 MB

export async function POST(request: NextRequest) {
  if (!isStudioApiRequest(request)) {
    return studioApiUnauthorized()
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: 'Missing .docx file upload' },
        { status: 400 },
      )
    }

    if (!file.name.toLowerCase().endsWith('.docx')) {
      return NextResponse.json(
        { ok: false, error: 'Only .docx Word documents are supported' },
        { status: 400 },
      )
    }

    if (file.size > MAX_DOCX_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'File exceeds the 10 MB maximum size limit' },
        { status: 400 },
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const uploadedImageRefs = new Map<
      string,
      { assetRef: string; alt?: string; width?: number; height?: number }
    >()
    const pendingImages: Array<{
      placeholderRef: string
      base64: string
      contentType: string
      filename: string
      alt?: string
    }> = []
    const canUploadImages = Boolean(process.env.SANITY_API_WRITE_TOKEN)
    const writeClient = canUploadImages ? getSanityWriteClient() : null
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
            const filename = `blog-docx-${imgCounter}.${ext}`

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
                // Fall back to client-side Sanity Studio upload if server upload fails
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
            // Skip unreadable image elements without failing text extraction
          }

          return {
            src: placeholderSrc,
            alt: imageAlt || '',
          }
        }),
      },
    )

    const rawBlocks = htmlToPortableTextBlocks(result.value, uploadedImageRefs)
    if (rawBlocks.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: 'No readable headings, paragraphs, or lists were found in the .docx file',
        },
        { status: 400 },
      )
    }

    const { body: blocks, extracted } = extractBlogFieldsFromDocx(rawBlocks, result.value)

    return NextResponse.json({
      ok: true,
      fileName: file.name,
      blocks,
      extracted,
      pendingImages,
      readingTimeMinutes: estimateReadingTimeFromBlocks(blocks),
      imageCount: uploadedImageRefs.size,
      warnings: result.messages.map((m) => m.message),
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to parse Word document'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
