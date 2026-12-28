'use client'

import { HelpCircle, Minus, Plus } from 'lucide-react'
import { useState } from 'react'

export type BlogFaqItem = {
  _key?: string
  question: string
  answer: string
}

/** Inline editorial FAQ accordion rendered directly inside the blog article column. */
export default function BlogFaqAccordion({ items }: { items?: BlogFaqItem[] | null }) {
  const validItems = (items || []).filter(
    (item) => item?.question?.trim() && item?.answer?.trim(),
  )
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (validItems.length === 0) return null

  return (
    <section
      id="faqs"
      aria-labelledby="blog-faqs-heading"
      className="mt-12 scroll-mt-28 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_10px_30px_-16px_rgba(15,23,42,0.1)] sm:p-7"
    >
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd8c7] bg-[#fff4ee] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#ff461e]">
            <HelpCircle className="h-3 w-3" aria-hidden />
            <span>Q &amp; A</span>
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
            {validItems.length} {validItems.length === 1 ? 'Question' : 'Questions'}
          </span>
        </div>

        <h2
          id="blog-faqs-heading"
          className="mt-2.5 border-b border-slate-200/75 pb-3 text-[1.45rem] font-extrabold tracking-[-0.02em] text-[#0f172a] sm:text-[1.65rem]"
        >
          Frequently Asked{' '}
          <span className="text-[#e03e16]">
            Questions
          </span>
        </h2>
      </div>

      <div className="space-y-2.5">
        {validItems.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={faq._key || `${index}-${faq.question.slice(0, 24)}`}
              className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                isOpen
                  ? 'border-[#ff9b75] bg-gradient-to-br from-[#fff8f4] to-[#ffefe6] shadow-[0_8px_20px_-12px_rgba(255,70,30,0.28)]'
                  : 'border-slate-200/85 bg-[#fafbfc] hover:border-[#ffd0bd] hover:bg-[#fffaf7]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold transition-colors ${
                      isOpen
                        ? 'bg-[linear-gradient(135deg,#ff461e,#d93510)] text-white shadow-xs'
                        : 'border border-[#ffd8c7] bg-[#fff2eb] text-[#ff461e]'
                    }`}
                    aria-hidden
                  >
                    Q{index + 1}
                  </span>
                  <span
                    className={`text-[15.5px] font-bold leading-snug transition-colors ${
                      isOpen ? 'text-[#0f172a]' : 'text-[#1e293b]'
                    }`}
                  >
                    {faq.question}
                  </span>
                </span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isOpen
                      ? 'border-[#ff461e] bg-[#ff461e] text-white'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                  aria-hidden
                >
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pl-14">
                  <p className="border-l-2 border-[#ff5c1c]/45 pl-3.5 text-[15px] leading-[1.72] text-[#475569]">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
