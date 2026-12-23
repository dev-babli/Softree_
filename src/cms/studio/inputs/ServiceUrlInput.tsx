'use client'

import { useCallback } from 'react'
import { TextInput } from '@sanity/ui'
import { set, unset, type StringInputProps } from 'sanity'
import { normalizeServiceUrl } from '@/lib/services/resolveDynamicRelatedServices'

/**
 * Sanity string input for internal service routes & external CTA URLs.
 * Automatically restores missing leading `/` (e.g. "services/foo" -> "/services/foo")
 * and strips full softreetechnology.com origins on blur.
 */
export default function ServiceUrlInput(props: StringInputProps) {
  const { value, onChange, elementProps, readOnly } = props

  const normalizeAndPatch = useCallback(
    (rawVal: string) => {
      const trimmed = rawVal.trim()
      if (!trimmed) {
        onChange(unset())
        return
      }
      const normalized = normalizeServiceUrl(trimmed)
      if (normalized && normalized !== trimmed) {
        onChange(set(normalized))
      }
    },
    [onChange],
  )

  return (
    <TextInput
      {...elementProps}
      readOnly={readOnly}
      value={value || ''}
      placeholder="/services/microsoft-fabric-development-services"
      onChange={(event) => {
        const nextVal = event.currentTarget.value
        onChange(nextVal ? set(nextVal) : unset())
      }}
      onBlur={(event) => {
        normalizeAndPatch(event.currentTarget.value)
        elementProps.onBlur?.(event)
      }}
    />
  )
}
