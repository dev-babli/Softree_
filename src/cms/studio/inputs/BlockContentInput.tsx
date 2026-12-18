'use client'

import { useCallback } from 'react'
import { type OnPasteFn, type PortableTextInputProps } from 'sanity'
import {
  htmlToPortableTextBlocks,
  parseMarkdownTableToBlock,
} from '@/cms/lib/studio/docxToPortableText'

/**
 * Enhances Sanity's Portable Text editor (`blockContent`) so pasting HTML tables
 * (Word, Google Docs, Excel, browser) or Markdown pipe tables inserts native
 * `contentTable` blocks cleanly at the cursor.
 */
export default function BlockContentInput(props: PortableTextInputProps) {
  const handlePaste: OnPasteFn = useCallback((data) => {
    const html = data.event.clipboardData?.getData('text/html') || ''
    const plain = data.event.clipboardData?.getData('text/plain') || ''

    if (html && /<table\b/i.test(html)) {
      const converted = htmlToPortableTextBlocks(html)
      if (converted.some((node) => node._type === 'contentTable')) {
        return {
          insert: converted as unknown as NonNullable<
            Exclude<Awaited<ReturnType<OnPasteFn>>, undefined>
          >['insert'],
        }
      }
    }

    if (plain) {
      const mdTable = parseMarkdownTableToBlock(plain)
      if (mdTable) {
        return {
          insert: [mdTable] as unknown as NonNullable<
            Exclude<Awaited<ReturnType<OnPasteFn>>, undefined>
          >['insert'],
        }
      }
    }

    return undefined
  }, [])

  return props.renderDefault({
    ...props,
    onPaste: handlePaste,
  })
}
