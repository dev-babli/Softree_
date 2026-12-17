import { mergeComposerStyleVars } from "@/lib/composer-style-vars"
import type { DesignTokenSettings } from "@/lib/design-tokens"
import type { CaseStudyLayoutData } from "@/components/case-studies/layouts/types"
import type { CaseStudyComposerSection } from "@/components/case-studies/composer/types"
import { CaseStudyComposer } from "@/components/case-studies/composer/CaseStudyComposer"
import { csLightClasses } from "@/components/case-studies/layouts/design-system/caseStudyLightTokens"
import { BlogHeroSection } from "./BlogHeroSection"
import BlogPillarSubpageCtas, { type BlogCtaCardData } from "./BlogPillarSubpageCtas"

export function BlogComposerLayout({
  data,
  sections,
  authorName,
  publishedLabel,
  readTime,
  designTokens,
  keyTakeaway,
  subpageCta,
  pillarCta,
}: {
  data: CaseStudyLayoutData
  sections?: CaseStudyComposerSection[] | null
  authorName: string
  publishedLabel: string
  readTime: string
  designTokens?: DesignTokenSettings | null
  keyTakeaway?: string | null
  subpageCta?: BlogCtaCardData | null
  pillarCta?: BlogCtaCardData | null
}) {
  return (
    <article className={csLightClasses.shell} style={mergeComposerStyleVars(designTokens)}>
      <BlogHeroSection
        data={data}
        authorName={authorName}
        publishedLabel={publishedLabel}
        readTime={readTime}
      />
      <div id="content">
        {keyTakeaway?.trim() ? (
          <aside
            aria-label="Key takeaway"
            className="mx-auto mb-4 mt-8 max-w-[1440px] px-4 md:px-8 lg:px-12"
          >
            <div className="rounded-2xl border border-[#e3e7ff] bg-gradient-to-br from-[#f8f9ff] to-[#f1f4ff] px-5 py-4 sm:px-6 sm:py-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3730a3]">
                Key Takeaway
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed font-medium text-zinc-800">
                {keyTakeaway.trim()}
              </p>
            </div>
          </aside>
        ) : null}
        <CaseStudyComposer sections={sections} data={data} contentMode="blog" />
      </div>
      <BlogPillarSubpageCtas
        subpageCta={subpageCta}
        pillarCta={pillarCta}
        className="mx-auto max-w-[1440px] px-4 pb-12 md:px-8 lg:px-12"
      />
    </article>
  )
}
