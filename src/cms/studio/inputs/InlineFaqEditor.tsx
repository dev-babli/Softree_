'use client'

import { AddIcon, ChevronDownIcon, ChevronUpIcon, SparklesIcon, TrashIcon } from '@sanity/icons'
import { useCallback, useMemo, useState } from 'react'
import { type ArrayOfObjectsInputProps, set, unset, useFormValue } from 'sanity'
import { parseBulkFaqsText } from '@/cms/lib/studio/parseBulkFaqs'
import { generateCaseStudyFaqs, type CaseStudyFaqSource } from '@/cms/lib/studio/generateCaseStudyFaqs'

export type FaqEntry = {
  _key: string
  _type?: string
  question?: string
  answer?: string
}

function getFocusedKey(focusPath: ArrayOfObjectsInputProps['focusPath']): string | undefined {
  const first = focusPath?.[0]
  if (first && typeof first === 'object' && '_key' in first && typeof first._key === 'string') {
    return first._key
  }
  return undefined
}

function createFaqKey(): string {
  return `faq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

/** Native Sanity ArrayOfObjectsInput wrapper so `faqSchema` stays registered in FormBuilder without popup modals. */
export default function InlineFaqArrayInput(props: ArrayOfObjectsInputProps) {
  const items = useMemo(
    () => (Array.isArray(props.value) ? (props.value as FaqEntry[]) : []),
    [props.value],
  )
  const doc = useFormValue([]) as (CaseStudyFaqSource & { _type?: string }) | undefined
  const focusedKey = getFocusedKey(props.focusPath)
  const { onChange, readOnly } = props

  const handleChangeItems = useCallback(
    (nextItems: FaqEntry[]) => {
      onChange(nextItems.length > 0 ? set(nextItems) : unset())
    },
    [onChange],
  )

  const handleAutoGenerate = useMemo(() => {
    if (doc?._type !== 'caseStudy') return undefined
    return () => generateCaseStudyFaqs(doc)
  }, [doc])

  return (
    <InlineFaqEditor
      items={items}
      onChangeItems={handleChangeItems}
      onAutoGenerate={handleAutoGenerate}
      focusedKey={focusedKey}
      readOnly={Boolean(readOnly)}
    />
  )
}

/** Inline FAQ list + bulk paste tool so editors never have to open/close Sanity popups per FAQ. */
export function InlineFaqEditor({
  items,
  onChangeItems,
  onAutoGenerate,
  focusedKey,
  readOnly = false,
}: {
  items: FaqEntry[]
  onChangeItems: (next: FaqEntry[]) => void
  onAutoGenerate?: () => FaqEntry[]
  focusedKey?: string
  readOnly?: boolean
}) {
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    if (focusedKey) initial[focusedKey] = true
    else if (items[0]?._key) initial[items[0]._key] = true
    return initial
  })
  const [showBulkPaste, setShowBulkPaste] = useState(false)
  const [bulkText, setBulkText] = useState('')
  const [bulkMode, setBulkMode] = useState<'append' | 'replace'>('append')
  const [bulkStatus, setBulkStatus] = useState<{
    type: 'ok' | 'err'
    message: string
  } | null>(null)

  const toggleItem = useCallback((key: string) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const updateItem = useCallback(
    (key: string, field: 'question' | 'answer', value: string) => {
      onChangeItems(
        items.map((item) =>
          item._key === key ? { ...item, [field]: value } : item,
        ),
      )
    },
    [items, onChangeItems],
  )

  const addFaqInline = useCallback(() => {
    const nextKey = createFaqKey()
    onChangeItems([...items, { _key: nextKey, question: '', answer: '' }])
    setExpandedKeys((prev) => ({ ...prev, [nextKey]: true }))
  }, [items, onChangeItems])

  const removeItem = useCallback(
    (key: string) => {
      onChangeItems(items.filter((item) => item._key !== key))
    },
    [items, onChangeItems],
  )

  const moveItem = useCallback(
    (index: number, delta: -1 | 1) => {
      const target = index + delta
      if (target < 0 || target >= items.length) return
      const next = [...items]
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      onChangeItems(next)
    },
    [items, onChangeItems],
  )

  const handleBulkGenerate = useCallback(() => {
    const parsed = parseBulkFaqsText(bulkText)
    if (parsed.length === 0) {
      setBulkStatus({
        type: 'err',
        message:
          'Could not detect Q&A pairs. Try "1. Question?\\nAnswer" or "Q: ... / A: ...".',
      })
      return
    }
    const next =
      bulkMode === 'append' && items.length > 0 ? [...items, ...parsed] : parsed
    onChangeItems(next)
    setBulkText('')
    setShowBulkPaste(false)
    setBulkStatus({
      type: 'ok',
      message: `Added ${parsed.length} FAQ item${parsed.length === 1 ? '' : 's'} (${next.length} total).`,
    })
  }, [bulkMode, bulkText, items, onChangeItems])

  const handleGenerateFromContent = useCallback(() => {
    if (!onAutoGenerate) return
    const generated = onAutoGenerate()
    if (!generated || generated.length === 0) {
      setBulkStatus({
        type: 'err',
        message:
          'Add a Title, Client Overview, Challenge, Solution, or Technologies first so FAQs can be generated from the content.',
      })
      return
    }
    const existingFilled = items.filter(
      (item) => (item.question || '').trim() || (item.answer || '').trim(),
    )
    const seen = new Set(existingFilled.map((i) => (i.question || '').trim().toLowerCase()))
    const additions = generated.filter(
      (g) => !seen.has((g.question || '').trim().toLowerCase()),
    )
    if (additions.length === 0) {
      setBulkStatus({
        type: 'ok',
        message: 'Generated FAQs are already present in the list.',
      })
      return
    }
    const next = [...existingFilled, ...additions]
    onChangeItems(next)
    if (additions[0]?._key) {
      setExpandedKeys((prev) => ({ ...prev, [additions[0]._key]: true }))
    }
    setBulkStatus({
      type: 'ok',
      message: `Generated ${additions.length} FAQ${additions.length === 1 ? '' : 's'} from case study content.`,
    })
  }, [items, onAutoGenerate, onChangeItems])

  return (
    <div className="ub-faq-wrap">
      {/* Compact toggle bar for auto-generate & optional Bulk Paste */}
      <div className="ub-faq-toolbar">
        <span className="ub-faq-count">
          {items.length} FAQ{items.length === 1 ? '' : 's'}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          {onAutoGenerate && (
            <button
              type="button"
              disabled={readOnly}
              onClick={handleGenerateFromContent}
              className="ub-faq-toggle-bulk"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                borderColor: '#fed7aa',
                background: '#fff7ed',
                color: '#c2410c',
              }}
            >
              <SparklesIcon />
              <span>Generate from Content</span>
            </button>
          )}
          <button
            type="button"
            disabled={readOnly}
            onClick={() => {
              setShowBulkPaste((v) => !v)
              setBulkStatus(null)
            }}
            className="ub-faq-toggle-bulk"
          >
            {showBulkPaste ? 'Hide Bulk Paste' : 'Bulk Paste Multiple Q&As'}
          </button>
        </div>
      </div>

      {showBulkPaste && (
        <div className="ub-bulk-faq-box">
          <div className="ub-bulk-faq-head">
            <span className="ub-bulk-faq-title">Paste Multiple Q&amp;As at Once</span>
            {items.length > 0 && (
              <div className="ub-docx-mode-row" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  onClick={() => setBulkMode('append')}
                  className={`ub-docx-mode-btn ${
                    bulkMode === 'append' ? 'ub-docx-mode-btn--active' : ''
                  }`}
                >
                  Append
                </button>
                <button
                  type="button"
                  onClick={() => setBulkMode('replace')}
                  className={`ub-docx-mode-btn ${
                    bulkMode === 'replace' ? 'ub-docx-mode-btn--active' : ''
                  }`}
                >
                  Replace all
                </button>
              </div>
            )}
          </div>
          <p className="ub-bulk-faq-hint">
            Paste 6+ questions &amp; answers (e.g. 1. Question?/Answer or Q:/A:) to generate all cards in one click.
          </p>
          <textarea
            rows={4}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={`1. Why is AI agent security important?\nAI agents access enterprise systems and workflows...\n\n2. How can teams control agent permissions?\nBy enforcing Microsoft Entra ID roles and DLP policies...`}
            className="ub-bulk-faq-textarea"
          />
          <div className="ub-bulk-faq-actions">
            <button
              type="button"
              disabled={!bulkText.trim()}
              onClick={handleBulkGenerate}
              className="ub-bulk-faq-btn"
            >
              Generate FAQ Items
            </button>
          </div>
        </div>
      )}

      {bulkStatus && (
        <div
          className={`ub-docx-status ${
            bulkStatus.type === 'ok' ? 'ub-docx-status--ok' : 'ub-docx-status--err'
          }`}
          style={{ marginTop: 0 }}
        >
          {bulkStatus.message}
        </div>
      )}

      {/* Inline FAQ Accordion Cards */}
      {items.length > 0 ? (
        <div className="ub-faq-list">
          {items.map((item, idx) => {
            const key = item._key || `idx_${idx}`
            const isOpen =
              expandedKeys[key] !== undefined ? expandedKeys[key] : focusedKey === key
            const questionText = item.question || ''
            const answerText = item.answer || ''
            const isEmpty = !questionText.trim() || !answerText.trim()

            return (
              <div
                key={key}
                className={`ub-faq-item ${isEmpty ? 'ub-faq-item--warn' : ''}`}
              >
                <div className="ub-faq-item-head">
                  <button
                    type="button"
                    onClick={() => toggleItem(key)}
                    className="ub-faq-item-trigger"
                  >
                    <span className="ub-faq-index">Q{idx + 1}</span>
                    <span className="ub-faq-preview">
                      {questionText.trim() || 'Untitled question (click to edit)'}
                    </span>
                  </button>
                  <div className="ub-faq-item-controls">
                    <button
                      type="button"
                      title="Move up"
                      disabled={readOnly || idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      className="ub-faq-icon-btn"
                    >
                      <ChevronUpIcon />
                    </button>
                    <button
                      type="button"
                      title="Move down"
                      disabled={readOnly || idx === items.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      className="ub-faq-icon-btn"
                    >
                      <ChevronDownIcon />
                    </button>
                    <button
                      type="button"
                      title="Delete FAQ"
                      disabled={readOnly}
                      onClick={() => removeItem(key)}
                      className="ub-faq-icon-btn ub-faq-icon-btn--danger"
                    >
                      <TrashIcon />
                    </button>
                    <button
                      type="button"
                      title={isOpen ? 'Collapse' : 'Expand'}
                      onClick={() => toggleItem(key)}
                      className="ub-faq-icon-btn"
                    >
                      {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="ub-faq-item-body">
                    <label className="ub-faq-field">
                      <span className="ub-faq-label">Question</span>
                      <input
                        type="text"
                        readOnly={readOnly}
                        value={questionText}
                        onChange={(e) => updateItem(key, 'question', e.target.value)}
                        placeholder="e.g. Why is AI agent security important?"
                        className="ub-faq-input"
                      />
                    </label>
                    <label className="ub-faq-field">
                      <span className="ub-faq-label">Answer</span>
                      <textarea
                        rows={3}
                        readOnly={readOnly}
                        value={answerText}
                        onChange={(e) => updateItem(key, 'answer', e.target.value)}
                        placeholder="Write a concise 2-4 sentence answer..."
                        className="ub-faq-input ub-faq-textarea"
                      />
                    </label>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : null}

      <button type="button" disabled={readOnly} onClick={addFaqInline} className="ub-faq-add-btn">
        <AddIcon />
        <span>Add FAQ</span>
      </button>
    </div>
  )
}
