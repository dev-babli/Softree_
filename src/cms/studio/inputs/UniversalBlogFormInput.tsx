'use client'

import {
  CheckmarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DocumentIcon,
  HelpCircleIcon,
  LinkIcon,
  SearchIcon,
  SparklesIcon,
  UploadIcon,
} from '@sanity/icons'
import { useCallback, useMemo, useRef, useState } from 'react'
import {
  type FieldMember,
  MemberField,
  type ObjectInputProps,
  type ObjectMember,
  PatchEvent,
  set,
  useClient,
  useFormCallbacks,
} from 'sanity'
import { computeSixteenByNineCrop } from '@/cms/lib/studio/docxToPortableText'
import { suggestSlugFromTitle } from '@/cms/lib/studio/slugUtils'
import './universalBlogEditor.css'

type SectionId =
  | 'basic'
  | 'author'
  | 'image'
  | 'article'
  | 'takeaway'
  | 'faqs'
  | 'related'
  | 'seo'

type OutlineEntry = {
  id: SectionId
  num: string
  label: string
  done: boolean
}

const KNOWN_LEFT_FIELDS = new Set([
  'title',
  'slug',
  'categories',
  'visibility',
  'excerpt',
  'author',
  'publishedAt',
  'readingTime',
  'showShareLinks',
  'mainImage',
  'featuredImagePrompt',
  'body',
  'keyTakeaway',
])

const KNOWN_RIGHT_FIELDS = new Set([
  'faqSchema',
  'pillarCta',
  'subpageCta',
  'bottomCta',
  'metaTitle',
  'metaDescription',
  'focusKeyword',
  'secondaryKeywords',
])

const LEGACY_UI_ONLY_FIELDS = new Set([
  'editorWelcome',
  'seoPreview',
  'editorProgress',
  'contentScore',
  'faqAeoPanel',
  'relatedPosts',
])

function flattenFieldMembers(members: ObjectMember[]): Map<string, FieldMember> {
  const map = new Map<string, FieldMember>()
  for (const member of members) {
    if (member.kind === 'field') {
      map.set(member.name, member)
    } else if (member.kind === 'fieldSet') {
      for (const child of member.fieldSet.members) {
        if (child.kind === 'field') {
          map.set(child.name, child)
        }
      }
    }
  }
  return map
}

export default function UniversalBlogFormInput(props: ObjectInputProps) {
  // Only apply the custom 2-column Universal Blog layout to the root `post` document form
  if (props.id !== 'root') {
    return props.renderDefault(props)
  }

  return <UniversalBlogEditor {...props} />
}

