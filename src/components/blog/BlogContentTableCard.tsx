'use client'

import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  CheckCircle2,
  Copy,
  Maximize2,
  RotateCcw,
  Search,
  Table2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

export type ContentTableRowValue = {
  _key?: string
  cells?: string[]
}

export type ContentTableValue = {
  caption?: string
  hasHeaderRow?: boolean
  rows?: ContentTableRowValue[]
}

type SortDirection = 'asc' | 'desc' | null

function deriveFallbackTitle(headers: string[]): string {
  const joined = headers.join(' ').toLowerCase()
  if (joined.includes('before') && joined.includes('after')) {
    return 'Before & After Comparison'
  }
  if (joined.includes('step') || joined.includes('phase') || joined.includes('stage')) {
    return 'Process & Execution Matrix'
  }
  if (joined.includes('pros') || joined.includes('cons') || joined.includes('vs')) {
    return 'Feature Comparison Matrix'
  }
  return 'Structured Reference Table'
}

function isToolLikeColumn(header: string): boolean {
  return /\b(tool|tools|stack|tech|technology|technologies|platform|platforms|service|services|component|components|connector|connectors)\b/i.test(
    header,
  )
}

function isOutcomeLikeColumn(header: string): boolean {
  return /\b(outcome|outcomes|result|results|impact|benefit|benefits|deliverable|deliverables|kpi|status|readiness)\b/i.test(
    header,
  )
}

function tryParseToolChips(cell: string, header: string): string[] | null {
  const trimmed = cell.trim()
  if (!trimmed.includes(',')) return null
  const parts = trimmed
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean)
  if (parts.length < 2 || parts.length > 5) return null
  const maxChipLen = isToolLikeColumn(header) ? 34 : 26
  const valid = parts.every(
    (p) => p.length >= 2 && p.length <= maxChipLen && !/[.!?;:]/.test(p),
  )
  return valid ? parts : null
}

