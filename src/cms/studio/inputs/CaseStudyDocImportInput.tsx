'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import { PatchEvent, set, useClient, useFormCallbacks, useFormValue } from 'sanity'
import { UploadIcon } from '@sanity/icons'
import { Badge, Box, Button, Card, Flex, Inline, Stack, Text } from '@sanity/ui'
import { computeSixteenByNineCrop } from '@/cms/lib/studio/docxToPortableText'
import type { ExtractedCaseStudyData } from '@/cms/lib/studio/caseStudyDocImport'

type PendingImage = {
  placeholderRef: string
  base64: string
  contentType: string
  filename: string
  alt?: string
}

type PendingPdf = {
  base64: string
  filename: string
  contentType: string
}

function base64ToBlob(base64: string, contentType: string): Blob {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new Blob([bytes], { type: contentType })
}

export default function CaseStudyDocImportInput() {
  const studioClient = useClient({ apiVersion: '2026-05-21' })
  const { onChange } = useFormCallbacks()
  const rawDoc = useFormValue([]) as Record<string, unknown> | undefined
  const doc = useMemo(() => rawDoc || {}, [rawDoc])

  const inputRef = useRef<HTMLInputElement | null>(null)
  const [importing, setImporting] = useState(false)
  const [overwriteMode, setOverwriteMode] = useState<'fill-empty' | 'overwrite'>('overwrite')
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; message: string; fields?: string[] } | null>(null)

  const handleFile = useCallback(
    async (file: File | null | undefined) => {
      if (!file) return
      const lower = file.name.toLowerCase()
      if (!lower.endsWith('.docx') && !lower.endsWith('.pdf')) {
        setStatus({ type: 'err', message: 'Please choose a .docx Word document or .pdf file.' })
        return
      }
      if (file.size > 15 * 1024 * 1024) {
        setStatus({ type: 'err', message: 'File exceeds the 15 MB limit.' })
        return
      }

      setImporting(true)
      setStatus(null)
      try {
        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/studio/import-case-study', {
          method: 'POST',
          headers: { 'x-softree-studio': '1' },
          body: formData,
        })
        const data = (await res.json()) as {
          ok: boolean
          error?: string
          fileName?: string
          extracted?: ExtractedCaseStudyData
          pdfAssetRef?: string
          pendingPdf?: PendingPdf
          pendingImages?: PendingImage[]
        }

        if (!res.ok || !data.ok || !data.extracted) {
          throw new Error(data.error || 'Failed to extract case study fields')
        }

        const extracted = data.extracted

        // Resolve any client-pending .docx images via Studio's authenticated client
        const resolvedMap = new Map<
          string,
          { assetRef: string; crop?: Record<string, unknown>; hotspot?: Record<string, unknown> }
        >()

        if (Array.isArray(data.pendingImages) && data.pendingImages.length > 0) {
          await Promise.all(
            data.pendingImages.map(async (item) => {
              try {
                const blob = base64ToBlob(item.base64, item.contentType || 'image/png')
                const uploaded = await studioClient.assets.upload('image', blob, {
                  filename: item.filename,
                  contentType: item.contentType || 'image/png',
                })
                const dims = uploaded.metadata?.dimensions
                const { crop, hotspot } = computeSixteenByNineCrop(dims?.width, dims?.height)
                resolvedMap.set(item.placeholderRef, {
                  assetRef: uploaded._id,
                  ...(crop ? { crop } : {}),
                  hotspot,
                })
              } catch {
                // Skip unresolved image
              }
            }),
          )
        }

        let pdfAssetRef = data.pdfAssetRef
        if (!pdfAssetRef && data.pendingPdf) {
          try {
            const pdfBlob = base64ToBlob(data.pendingPdf.base64, 'application/pdf')
            const uploadedPdf = await studioClient.assets.upload('file', pdfBlob, {
              filename: data.pendingPdf.filename,
              contentType: 'application/pdf',
            })
            pdfAssetRef = uploadedPdf._id
          } catch {
            // Continue with text extraction even if PDF attachment fails
          }
        }

        const replace = overwriteMode === 'overwrite'
        const patches: ReturnType<typeof set>[] = []
        const populated: string[] = []

        const shouldSetString = (val: unknown, current: unknown) =>
          typeof val === 'string' && val.trim().length > 0 && (replace || !String(current || '').trim())

        const shouldSetArray = (val: unknown, current: unknown) =>
          Array.isArray(val) && val.length > 0 && (replace || !Array.isArray(current) || current.length === 0)

        if (shouldSetString(extracted.category, doc.category)) {
          patches.push(set(extracted.category, ['category']))
          patches.push(set('enterprise-case-study', ['detailLayout']))
          populated.push('Category')
        }
        if (shouldSetString(extracted.title, doc.title)) {
          patches.push(set(extracted.title, ['title']))
          populated.push('Title')
        }
        const curSlug = (doc.slug as { current?: string } | undefined)?.current
        if (extracted.slug && (replace || !curSlug || curSlug === 'untitled')) {
          patches.push(set({ _type: 'slug', current: extracted.slug }, ['slug']))
          populated.push('Slug')
        }
        if (shouldSetString(extracted.heroTitleHighlight, doc.heroTitleHighlight)) {
          patches.push(set(extracted.heroTitleHighlight, ['heroTitleHighlight']))
        }
        if (shouldSetString(extracted.industry, doc.industry)) {
          patches.push(set(extracted.industry, ['industry']))
          populated.push('Industry')
        }
        if (shouldSetString(extracted.projectType, doc.projectType)) {
          patches.push(set(extracted.projectType, ['projectType']))
          populated.push('Project Type')
        }
        if (shouldSetString(extracted.region, doc.region)) {
          patches.push(set(extracted.region, ['region']))
          populated.push('Region')
        }
        if (shouldSetString(extracted.engagementType, doc.engagementType)) {
          patches.push(set(extracted.engagementType, ['engagementType']))
          populated.push('Engagement')
        }
        const resolvedClientDetails =
          extracted.clientDetails ||
          (extracted.client ? `${extracted.client} partnered with Softree Technology to deliver this solution.` : undefined)
        if (shouldSetString(resolvedClientDetails, doc.clientDetails)) {
          patches.push(set(resolvedClientDetails, ['clientDetails']))
          populated.push('Client Details')
        }
        if (shouldSetString(extracted.servicesProvided, doc.servicesProvided)) {
          patches.push(set(extracted.servicesProvided, ['servicesProvided']))
          populated.push('Services Provided')
        }
        if (shouldSetString(extracted.excerpt, doc.excerpt)) {
          patches.push(set(extracted.excerpt, ['excerpt']))
          populated.push('Excerpt')
        }
        if (shouldSetArray(extracted.challengeContent, doc.challengeContent)) {
          patches.push(set(extracted.challengeContent, ['challengeContent']))
          populated.push('The Challenge')
        }
        if (shouldSetArray(extracted.challengeCards, doc.challengeCards)) {
          patches.push(set(extracted.challengeCards, ['challengeCards']))
          populated.push('Challenge Cards')
        }
        if (shouldSetArray(extracted.approachContent, doc.approachContent)) {
          patches.push(set(extracted.approachContent, ['approachContent']))
          populated.push('Our Approach / Solution')
        }
        if (shouldSetString(extracted.solutionSummary, doc.solutionSummary)) {
          patches.push(set(extracted.solutionSummary, ['solutionSummary']))
        }
        if (shouldSetArray(extracted.solutionFeatures, doc.solutionFeatures)) {
          patches.push(set(extracted.solutionFeatures, ['solutionFeatures']))
        }
        if (shouldSetArray(extracted.highlights, doc.highlights)) {
          patches.push(set(extracted.highlights, ['highlights']))
          populated.push('Hero Highlights')
        }
        if (extracted.architectureDiagram && (replace || !doc.architectureDiagram)) {
          patches.push(set(extracted.architectureDiagram, ['architectureDiagram']))
          populated.push('Architecture')
        }
        if (shouldSetArray(extracted.technologies, doc.technologies)) {
          patches.push(set(extracted.technologies, ['technologies']))
          populated.push('Technologies Used')
        }
        if (shouldSetString(extracted.techStackSummary, doc.techStackSummary)) {
          patches.push(set(extracted.techStackSummary, ['techStackSummary']))
        }
        if (shouldSetArray(extracted.faqs, doc.faqSchema)) {
          patches.push(set(extracted.faqs, ['faqSchema']))
          populated.push(`${extracted.faqs!.length} FAQs`)
        }
        if (shouldSetString(extracted.relatedServiceTitle, doc.relatedServiceTitle)) {
          patches.push(set(extracted.relatedServiceTitle, ['relatedServiceTitle']))
          populated.push('Related Service')
        }
        if (shouldSetString(extracted.relatedServiceUrl, doc.relatedServiceUrl)) {
          patches.push(set(extracted.relatedServiceUrl, ['relatedServiceUrl']))
        }
        if (shouldSetString(extracted.ctaHeadline, doc.ctaHeadline)) {
          patches.push(set(extracted.ctaHeadline, ['ctaHeadline']))
        }
        if (shouldSetString(extracted.ctaSubtext, doc.ctaSubtext)) {
          patches.push(set(extracted.ctaSubtext, ['ctaSubtext']))
        }
        if (shouldSetString(extracted.ctaButtonText, doc.ctaButtonText)) {
          patches.push(set(extracted.ctaButtonText, ['ctaButtonText']))
        }
        if (shouldSetString(extracted.metaTitle, doc.metaTitle)) {
          patches.push(set(extracted.metaTitle, ['metaTitle']))
          populated.push('SEO Title')
        }
        if (shouldSetString(extracted.metaDescription, doc.metaDescription)) {
          patches.push(set(extracted.metaDescription, ['metaDescription']))
          populated.push('SEO Description')
        }

        // Resolve Cover Image
        if (extracted.mainImage?.asset?._ref) {
          let imgNode = extracted.mainImage
          if (imgNode.asset._ref.startsWith('__pending_docx_img_')) {
            const hit = resolvedMap.get(imgNode.asset._ref)
            if (hit) {
              imgNode = {
                ...imgNode,
                asset: { _type: 'reference', _ref: hit.assetRef },
                ...(hit.crop ? { crop: hit.crop } : {}),
                ...(hit.hotspot ? { hotspot: hit.hotspot } : {}),
              }
            }
          }
          if (!imgNode.asset._ref.startsWith('__pending_') && (replace || !(doc.mainImage as { asset?: unknown } | undefined)?.asset)) {
            patches.push(set(imgNode, ['mainImage']))
            populated.push('Cover Image')
          }
        }

        // Resolve Gallery visuals
        if (Array.isArray(extracted.gallery) && extracted.gallery.length > 0) {
          const resolvedGallery = extracted.gallery
            .map((g) => {
              if (!g.asset._ref.startsWith('__pending_docx_img_')) return g
              const hit = resolvedMap.get(g.asset._ref)
              if (!hit) return null
              return {
                ...g,
                asset: { _type: 'reference', _ref: hit.assetRef },
                ...(hit.crop ? { crop: hit.crop } : {}),
                ...(hit.hotspot ? { hotspot: hit.hotspot } : {}),
              }
            })
            .filter(Boolean)

          if (resolvedGallery.length > 0 && (replace || !Array.isArray(doc.gallery) || doc.gallery.length === 0)) {
            patches.push(set(resolvedGallery, ['gallery']))
            populated.push(`${resolvedGallery.length} Gallery Visuals`)
          }
        }

        // Attach uploaded PDF file
        if (pdfAssetRef && (replace || !(doc.pdfFile as { asset?: unknown } | undefined)?.asset)) {
          patches.push(
            set(
              {
                _type: 'file',
                asset: { _type: 'reference', _ref: pdfAssetRef },
              },
              ['pdfFile'],
            ),
          )
          populated.push('Case Study PDF')
        }

        if (patches.length === 0) {
          setStatus({
            type: 'err',
            message: 'All matching fields are already filled. Switch mode to Overwrite to replace existing values.',
          })
          return
        }

        onChange(PatchEvent.from(patches))
        setStatus({
          type: 'ok',
          message: `Extracted content from "${data.fileName || file.name}" into ${populated.length} fields.`,
          fields: populated,
        })
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to import document'
        setStatus({ type: 'err', message })
      } finally {
        setImporting(false)
        if (inputRef.current) inputRef.current.value = ''
      }
    },
    [doc, onChange, overwriteMode, studioClient],
  )

  return (
    <Card padding={3} radius={2} border tone="primary">
      <Stack space={3}>
        <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
          <Box>
            <Text size={1} weight="semibold">
              Import Case Study from Word (.docx) or PDF (.pdf)
            </Text>
            <Box marginTop={1}>
              <Text size={1} muted>
                Automatically extracts title, metadata, challenge, solution, architecture, tech stack, FAQs, images, and PDF attachment.
              </Text>
            </Box>
          </Box>
          <Flex gap={2} align="center">
            <Button
              mode={overwriteMode === 'overwrite' ? 'default' : 'ghost'}
              tone={overwriteMode === 'overwrite' ? 'primary' : 'default'}
              fontSize={1}
              padding={2}
              text="Overwrite filled"
              onClick={() => setOverwriteMode('overwrite')}
            />
            <Button
              mode={overwriteMode === 'fill-empty' ? 'default' : 'ghost'}
              tone={overwriteMode === 'fill-empty' ? 'primary' : 'default'}
              fontSize={1}
              padding={2}
              text="Fill empty only"
              onClick={() => setOverwriteMode('fill-empty')}
            />
            <Button
              icon={UploadIcon}
              tone="primary"
              text={importing ? 'Extracting...' : 'Import Word / PDF'}
              disabled={importing}
              onClick={() => inputRef.current?.click()}
            />
          </Flex>
        </Flex>

        <input
          ref={inputRef}
          type="file"
          accept=".docx,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          style={{ display: 'none' }}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        {status ? (
          <Card padding={3} radius={2} tone={status.type === 'ok' ? 'positive' : 'critical'} border>
            <Stack space={2}>
              <Text size={1} weight="medium">
                {status.message}
              </Text>
              {status.fields && status.fields.length > 0 ? (
                <Inline space={1}>
                  {status.fields.map((f) => (
                    <Badge key={f} tone="positive" fontSize={0}>
                      {f}
                    </Badge>
                  ))}
                </Inline>
              ) : null}
            </Stack>
          </Card>
        ) : null}
      </Stack>
    </Card>
  )
}
