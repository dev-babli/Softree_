'use client'

import { PatchEvent, type StringInputProps, set, useFormCallbacks, useFormValue } from 'sanity'
import { mergeUniqueKeywords, splitKeywordsList } from '@/cms/lib/studio/parseKeywords'

/**
 * Wraps the primary Focus Keyword input so copy-pasting multiple newline- or
 * comma-separated keywords puts the primary keyword in `focusKeyword` and adds
 * the remaining keywords individually into `secondaryKeywords`.
 */
export default function FocusKeywordInput(props: StringInputProps) {
  const { onChange: onDocumentPatch } = useFormCallbacks()
  const existingSecondary = useFormValue(['secondaryKeywords'])

  return (
    <div
      onPasteCapture={(e) => {
        if (props.readOnly) return
        const pasted = e.clipboardData?.getData('text/plain')
        if (!pasted) return
        if (!/[\n,;]/.test(pasted)) return

        const items = splitKeywordsList(pasted)
        if (items.length <= 1) return

        e.preventDefault()
        e.stopPropagation()

        const [primary, ...rest] = items
        const prevSecondary = Array.isArray(existingSecondary)
          ? existingSecondary.filter((v): v is string => typeof v === 'string')
          : []
        const nextSecondary = mergeUniqueKeywords(prevSecondary, rest)

        props.onChange(set(primary))
        if (nextSecondary.length > prevSecondary.length) {
          onDocumentPatch(PatchEvent.from(set(nextSecondary, ['secondaryKeywords'])))
        }
      }}
    >
      {props.renderDefault(props)}
    </div>
  )
}