function compareCells(aRaw: string, bRaw: string): number {
  const a = (aRaw || '').trim()
  const b = (bRaw || '').trim()
  const aNum = a.match(/^(\d+(?:\.\d+)?)\b/)
  const bNum = b.match(/^(\d+(?:\.\d+)?)\b/)
  if (aNum && bNum) {
    const diff = Number(aNum[1]) - Number(bNum[1])
    if (diff !== 0) return diff
  }
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

function formatCsvCell(value: string): string {
  const cleaned = (value || '').replace(/\r?\n/g, ' ').trim()
  if (/[",]/.test(cleaned)) {
    return `"${cleaned.replace(/"/g, '""')}"`
  }
  return cleaned
}

function renderCellBody(cell: string, colIndex: number, header: string) {
  const trimmed = (cell || '').trim()
  if (!trimmed) {
    return <span className="text-slate-300">—</span>
  }

  // Primary column: numbered badges ("1. Assessment", "01 Assessment", "Step 1: ...")
  if (colIndex === 0) {
    const numberedDot = trimmed.match(/^(\d{1,2})\.\s+(.+)$/)
    if (numberedDot) {
      return (
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-[22px] min-w-[24px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#fff0e9] to-[#ffe1d2] px-1.5 text-[11px] font-extrabold tabular-nums text-[#e63b14] ring-1 ring-[#ff461e]/25">
            {numberedDot[1].padStart(2, '0')}
          </span>
          <span className="font-semibold leading-snug text-[#0f172a]">
            {numberedDot[2]}
          </span>
        </div>
      )
    }

    const phaseMatch = trimmed.match(/^(?:Step|Phase|Stage)\s*(\d{1,2})\s*[:.-]\s*(.+)$/i)
    if (phaseMatch) {
      return (
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-[22px] min-w-[24px] shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#fff0e9] to-[#ffe1d2] px-1.5 text-[11px] font-extrabold tabular-nums text-[#e63b14] ring-1 ring-[#ff461e]/25">
            {phaseMatch[1].padStart(2, '0')}
          </span>
          <span className="font-semibold leading-snug text-[#0f172a]">
            {phaseMatch[2]}
          </span>
        </div>
      )
    }

    return (
      <div className="flex items-start gap-2">
        <span
          aria-hidden="true"
          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff461e]/70 transition-transform duration-150 group-hover:scale-125 group-hover:bg-[#ff461e]"
        />
        <span className="font-semibold leading-snug text-[#0f172a]">{trimmed}</span>
      </div>
    )
  }

  // Tool / Tech Stack / Service pill clusters
  const chips = tryParseToolChips(trimmed, header)
  if (chips) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {chips.map((chip, idx) => (
          <span
            key={`${chip}-${idx}`}
            className="inline-flex items-center rounded-md border border-slate-200/90 bg-slate-50/90 px-2 py-0.5 text-[12px] font-medium leading-tight text-slate-700 transition-colors group-hover:border-[#ffd2bd] group-hover:bg-white"
          >
            {chip}
          </span>
        ))}
      </div>
    )
  }

  // Single tool item inside a dedicated Tool/Platform column
  if (isToolLikeColumn(header) && trimmed.length <= 32 && !/[.!?]/.test(trimmed)) {
    return (
      <span className="inline-flex items-center rounded-md border border-slate-200/90 bg-slate-50/90 px-2.5 py-0.5 text-[12px] font-medium text-slate-700 transition-colors group-hover:border-[#ffd2bd] group-hover:bg-white">
        {trimmed}
      </span>
    )
  }

  // Outcome / KPI / Readiness column subtle positive highlight
  if (isOutcomeLikeColumn(header)) {
    return (
      <div className="flex items-start gap-2">
        <CheckCircle2
          aria-hidden="true"
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600/85"
        />
        <span className="font-medium leading-relaxed text-[#0f172a]">{trimmed}</span>
      </div>
    )
  }

  return <span className="leading-relaxed text-[#334155]">{trimmed}</span>
}

export default function BlogContentTableCard({
  value,
}: {
  value: ContentTableValue
}) {
  const rawRows = value?.rows
  const rows = useMemo(
    () =>
      Array.isArray(rawRows)
        ? rawRows.filter((r) => Array.isArray(r?.cells) && r.cells.length > 0)
        : [],
    [rawRows],
  )

  const useHeader = value?.hasHeaderRow !== false && rows.length > 1
  const headerRow = useHeader ? rows[0] : null
  const bodyRows = useMemo(
    () => (useHeader ? rows.slice(1) : rows),
    [useHeader, rows],
  )

  const headers = useMemo(() => headerRow?.cells || [], [headerRow])
  const columnCount = headers.length || bodyRows[0]?.cells?.length || 0

  const [query, setQuery] = useState('')
  const [sortCol, setSortCol] = useState<number | null>(null)
  const [sortDir, setSortDir] = useState<SortDirection>(null)
  const [copied, setCopied] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    if (!isExpanded) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isExpanded])

  const filteredAndSortedRows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = q
      ? bodyRows.filter((row) =>
          (row.cells || []).some((cell) => (cell || '').toLowerCase().includes(q)),
        )
      : bodyRows

    if (sortCol === null || sortDir === null) return filtered

    return [...filtered].sort((a, b) => {
      const aVal = a.cells?.[sortCol] || ''
      const bVal = b.cells?.[sortCol] || ''
      const res = compareCells(aVal, bVal)
      return sortDir === 'asc' ? res : -res
    })
  }, [bodyRows, query, sortCol, sortDir])

  if (rows.length === 0) return null

  const cardTitle = value?.caption?.trim() || deriveFallbackTitle(headers)
  const showSearch = bodyRows.length >= 4

  const toggleSort = (colIndex: number) => {
    if (sortCol !== colIndex) {
      setSortCol(colIndex)
      setSortDir('asc')
    } else if (sortDir === 'asc') {
      setSortDir('desc')
    } else {
      setSortCol(null)
      setSortDir(null)
    }
  }

  const handleCopyCsv = async () => {
    const allExportRows = [
      ...(headerRow ? [headerRow.cells || []] : []),
      ...filteredAndSortedRows.map((r) => r.cells || []),
    ]
    const csv = allExportRows.map((r) => r.map(formatCsvCell).join(',')).join('\n')
    try {
      await navigator.clipboard.writeText(csv)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable; fail silently without crashing
    }
  }

  const renderTableCard = (expanded: boolean) => (
    <figure
      className={
        expanded
          ? 'flex max-h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl'
          : 'my-9 overflow-hidden rounded-2xl border border-[#eedbd1] bg-white shadow-[0_18px_46px_-22px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.03]'
      }
    >
      {/* Signature Top Gradient Accent */}
      <div className="h-1 w-full shrink-0 bg-gradient-to-r from-[#ff461e] via-[#ff6a3d] to-[#ffb08a]" />

      {/* Advanced Card Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-r from-[#fff8f4] via-white to-slate-50/70 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5a2c] to-[#e63b14] text-white shadow-[0_4px_12px_rgba(255,70,30,0.28)]">
            <Table2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[13.5px] font-bold tracking-tight text-[#0f172a] sm:text-[14px]">
              {cardTitle}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11.5px] font-medium text-slate-500">
              <span>
                {filteredAndSortedRows.length}
                {query.trim() ? ` of ${bodyRows.length}` : ''} rows
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{columnCount} columns</span>
            </div>
          </div>
        </div>

        {/* Right Controls: Live Filter, Copy CSV, Expand */}
        <div className="flex flex-wrap items-center gap-2">
          {showSearch && (
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter rows..."
                aria-label="Filter table rows"
                className="h-8 w-36 rounded-lg border border-slate-200/90 bg-white pr-7 pl-8 text-[12px] font-medium text-[#0f172a] placeholder:text-slate-400 transition-all focus:w-44 focus:border-[#ff461e]/50 focus:ring-2 focus:ring-[#ff461e]/15 focus:outline-none sm:w-44 sm:focus:w-52"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear table filter"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handleCopyCsv}
            title="Copy table as CSV"
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-semibold transition-all ${
              copied
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-slate-200/90 bg-white text-slate-600 hover:border-[#ffd2bd] hover:bg-[#fff7f3] hover:text-[#ff461e]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">CSV</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={expanded ? 'Close expanded table' : 'Expand table'}
            title={expanded ? 'Close expanded view' : 'Open expanded table view'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600 transition-all hover:border-[#ffd2bd] hover:bg-[#fff7f3] hover:text-[#ff461e]"
          >
            {expanded ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scrollable Data Grid */}
      <div className={expanded ? 'flex-1 overflow-auto' : 'overflow-x-auto'}>
        <table className="softree-content-table w-full min-w-[580px] border-collapse text-left text-[13.5px] leading-relaxed text-[#334155] sm:text-[14px]">
          {headerRow && (
            <thead className="sticky top-0 z-20 bg-gradient-to-r from-[#0b1324] via-[#131f37] to-[#1a2944] text-[11px] font-bold uppercase tracking-[0.09em] text-white">
              <tr>
                {(headerRow.cells || []).map((cell, ci) => {
                  const isSorted = sortCol === ci && sortDir !== null
                  const isFirstCol = ci === 0
                  return (
                    <th
                      key={`${headerRow._key || 'hdr'}-${ci}`}
                      scope="col"
                      className={`border-r border-white/[0.08] p-0 last:border-r-0 ${
                        isFirstCol ? 'sm:sticky sm:left-0 sm:z-30 sm:bg-[#0e182d]' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSort(ci)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.07] ${
                          isSorted ? 'text-[#ff9c7d]' : 'text-white/95'
                        }`}
                      >
                        <span>{cell}</span>
                        <span className="shrink-0 opacity-75">
                          {isSorted && sortDir === 'asc' ? (
                            <ArrowUp className="h-3.5 w-3.5 text-[#ff6b3d]" aria-hidden="true" />
                          ) : isSorted && sortDir === 'desc' ? (
                            <ArrowDown className="h-3.5 w-3.5 text-[#ff6b3d]" aria-hidden="true" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 opacity-50" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </th>
                  )
                })}
              </tr>
            </thead>
          )}

          <tbody className="divide-y divide-slate-200/75">
            {filteredAndSortedRows.length === 0 ? (
              <tr>
                <td
                  colSpan={Math.max(1, columnCount)}
                  className="px-4 py-10 text-center text-[13.5px] text-slate-500"
                >
                  <div>No matching rows found for &ldquo;{query.trim()}&rdquo;.</div>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-[#ff461e] hover:bg-[#fff3ed]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Clear filter</span>
                  </button>
                </td>
              </tr>
            ) : (
              filteredAndSortedRows.map((row, ri) => {
                const isStriped = ri % 2 === 1
                const cells = row.cells || []
                return (
                  <tr
                    key={row._key || `row-${ri}`}
                    className={`group transition-colors duration-150 hover:bg-[#fff6f1] ${
                      isStriped ? 'bg-[#f8fafc]/80' : 'bg-white'
                    }`}
                  >
                    {cells.map((cell, ci) => {
                      const isFirstCol = ci === 0
                      const colHeader = headers[ci] || ''
                      return (
                        <td
                          key={`${row._key || ri}-${ci}`}
                          className={`border-r border-slate-100/90 px-4 py-3.5 align-top last:border-r-0 ${
                            isFirstCol
                              ? `border-l-2 border-l-transparent group-hover:border-l-[#ff461e] sm:sticky sm:left-0 sm:z-10 ${
                                  isStriped
                                    ? 'sm:bg-[#f8fafc] sm:group-hover:bg-[#fff6f1]'
                                    : 'sm:bg-white sm:group-hover:bg-[#fff6f1]'
                                }`
                              : ''
                          }`}
                        >
                          {renderCellBody(cell, ci, colHeader)}
                        </td>
                      )
                    })}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Hint Bar */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-[#fcfcfd] px-4 py-2 text-[11.5px] font-medium text-slate-500 sm:px-5">
        <span>Click any column header to sort · Scroll horizontally for wide tables</span>
        {(sortCol !== null || query.trim() !== '') && (
          <button
            type="button"
            onClick={() => {
              setSortCol(null)
              setSortDir(null)
              setQuery('')
            }}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#ff461e] hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset view</span>
          </button>
        )}
      </figcaption>
    </figure>
  )

  return (
    <>
      {renderTableCard(false)}

      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={cardTitle}
          onClick={() => setIsExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-6xl justify-center"
          >
            {renderTableCard(true)}
          </div>
        </div>
      )}
    </>
  )
}
