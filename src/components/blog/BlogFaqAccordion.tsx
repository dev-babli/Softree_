'use client'

import { Minus, Plus } from 'lucide-react'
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
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (validItems.length === 0) return null

  return (
    <section
      id="faqs"
      aria-labelledby="blog-faqs-heading"
      className="mt-10 scroll-mt-28"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="h-7 w-1 shrink-0 rounded-full bg-[#ff461e]" aria-hidden />
        <h2
          id="blog-faqs-heading"
          className="text-[1.6rem] font-bold tracking-[-0.02em] text-[#0f172a] sm:text-[1.8rem]"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-2.5">
        {validItems.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={faq._key || `${index}-${faq.question.slice(0, 24)}`}
              className="overflow-hidden rounded-lg border border-slate-200/90 bg-white transition-colors hover:border-slate-300"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left"
              >
                <span className="flex items-start gap-3 text-[16px] font-semibold leading-snug text-[#0f172a]">
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#ffd8c7] bg-[#fff2ec] text-[12px] font-bold text-[#e04f16]"
                    aria-hidden
                  >
                    Q
                  </span>
                  <span>{faq.question}</span>
                </span>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${
                    isOpen
                      ? 'bg-[#fff2ec] text-[#ff461e]'
                      : 'text-slate-500'
                  }`}
                  aria-hidden
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              {isOpen && (
                <div className="flex items-start gap-3 border-t border-slate-100 bg-slate-50/60 px-4 py-3.5 text-[15.5px] leading-relaxed text-slate-600">
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0f172a] text-[12px] font-bold text-white"
                    aria-hidden
                  >
                    A
                  </span>
                  <span>{faq.answer}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
