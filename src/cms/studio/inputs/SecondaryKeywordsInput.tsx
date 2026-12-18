'use client'

import { CloseIcon } from '@sanity/icons'
import { useCallback, useMemo, useState } from 'react'
import { type ArrayOfPrimitivesInputProps, set, unset } from 'sanity'
import { mergeUniqueKeywords, splitKeywordsList } from '@/cms/lib/studio/parseKeywords'

/**
 * Custom tag-array input for Secondary Keywords that automatically splits
 * pasted comma/semicolon/newline/bullet lists into individual keyword tags.
 */
export default function SecondaryKeywordsInput(
  props: ArrayOfPrimitivesInputProps<string | number | boolean>,
) {
  const { value, onChange, readOnly, elementProps } = props
  const [draft, setDraft] = useState('')

  const items = useMemo(
    () =>
      Array.isArray(value)
        ? value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        : [],
    [value],
  )

  const commitKeywords = useCallback(
    (rawText: string) => {
      const parsed = splitKeywordsList(rawText)
      if (parsed.length === 0) return
      const next = mergeUniqueKeywords(items, parsed)
      onChange(next.length > 0 ? set(next) : unset())
      setDraft('')
    },
    [items, onChange],
  )

  const removeAt = useCallback(
    (index: number) => {
      if (readOnly) return
      const next = items.filter((_, idx) => idx !== index)
      onChange(next.length > 0 ? set(next) : unset())
    },
    [items, onChange, readOnly],
  )

  return (
    <div className="ub-tags-wrap">
      {items.length > 0 && (
        <div className="ub-tags-list">
          {items.map((tag, idx) => (
            <span key={`${tag}-${idx}`} className="ub-tag-chip">
              <span>{tag}</span>
              {!readOnly && (
                <button
                  type="button"
                  onClick={() => removeAt(idx)}
                  aria-label={`Remove ${tag}`}
                  className="ub-tag-remove"
                >
                  <CloseIcon />
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      <div className="ub-tags-input-row">
        <input
          {...elementProps}
          type="text"
          value={draft}
          disabled={readOnly}
          placeholder="Type or paste keywords (comma or line separated)..."
          onChange={(e) => {
            const val = e.target.value
            // If trailing comma or semicolon typed, commit immediately
            if (/[;,]$/.test(val) && val.trim().length > 1) {
              commitKeywords(val)
            } else {
              setDraft(val)
            }
          }}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData('text/plain')
            if (!pasted) return
            const parsed = splitKeywordsList(pasted)
            if (parsed.length > 1 || /[\n,;]/.test(pasted)) {
              e.preventDefault()
              commitKeywords(pasted)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (draft.trim()) {
                e.preventDefault()
                commitKeywords(draft)
              }
            } else if (e.key === 'Backspace' && !draft && items.length > 0 && !readOnly) {
              e.preventDefault()
              removeAt(items.length - 1)
            }
          }}
          onBlur={() => {
            if (draft.trim()) {
              commitKeywords(draft)
            }
          }}
          className="ub-tags-input"
        />
        {!readOnly && draft.trim().length > 0 && (
          <button
            type="button"
            onClick={() => commitKeywords(draft)}
            className="ub-tags-add-btn"
          >
            Add
          </button>
        )}
      </div>
    </div>
  )
}
