import type { ReactNode } from 'react'

type BlogSectionHeadingProps = {
  id: string
  as?: 'h1' | 'h2' | 'h3'
  children: ReactNode
}

/** Unified editorial section heading for blog articles with vertical orange accent bar and divider. */
export default function BlogSectionHeading({
  id,
  as: Tag = 'h2',
  children,
}: BlogSectionHeadingProps) {
  return (
    <div id={id} className="mt-11 mb-5 scroll-mt-28 border-b border-slate-200/75 pb-3.5 first:mt-1">
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden
          className="mt-1.5 h-6 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[#ff461e] to-[#ff7b52]"
        />

        <Tag className="min-w-0 flex-1 text-[1.45rem] font-extrabold leading-[1.24] tracking-[-0.024em] text-[#b82c0a] sm:text-[1.72rem]">
          {children}
        </Tag>
      </div>
    </div>
  )
}
