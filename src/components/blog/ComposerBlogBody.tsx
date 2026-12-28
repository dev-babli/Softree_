import { PortableText, type PortableTextComponents } from '@portabletext/react'
import Image from 'next/image'
import BlogContentTableCard from '@/components/blog/BlogContentTableCard'
import BlogSectionHeading from '@/components/blog/BlogSectionHeading'
import type { BlogTocItem } from '@/components/blog/BlogTocCard'
import type {
  CaseStudyComposerSection,
  ComposerImage,
  ComposerTechItem,
  CsBeforeAfterSection,
  CsCardGridSection,
  CsEvidencePanel,
  CsFaqSection,
  CsGallerySection,
  CsHeroMetricsStrip,
  CsMetricsSection,
  CsNarrativeSection,
  CsSolutionSection,
  CsTechStackSection,
  CsTestimonialSection,
} from '@/components/case-studies/composer/types'

function toPlainText(value: unknown): string {
  if (!value) return ''
  if (typeof value === 'string') return value.trim()
  if (Array.isArray(value)) {
    return value
      .map((item) => toPlainText(item))
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
  }
  if (typeof value === 'object') {
    const entry = value as { text?: unknown; children?: unknown[] }
    if (typeof entry.text === 'string') return entry.text.trim()
    if (Array.isArray(entry.children)) {
      return entry.children
        .map((child) => toPlainText(child))
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    }
  }
  return ''
}

function SectionHeading({
  id,
  stepNumber,
  children,
}: {
  id: string
  stepNumber?: number
  children: string
}) {
  return (
    <BlogSectionHeading id={id} stepNumber={stepNumber}>
      {children}
    </BlogSectionHeading>
  )
}

function collectInnerH2s(
  blocks: unknown[] | undefined,
  seen: Map<string, number>,
  allocateId: (label: string, map: Map<string, number>) => string,
  out: BlogTocItem[],
) {
  for (const block of blocks || []) {
    if (!block || typeof block !== 'object') continue
    const entry = block as { _type?: string; style?: string; children?: unknown[] }
    if (entry._type !== 'block' || entry.style !== 'h2') continue
    const label = toPlainText(entry.children)
    if (!label) continue
    out.push({ id: allocateId(label, seen), label })
  }
}

export function extractComposerTocItems(
  sections: CaseStudyComposerSection[] | undefined,
  seen: Map<string, number>,
  allocateId: (label: string, map: Map<string, number>) => string,
): BlogTocItem[] {
  const items: BlogTocItem[] = []
  for (const section of sections || []) {
    switch (section._type) {
      case 'csNarrativeSection': {
        const s = section as CsNarrativeSection
        if (s.heading?.trim()) {
          items.push({
            id: allocateId(s.heading.trim(), seen),
            label: s.heading.trim(),
          })
        }
        const ptBlocks = Array.isArray(s.content)
          ? s.content
          : Array.isArray(s.body)
            ? s.body
            : undefined
        collectInnerH2s(ptBlocks, seen, allocateId, items)
        break
      }
      case 'csCardGridSection':
      case 'csSolutionSection':
      case 'csMetricsSection':
      case 'csHeroMetricsStrip':
      case 'csBeforeAfterSection':
      case 'csEvidencePanel':
      case 'csTechStackSection':
      case 'csGallerySection': {
        const heading = (section as { heading?: string }).heading?.trim()
        if (heading) {
          items.push({ id: allocateId(heading, seen), label: heading })
        }
        break
      }
      default:
        break
    }
  }
  return items
}

export function extractComposerFaqs(
  sections?: CaseStudyComposerSection[] | null,
): Array<{ _key?: string; question: string; answer: string }> {
  const list: Array<{ _key?: string; question: string; answer: string }> = []
  for (const section of sections || []) {
    if (section._type !== 'csFaqSection') continue
    const s = section as CsFaqSection
    for (const faq of s.faqs || []) {
      if (faq?.question?.trim() && faq?.answer?.trim()) {
        list.push({
          _key: faq._key,
          question: faq.question.trim(),
          answer: faq.answer.trim(),
        })
      }
    }
  }
  return list
}

