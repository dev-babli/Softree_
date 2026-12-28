import type { ReactNode } from 'react'

type BlogSectionHeadingProps = {
  id: string
  as?: 'h1' | 'h2' | 'h3'
  stepNumber?: number
  children: ReactNode
}

/** Unified editorial section heading for blog articles with optional TOC-synced step badge and two-tone accent divider. */
export default function BlogSectionHeading({
  id,
  as: Tag = 'h2',
  stepNumber,
  children,
}: BlogSectionHeadingProps) {
  return (
    <div id={id} className="mt-11 mb-5 scroll-mt-28 border-b border-slate-200/75 pb-3.5 first:mt-1">
      <div className="flex items-start gap-3.5">
        {typeof stepNumber === 'number' && stepNumber > 0 ? (
          <span
            aria-hidden
            className="mt-1 inline-flex h-7 min-w-[2.1rem] shrink-0 items-center justify-center rounded-lg border border-[#ffd8c7] bg-gradient-to-br from-[#fff3ec] to-[#ffe6d8] px-2 font-mono text-[12px] font-extrabold tracking-wide text-[#ff461e] shadow-2xs"
          >
            {String(stepNumber).padStart(2, '0')}
          </span>
        ) : (
          <span
            aria-hidden
            className="mt-1.5 h-6 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[#ff461e] to-[#ff7b52]"
          />
        )}

        <Tag className="min-w-0 flex-1 text-[1.45rem] font-extrabold leading-[1.24] tracking-[-0.024em] text-[#b82c0a] sm:text-[1.72rem]">
          {children}
        </Tag>
      </div>
    </div>
  )
}