function UniversalBlogEditor(props: ObjectInputProps) {
  const {
    members,
    renderAnnotation,
    renderBlock,
    renderField,
    renderInlineBlock,
    renderInput,
    renderItem,
    renderPreview,
    value,
  } = props
  const doc = (value || {}) as Record<string, unknown>
  const { onChange: onDocumentPatch } = useFormCallbacks()
  const studioClient = useClient({ apiVersion: '2024-01-01' })

  const [activeSection, setActiveSection] = useState<SectionId>('article')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({
    advanced: true,
  })
  const [docxMode, setDocxMode] = useState<'replace' | 'append'>('replace')
  const [isDragging, setIsDragging] = useState(false)
  const [importing, setImporting] = useState(false)
  const [importStatus, setImportStatus] = useState<{
    type: 'ok' | 'err'
    message: string
  } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const fieldMap = useMemo(() => flattenFieldMembers(members), [members])

  const renderNamedField = useCallback(
    (name: string) => {
      const member = fieldMap.get(name)
      if (!member) return null
      return (
        <MemberField
          key={member.key}
          member={member}
          renderAnnotation={renderAnnotation}
          renderBlock={renderBlock}
          renderField={renderField}
          renderInlineBlock={renderInlineBlock}
          renderInput={renderInput}
          renderItem={renderItem}
          renderPreview={renderPreview}
        />
      )
    },
    [
      fieldMap,
      renderAnnotation,
      renderBlock,
      renderField,
      renderInlineBlock,
      renderInput,
      renderItem,
      renderPreview,
    ],
  )

  const remainingFields = useMemo(() => {
    const list: FieldMember[] = []
    fieldMap.forEach((member, name) => {
      if (
        !KNOWN_LEFT_FIELDS.has(name) &&
        !KNOWN_RIGHT_FIELDS.has(name) &&
        !LEGACY_UI_ONLY_FIELDS.has(name)
      ) {
        list.push(member)
      }
    })
    return list
  }, [fieldMap])

  const isComposerMode = doc.displayMode === 'composer'
  const existingBody = useMemo(
    () => (Array.isArray(doc.body) ? doc.body : []),
    [doc.body],
  )
  const composerSections = Array.isArray(doc.composerSections) ? doc.composerSections : []
  const excerptText = typeof doc.excerpt === 'string' ? doc.excerpt : ''
  const metaTitleText = typeof doc.metaTitle === 'string' ? doc.metaTitle : ''
  const metaDescText = typeof doc.metaDescription === 'string' ? doc.metaDescription : ''
  const keyTakeawayText = typeof doc.keyTakeaway === 'string' ? doc.keyTakeaway : ''
  const faqs = useMemo(
    () => (Array.isArray(doc.faqSchema) ? doc.faqSchema : []),
    [doc.faqSchema],
  )
  const pillarCta = doc.pillarCta as { buttonText?: string; url?: string } | undefined
  const subpageCta = doc.subpageCta as { buttonText?: string; url?: string } | undefined

  const outlineItems: OutlineEntry[] = useMemo(
    () => [
      {
        id: 'basic',
        num: '01',
        label: 'Basic Info',
        done: Boolean(
          typeof doc.title === 'string' &&
            doc.title.trim() &&
            (doc.slug as { current?: string } | undefined)?.current &&
            excerptText.trim(),
        ),
      },
      {
        id: 'author',
        num: '02',
        label: 'Author',
        done: Boolean(doc.author || doc.publishedAt || doc.readingTime),
      },
      {
        id: 'image',
        num: '03',
        label: 'Image',
        done: Boolean(
          (doc.mainImage as { asset?: { _ref?: string } } | undefined)?.asset?._ref,
        ),
      },
      {
        id: 'article',
        num: '04',
        label: 'Article',
        done: isComposerMode ? composerSections.length > 0 : existingBody.length > 0,
      },
      {
        id: 'takeaway',
        num: '05',
        label: 'Takeaway',
        done: Boolean(keyTakeawayText.trim()),
      },
      {
        id: 'faqs',
        num: '06',
        label: 'FAQs',
        done: faqs.length > 0,
      },
      {
        id: 'related',
        num: '07',
        label: 'Service Links',
        done: Boolean(
          (pillarCta?.buttonText && pillarCta?.url) ||
            (subpageCta?.buttonText && subpageCta?.url),
        ),
      },
      {
        id: 'seo',
        num: '08',
        label: 'SEO',
        done: Boolean(metaTitleText.trim() && metaDescText.trim()),
      },
    ],
    [
      doc.title,
      doc.slug,
      doc.author,
      doc.publishedAt,
      doc.readingTime,
      doc.mainImage,
      excerptText,
      isComposerMode,
      composerSections.length,
      existingBody.length,
      keyTakeawayText,
      faqs.length,
      pillarCta,
      subpageCta,
      metaTitleText,
      metaDescText,
    ],
  )

  const completedCount = outlineItems.filter((item) => item.done).length

  const activateSection = useCallback((id: SectionId) => {
    setActiveSection((prev) => (prev === id ? prev : id))
  }, [])

  const toggleSection = useCallback((id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const jumpToSection = useCallback((id: SectionId) => {
    setActiveSection(id)
    setCollapsed((prev) => ({ ...prev, [id]: false }))
    const el = document.getElementById(`ub-section-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleDocxUpload = useCallback(
    async (file: File | null | undefined) => {
      if (!file) return
      if (!file.name.toLowerCase().endsWith('.docx')) {
        setImportStatus({
          type: 'err',
          message: 'Please select a valid .docx Word document.',
        })
        return
      }
      if (file.size > 10 * 1024 * 1024) {
        setImportStatus({
          type: 'err',
          message: 'File exceeds the 10 MB maximum limit.',
        })
        return
      }

      setImporting(true)
      setImportStatus(null)
      try {
        const formData = new FormData()
        formData.append('file', file)
        const response = await fetch('/api/studio/import-docx', {
          method: 'POST',
          headers: { 'x-softree-studio': '1' },
          body: formData,
        })
        const data = (await response.json()) as {
          ok: boolean
          error?: string
          blocks?: unknown[]
          pendingImages?: Array<{
            placeholderRef: string
            base64: string
            contentType: string
            filename: string
            alt?: string
          }>
          extracted?: {
            title?: string
            slug?: string
            excerpt?: string
            keyTakeaway?: string
            metaTitle?: string
            metaDescription?: string
            focusKeyword?: string
            secondaryKeywords?: string[]
            mainImage?: {
              _type: 'image'
              asset: { _type: 'reference'; _ref: string }
              alt?: string
              crop?: Record<string, unknown>
              hotspot?: Record<string, unknown>
            }
            faqs?: Array<{ _key: string; question: string; answer: string }>
            pillarCta?: { buttonText?: string; url?: string; subtitle?: string }
            subpageCta?: { buttonText?: string; url?: string; subtitle?: string }
            bottomCta?: { headline?: string; description?: string; buttonText?: string; url?: string }
          }
          readingTimeMinutes?: number
          imageCount?: number
          fileName?: string
        }

        if (!response.ok || !data.ok || !data.blocks) {
          throw new Error(data.error || 'Could not import Word document')
        }

        // Upload any client-pending embedded .docx images through Studio's authenticated Sanity client
        const resolvedPending = new Map<
          string,
          { assetRef: string; crop?: Record<string, unknown>; hotspot?: Record<string, unknown> }
        >()
        if (Array.isArray(data.pendingImages) && data.pendingImages.length > 0) {
          await Promise.all(
            data.pendingImages.map(async (item) => {
              try {
                const binary = atob(item.base64)
                const bytes = new Uint8Array(binary.length)
                for (let idx = 0; idx < binary.length; idx++) {
                  bytes[idx] = binary.charCodeAt(idx)
                }
                const blob = new Blob([bytes], { type: item.contentType || 'image/png' })
                const uploaded = await studioClient.assets.upload('image', blob, {
                  filename: item.filename,
                  contentType: item.contentType || 'image/png',
                })
                const dims = uploaded.metadata?.dimensions
                const { crop, hotspot } = computeSixteenByNineCrop(dims?.width, dims?.height)
                resolvedPending.set(item.placeholderRef, {
                  assetRef: uploaded._id,
                  ...(crop ? { crop } : {}),
                  hotspot,
                })
              } catch {
                // Skip unresolved image if upload fails
              }
            }),
          )
        }

        const resolvedBlocks = data.blocks
          .map((block) => {
            if (!block || typeof block !== 'object') return block
            const node = block as {
              _type?: string
              asset?: { _type?: string; _ref?: string }
              crop?: Record<string, unknown>
              hotspot?: Record<string, unknown>
            }
            if (node._type === 'image' && node.asset?._ref?.startsWith('__pending_docx_img_')) {
              const hit = resolvedPending.get(node.asset._ref)
              if (!hit) return null
              return {
                ...node,
                asset: { _type: 'reference', _ref: hit.assetRef },
                ...(hit.crop ? { crop: hit.crop } : {}),
                ...(hit.hotspot ? { hotspot: hit.hotspot } : {}),
              }
            }
            return block
          })
          .filter(Boolean)

        if (data.extracted?.mainImage?.asset?._ref?.startsWith('__pending_docx_img_')) {
          const hit = resolvedPending.get(data.extracted.mainImage.asset._ref)
          if (hit) {
            data.extracted.mainImage = {
              ...data.extracted.mainImage,
              asset: { _type: 'reference', _ref: hit.assetRef },
              ...(hit.crop ? { crop: hit.crop } : {}),
              ...(hit.hotspot ? { hotspot: hit.hotspot } : {}),
            }
          } else {
            data.extracted.mainImage = undefined
          }
        }

        const nextBody =
          docxMode === 'append' && existingBody.length > 0
            ? [...existingBody, ...resolvedBlocks]
            : resolvedBlocks

        const patches = [set(nextBody, ['body'])]
        const populatedFields: string[] = []
        const extracted = data.extracted

        if (data.readingTimeMinutes) {
          patches.push(set(data.readingTimeMinutes, ['readingTime']))
        }
        if (isComposerMode) {
          patches.push(set('classic', ['displayMode']))
        }

        if (extracted) {
          const rawTitle = typeof doc.title === 'string' ? doc.title.trim() : ''
          const currentTitle = /^untitled$/i.test(rawTitle) ? '' : rawTitle
          const currentSlug =
            (doc.slug as { current?: string } | undefined)?.current?.trim() || ''

          if (extracted.title && (!currentTitle || docxMode === 'replace')) {
            patches.push(set(extracted.title, ['title']))
            populatedFields.push('Blog Title')
          }

          if (extracted.slug && (!currentSlug || currentSlug === 'untitled' || docxMode === 'replace')) {
            patches.push(set({ _type: 'slug', current: extracted.slug }, ['slug']))
            populatedFields.push('Slug')
          } else if (extracted.title && (!currentSlug || currentSlug === 'untitled')) {
            try {
              const derivedSlug = await suggestSlugFromTitle(extracted.title)
              if (derivedSlug) {
                patches.push(set({ _type: 'slug', current: derivedSlug }, ['slug']))
                populatedFields.push('Slug')
              }
            } catch {
              // Keep slug empty if title cannot derive a slug
            }
          }

          if (extracted.excerpt && (!excerptText.trim() || docxMode === 'replace')) {
            patches.push(set(extracted.excerpt, ['excerpt']))
            populatedFields.push('Introduction')
          }
          if (extracted.keyTakeaway && (!keyTakeawayText.trim() || docxMode === 'replace')) {
            patches.push(set(extracted.keyTakeaway, ['keyTakeaway']))
            populatedFields.push('Key Takeaway')
          }
          if (extracted.metaTitle && (!metaTitleText.trim() || docxMode === 'replace')) {
            patches.push(set(extracted.metaTitle, ['metaTitle']))
            populatedFields.push('SEO Title')
          }
          if (extracted.metaDescription && (!metaDescText.trim() || docxMode === 'replace')) {
            patches.push(set(extracted.metaDescription, ['metaDescription']))
            populatedFields.push('Meta Description')
          }
          if (extracted.focusKeyword) {
            const currentFocus =
              typeof doc.focusKeyword === 'string' ? doc.focusKeyword.trim() : ''
            if (!currentFocus || docxMode === 'replace') {
              patches.push(set(extracted.focusKeyword, ['focusKeyword']))
              populatedFields.push('Focus Keyword')
            }
          }
          if (extracted.secondaryKeywords && extracted.secondaryKeywords.length > 0) {
            const existingKeywords = Array.isArray(doc.secondaryKeywords)
              ? doc.secondaryKeywords
              : []
            if (existingKeywords.length === 0 || docxMode === 'replace') {
              patches.push(set(extracted.secondaryKeywords, ['secondaryKeywords']))
              populatedFields.push('Secondary Keywords')
            }
          }
          if (extracted.mainImage?.asset?._ref) {
            const existingImgRef = (doc.mainImage as { asset?: { _ref?: string } } | undefined)
              ?.asset?._ref
            if (!existingImgRef || docxMode === 'replace') {
              patches.push(
                set(
                  {
                    ...extracted.mainImage,
                    alt:
                      extracted.mainImage.alt ||
                      extracted.title ||
                      currentTitle ||
                      'Featured blog illustration',
                  },
                  ['mainImage'],
                ),
              )
              populatedFields.push('Featured Image')
            }
          }
          if (extracted.faqs && extracted.faqs.length > 0) {
            const nextFaqs =
              docxMode === 'append' && faqs.length > 0
                ? [...faqs, ...extracted.faqs]
                : extracted.faqs
            patches.push(set(nextFaqs, ['faqSchema']))
            populatedFields.push(`${extracted.faqs.length} FAQs`)
          }
          if (extracted.pillarCta && (extracted.pillarCta.buttonText || extracted.pillarCta.url)) {
            const cur = (doc.pillarCta as Record<string, unknown> | undefined) || {}
            if ((!cur.buttonText && !cur.url) || docxMode === 'replace') {
              patches.push(
                set(
                  {
                    ...cur,
                    ...(extracted.pillarCta.buttonText ? { buttonText: extracted.pillarCta.buttonText } : {}),
                    ...(extracted.pillarCta.url ? { url: extracted.pillarCta.url } : {}),
                    ...(extracted.pillarCta.subtitle ? { subtitle: extracted.pillarCta.subtitle } : {}),
                  },
                  ['pillarCta'],
                ),
              )
              populatedFields.push('Pillar Link')
            }
          }
          if (extracted.subpageCta && (extracted.subpageCta.buttonText || extracted.subpageCta.url)) {
            const cur = (doc.subpageCta as Record<string, unknown> | undefined) || {}
            if ((!cur.buttonText && !cur.url) || docxMode === 'replace') {
              patches.push(
                set(
                  {
                    ...cur,
                    ...(extracted.subpageCta.buttonText ? { buttonText: extracted.subpageCta.buttonText } : {}),
                    ...(extracted.subpageCta.url ? { url: extracted.subpageCta.url } : {}),
                    ...(extracted.subpageCta.subtitle ? { subtitle: extracted.subpageCta.subtitle } : {}),
                  },
                  ['subpageCta'],
                ),
              )
              populatedFields.push('Subpage Link')
            }
          }
          if (
            extracted.bottomCta &&
            (extracted.bottomCta.headline ||
              extracted.bottomCta.description ||
              extracted.bottomCta.buttonText ||
              extracted.bottomCta.url)
          ) {
            const cur = (doc.bottomCta as Record<string, unknown> | undefined) || {}
            if ((!cur.headline && !cur.description) || docxMode === 'replace') {
              patches.push(
                set(
                  {
                    ...cur,
                    ...(extracted.bottomCta.headline ? { headline: extracted.bottomCta.headline } : {}),
                    ...(extracted.bottomCta.description ? { description: extracted.bottomCta.description } : {}),
                    ...(extracted.bottomCta.buttonText ? { buttonText: extracted.bottomCta.buttonText } : {}),
                    ...(extracted.bottomCta.url ? { url: extracted.bottomCta.url } : {}),
                  },
                  ['bottomCta'],
                ),
              )
              populatedFields.push('Bottom CTA Banner')
            }
          }
        }

        onDocumentPatch(PatchEvent.from(patches))

        const extraSummary =
          populatedFields.length > 0 ? ` · Auto-filled: ${populatedFields.join(', ')}` : ''
        setImportStatus({
          type: 'ok',
          message: `Imported ${data.blocks.length} content blocks${
            data.imageCount ? ` & ${data.imageCount} embedded images` : ''
          } from "${data.fileName || file.name}" (${data.readingTimeMinutes || 1} min read)${extraSummary}.`,
        })
      } catch (err) {
        setImportStatus({
          type: 'err',
          message:
            err instanceof Error ? err.message : 'Failed to parse .docx file',
        })
      } finally {
        setImporting(false)
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    },
    [
      doc.bottomCta,
      doc.focusKeyword,
      doc.mainImage,
      doc.pillarCta,
      doc.secondaryKeywords,
      doc.slug,
      doc.subpageCta,
      doc.title,
      docxMode,
      excerptText,
      existingBody,
      faqs,
      isComposerMode,
      keyTakeawayText,
      metaDescText,
      metaTitleText,
      onDocumentPatch,
      studioClient,
    ],
  )

  return (
    <div className="ub-root" data-universal-blog-editor>
      {/* Top Studio Template Header */}
      <div className="ub-header">
        <div>
          <p className="ub-header-title">Universal Blog</p>
          <p className="ub-header-sub">
            Structured editorial workflow with Word (.docx) import, FAQs, Related Services &amp; SEO.
          </p>
        </div>
        <span className="ub-progress-pill">
          <SparklesIcon />
          <span>
            {completedCount} / {outlineItems.length} sections ready
          </span>
        </span>
      </div>

      {/* Compact section jump pills when editing inside split Sanity pane */}
      <nav className="ub-compact-nav" aria-label="Blog sections">
        {outlineItems.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToSection(item.id)}
              className={`ub-compact-pill ${
                item.done
                  ? 'ub-compact-pill--done'
                  : isActive
                    ? 'ub-compact-pill--active'
                    : ''
              }`}
            >
              <span>{item.done ? '✓' : item.num}</span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="ub-grid">
        {/* LEFT COLUMN: 01 - 05 Numbered Cards */}
        <div className="ub-col">
          {/* 01 Basic Information */}
          <section
            id="ub-section-basic"
            className="ub-card"
            onFocus={() => activateSection('basic')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.basic ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('basic')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge">01</span>
                <span className="ub-card-title">Basic Information</span>
              </span>
              {collapsed.basic ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.basic && (
              <div className="ub-card-body">
                <div className="ub-field-row-2">
                  {renderNamedField('title')}
                  {renderNamedField('slug')}
                </div>
                <div className="ub-field-row-2">
                  {renderNamedField('categories')}
                  {renderNamedField('visibility')}
                </div>
                {renderNamedField('excerpt')}
                <div className="ub-meta-hint">{excerptText.length} / 200</div>
              </div>
            )}
          </section>

          {/* 02 Author & Publishing */}
          <section
            id="ub-section-author"
            className="ub-card"
            onFocus={() => activateSection('author')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.author ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('author')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge">02</span>
                <span className="ub-card-title">Author &amp; Publishing</span>
              </span>
              {collapsed.author ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.author && (
              <div className="ub-card-body">
                {renderNamedField('author')}
                <div className="ub-field-row-2">
                  {renderNamedField('publishedAt')}
                  {renderNamedField('readingTime')}
                </div>
                {renderNamedField('showShareLinks')}
              </div>
            )}
          </section>

          {/* 03 Featured Image */}
          <section
            id="ub-section-image"
            className="ub-card"
            onFocus={() => activateSection('image')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.image ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('image')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge">03</span>
                <span className="ub-card-title">Featured Image</span>
              </span>
              {collapsed.image ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.image && (
              <div className="ub-card-body">
                {renderNamedField('mainImage')}
                {renderNamedField('featuredImagePrompt')}
              </div>
            )}
          </section>

          {/* 04 Article Sections (Word .docx Upload + Rich Text Body) */}
          <section
            id="ub-section-article"
            className="ub-card"
            onFocus={() => activateSection('article')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.article ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('article')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge">04</span>
                <span className="ub-card-title">
                  Article Sections{' '}
                  <span className="ub-card-subtitle">(Main Blog Content)</span>
                </span>
              </span>
              {collapsed.article ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.article && (
              <div className="ub-card-body">
                <div
                  className={`ub-docx-zone ${isDragging ? 'ub-docx-zone--drag' : ''}`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                    const file = e.dataTransfer.files?.[0]
                    void handleDocxUpload(file)
                  }}
                >
                  <div style={{ fontSize: 24, color: '#4f46e5' }}>
                    <DocumentIcon />
                  </div>
                  <p className="ub-docx-title">Upload Word Document (.docx)</p>
                  <p className="ub-docx-desc">
                    Upload your article (.docx) — headings, lists, links &amp; images arrange into Article Content, and labeled Title, Short Description, Key Takeaway, FAQs &amp; SEO sections auto-fill their fields.
                  </p>

                  {existingBody.length > 0 && (
                    <div>
                      <div className="ub-docx-mode-row" role="group" aria-label="Import mode">
                        <button
                          type="button"
                          onClick={() => setDocxMode('replace')}
                          className={`ub-docx-mode-btn ${
                            docxMode === 'replace' ? 'ub-docx-mode-btn--active' : ''
                          }`}
                        >
                          Replace content
                        </button>
                        <button
                          type="button"
                          onClick={() => setDocxMode('append')}
                          className={`ub-docx-mode-btn ${
                            docxMode === 'append' ? 'ub-docx-mode-btn--active' : ''
                          }`}
                        >
                          Append below
                        </button>
                      </div>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      void handleDocxUpload(file)
                    }}
                  />
                  <button
                    type="button"
                    className="ub-docx-btn"
                    disabled={importing}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <UploadIcon />
                    <span>{importing ? 'Importing Word file...' : 'Choose Word File'}</span>
                  </button>
                  <p className="ub-docx-desc" style={{ marginTop: 10, marginBottom: 0 }}>
                    Or drag and drop your file here · Supported format: .docx (Max 10 MB)
                  </p>

                  {importStatus && (
                    <div
                      className={`ub-docx-status ${
                        importStatus.type === 'ok'
                          ? 'ub-docx-status--ok'
                          : 'ub-docx-status--err'
                      }`}
                    >
                      {importStatus.message}
                    </div>
                  )}
                </div>

                {renderNamedField('body')}
                {isComposerMode ? renderNamedField('composerSections') : null}
              </div>
            )}
          </section>

          {/* 05 Key Takeaway */}
          <section
            id="ub-section-takeaway"
            className="ub-card"
            onFocus={() => activateSection('takeaway')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.takeaway ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('takeaway')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge">05</span>
                <span className="ub-card-title">Key Takeaway</span>
              </span>
              {collapsed.takeaway ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.takeaway && (
              <div className="ub-card-body">{renderNamedField('keyTakeaway')}</div>
            )}
          </section>

          {/* Advanced / Composer / Additional Keywords & Scheduling */}
          {remainingFields.length > 0 && (
            <section className="ub-card">
              <button
                type="button"
                className={`ub-card-head ${collapsed.advanced ? 'ub-card-head--collapsed' : ''}`}
                onClick={() => toggleSection('advanced')}
              >
                <span className="ub-card-title-wrap">
                  <span className="ub-num-badge">06</span>
                  <span className="ub-card-title">
                    Advanced Keywords, Composer &amp; Publishing Controls
                  </span>
                </span>
                {collapsed.advanced ? <ChevronDownIcon /> : <ChevronUpIcon />}
              </button>
              {!collapsed.advanced && (
                <div className="ub-card-body">
                  {remainingFields.map((member) => (
                    <MemberField
                      key={member.key}
                      member={member}
                      renderAnnotation={renderAnnotation}
                      renderBlock={renderBlock}
                      renderField={renderField}
                      renderInlineBlock={renderInlineBlock}
                      renderInput={renderInput}
                      renderItem={renderItem}
                      renderPreview={renderPreview}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>

        {/* RIGHT SIDEBAR: Blog Outline, FAQs, Related Content, SEO Information */}
        <aside className="ub-sidebar">
          {/* Blog Outline (shown in wide 2-col view; narrow panes use compact bar above) */}
          <div className="ub-card ub-outline-card">
            <div className="ub-card-head ub-card-head--static">
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge" style={{ background: '#f3e8ff', color: '#6d28d9', borderColor: '#e9d5ff' }}>
                  <CheckmarkCircleIcon />
                </span>
                <span className="ub-card-title">Blog Outline</span>
              </span>
            </div>
            <ul className="ub-outline-list">
              {outlineItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jumpToSection(item.id)}
                      className={`ub-outline-item ${
                        isActive ? 'ub-outline-item--active' : ''
                      }`}
                    >
                      <span
                        className={`ub-outline-dot ${
                          item.done
                            ? 'ub-outline-dot--done'
                            : isActive
                              ? 'ub-outline-dot--active'
                              : 'ub-outline-dot--idle'
                        }`}
                      >
                        {item.done ? '✓' : isActive ? '●' : ''}
                      </span>
                      <span>
                        {item.num} {item.label}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Frequently Asked Questions */}
          <section
            id="ub-section-faqs"
            className="ub-card"
            onFocus={() => activateSection('faqs')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.faqs ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('faqs')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge" style={{ background: '#f3e8ff', color: '#6d28d9', borderColor: '#e9d5ff' }}>
                  <HelpCircleIcon />
                </span>
                <span className="ub-card-title">Frequently Asked Questions</span>
              </span>
              {collapsed.faqs ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.faqs && (
              <div className="ub-card-body">
                {renderNamedField('faqSchema')}
              </div>
            )}
          </section>

          {/* Service & Pillar Links */}
          <section
            id="ub-section-related"
            className="ub-card"
            onFocus={() => activateSection('related')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.related ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('related')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge" style={{ background: '#f3e8ff', color: '#6d28d9', borderColor: '#e9d5ff' }}>
                  <LinkIcon />
                </span>
                <span className="ub-card-title">Service &amp; Pillar Buttons</span>
              </span>
              {collapsed.related ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.related && (
              <div className="ub-card-body">
                {renderNamedField('pillarCta')}
                {renderNamedField('subpageCta')}
                {renderNamedField('bottomCta')}
              </div>
            )}
          </section>

          {/* SEO Information */}
          <section
            id="ub-section-seo"
            className="ub-card"
            onFocus={() => activateSection('seo')}
          >
            <button
              type="button"
              className={`ub-card-head ${collapsed.seo ? 'ub-card-head--collapsed' : ''}`}
              onClick={() => toggleSection('seo')}
            >
              <span className="ub-card-title-wrap">
                <span className="ub-num-badge" style={{ background: '#f3e8ff', color: '#6d28d9', borderColor: '#e9d5ff' }}>
                  <SearchIcon />
                </span>
                <span className="ub-card-title">SEO Information</span>
              </span>
              {collapsed.seo ? <ChevronDownIcon /> : <ChevronUpIcon />}
            </button>
            {!collapsed.seo && (
              <div className="ub-card-body">
                {renderNamedField('metaTitle')}
                <div className="ub-meta-hint">{metaTitleText.length} / 60</div>
                {renderNamedField('metaDescription')}
                <div className="ub-meta-hint">{metaDescText.length} / 160</div>
                {renderNamedField('focusKeyword')}
                {renderNamedField('secondaryKeywords')}
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  )
}