export function extractComposerExcerptFallback(
  sections?: CaseStudyComposerSection[] | null,
): string {
  for (const section of sections || []) {
    if (section._type === 'csNarrativeSection') {
      const s = section as CsNarrativeSection
      const text = toPlainText(s.content || s.body)
      if (text) return text.slice(0, 180)
    }
    if (section._type === 'csSolutionSection') {
      const s = section as CsSolutionSection
      if (s.summary?.trim()) return s.summary.trim().slice(0, 180)
    }
  }
  return ''
}

function ComposerImageBlock({ image, fallbackAlt }: { image?: ComposerImage | null; fallbackAlt: string }) {
  const url = image?.asset?.url
  if (!url) return null
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc]">
      <div className="relative w-full">
        <Image
          src={url}
          alt={image?.alt || fallbackAlt}
          width={1200}
          height={720}
          unoptimized
          className="h-auto w-full object-contain"
          sizes="(max-width: 1024px) 100vw, 820px"
        />
      </div>
      {image?.caption ? (
        <figcaption className="border-t border-slate-100 px-4 py-2.5 text-center text-xs font-medium text-slate-500">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

/**
 * Renders legacy `composerSections` inside the same editorial blog article column
 * so every blog post shares one identical published UI.
 */
export default function ComposerBlogBody({
  sections,
  portableTextComponents,
  allocateId,
  seenHeadingIds,
  headingNumberById,
  postTitle,
}: {
  sections?: CaseStudyComposerSection[] | null
  portableTextComponents: PortableTextComponents
  allocateId: (label: string, map: Map<string, number>) => string
  seenHeadingIds: Map<string, number>
  headingNumberById?: Map<string, number>
  postTitle: string
}) {
  if (!sections?.length) return null

  const getStep = (id?: string) => (id ? headingNumberById?.get(id) : undefined)

  return (
    <>
      {sections.map((section, idx) => {
        const key = section._key || `${section._type}-${idx}`

        switch (section._type) {
          case 'csOverviewSection':
          case 'csRelatedSection':
          case 'csContactSection':
          case 'csFaqSection':
          case 'csReactBitsSection':
            return null

          case 'csNarrativeSection': {
            const s = section as CsNarrativeSection
            const ptBlocks = Array.isArray(s.content)
              ? s.content
              : Array.isArray(s.body)
                ? s.body
                : []
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined

            return (
              <div key={key}>
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                {ptBlocks.length > 0 ? (
                  <PortableText
                    value={ptBlocks as never}
                    components={portableTextComponents}
                  />
                ) : null}
                {s.image?.asset?.url ? (
                  <ComposerImageBlock
                    image={s.image}
                    fallbackAlt={s.heading?.trim() || postTitle}
                  />
                ) : null}
              </div>
            )
          }

          case 'csCardGridSection': {
            const s = section as CsCardGridSection
            const cards = s.cards || []
            if (!cards.length && !s.heading) return null
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key} className="my-7">
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                {cards.length > 0 ? (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {cards.map((card, cIdx) => (
                      <div
                        key={card._key || `${key}-card-${cIdx}`}
                        className="rounded-xl border border-slate-200/90 bg-[#fafbff] p-5"
                      >
                        <h3 className="text-[17px] font-bold text-[#0f172a]">
                          {card.title}
                        </h3>
                        {card.description ? (
                          <p className="mt-2 text-[15.5px] leading-relaxed text-[#334155]">
                            {card.description}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
                {s.showImage && s.image?.asset?.url ? (
                  <ComposerImageBlock
                    image={s.image}
                    fallbackAlt={s.heading?.trim() || postTitle}
                  />
                ) : null}
              </div>
            )
          }

          case 'csSolutionSection': {
            const s = section as CsSolutionSection
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key}>
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                {s.summary ? (
                  <p className="mb-4 text-[17px] leading-[1.8] text-[#334155] sm:text-[18px]">
                    {s.summary}
                  </p>
                ) : null}
                {s.features?.length ? (
                  <ul>
                    {s.features.map((feat, fIdx) => (
                      <li key={`${key}-feat-${fIdx}`}>{feat}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            )
          }

          case 'csMetricsSection':
          case 'csHeroMetricsStrip': {
            const s = section as CsMetricsSection | CsHeroMetricsStrip
            const metrics = s.metrics || []
            if (!metrics.length) return null
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key} className="my-7">
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {metrics.map((metric, mIdx) => (
                    <div
                      key={metric._key || `${key}-m-${mIdx}`}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <div className="text-2xl font-extrabold text-[#ff461e]">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-[14.5px] font-bold text-[#0f172a]">
                        {metric.label}
                      </div>
                      {'description' in metric && metric.description ? (
                        <p className="mt-1 text-[13.5px] leading-snug text-slate-600">
                          {metric.description}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            )
          }

          case 'csBeforeAfterSection': {
            const s = section as CsBeforeAfterSection
            const rows = s.rows || []
            if (!rows.length) return null
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key} className="my-7">
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                <BlogContentTableCard
                  value={{
                    caption: s.heading?.trim() || 'Before & After Comparison',
                    hasHeaderRow: true,
                    rows: [
                      { _key: 'header', cells: ['Area', 'Before', 'After'] },
                      ...rows.map((row, rIdx) => ({
                        _key: row._key || `${key}-r-${rIdx}`,
                        cells: [
                          row.metric || '',
                          row.before || '',
                          row.after || '',
                        ],
                      })),
                    ],
                  }}
                />
              </div>
            )
          }

          case 'csEvidencePanel': {
            const s = section as CsEvidencePanel
            const items = s.items || []
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key} className="my-7">
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                {s.summary ? (
                  <p className="mb-4 text-[17px] leading-[1.8] text-[#334155]">
                    {s.summary}
                  </p>
                ) : null}
                {items.length > 0 ? (
                  <div className="space-y-3">
                    {items.map((item, eIdx) => (
                      <div
                        key={item._key || `${key}-e-${eIdx}`}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <p className="text-[15.5px] font-medium text-[#0f172a]">
                          {item.claim}
                        </p>
                        <p className="mt-1 text-[13px] text-slate-500">
                          Source:{' '}
                          {item.sourceUrl ? (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#0f5cc0] underline"
                            >
                              {item.source}
                            </a>
                          ) : (
                            item.source
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )
          }

          case 'csTechStackSection': {
            const s = section as CsTechStackSection
            const techList = s.technologies || []
            if (!techList.length) return null
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key} className="my-7">
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                {s.description ? (
                  <p className="mb-4 text-[17px] leading-[1.8] text-[#334155]">
                    {s.description}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  {techList.map((entry, tIdx) => {
                    const label =
                      typeof entry === 'string'
                        ? entry
                        : (entry as ComposerTechItem)?.name
                    if (!label) return null
                    return (
                      <span
                        key={`${key}-t-${tIdx}`}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[14px] font-semibold text-[#0f172a]"
                      >
                        {label}
                      </span>
                    )
                  })}
                </div>
              </div>
            )
          }

          case 'csGallerySection': {
            const s = section as CsGallerySection
            const images = (s.images || []).filter((img) => img?.asset?.url)
            if (!images.length) return null
            const headingId = s.heading?.trim()
              ? allocateId(s.heading.trim(), seenHeadingIds)
              : undefined
            return (
              <div key={key} className="my-7">
                {s.heading?.trim() && headingId ? (
                  <SectionHeading id={headingId} stepNumber={getStep(headingId)}>
                    {s.heading.trim()}
                  </SectionHeading>
                ) : null}
                {images.map((img, iIdx) => (
                  <ComposerImageBlock
                    key={img._key || `${key}-img-${iIdx}`}
                    image={img}
                    fallbackAlt={s.heading?.trim() || postTitle}
                  />
                ))}
              </div>
            )
          }

          case 'csTestimonialSection': {
            const s = section as CsTestimonialSection
            if (!s.quote) return null
            return (
              <blockquote
                key={key}
                className="my-7 rounded-r-xl border-l-4 border-[#ff461e] bg-[#fff6f2] px-5 py-4 text-[17px] leading-relaxed text-slate-800"
              >
                <p className="italic">&ldquo;{s.quote}&rdquo;</p>
                {s.name ? (
                  <footer className="mt-2 text-[14px] font-semibold text-[#0f172a]">
                    — {s.name}
                    {s.role ? `, ${s.role}` : ''}
                  </footer>
                ) : null}
              </blockquote>
            )
          }

          default:
            return null
        }
      })}
    </>
  )
}
