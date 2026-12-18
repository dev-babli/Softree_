'use client'

import { AddIcon, TrashIcon } from '@sanity/icons'
import { useCallback, useMemo } from 'react'
import { type ObjectInputProps, PatchEvent, set } from 'sanity'
import { parseTabularClipboardText } from '@/cms/lib/studio/docxToPortableText'

export type TableRowValue = {
  _key: string
  _type?: string
  cells?: string[]
}

export type ContentTableValue = {
  caption?: string
  hasHeaderRow?: boolean
  rows?: TableRowValue[]
}

function makeRowKey(index: number): string {
  return `tr_${Date.now().toString(36)}_${index}_${Math.random().toString(36).slice(2, 6)}`
}

function normalizeGrid(rows: TableRowValue[], minCols = 2): { rows: TableRowValue[]; colCount: number } {
  const safeRows =
    rows.length > 0
      ? rows
      : [
          { _key: makeRowKey(0), _type: 'tableRow', cells: ['Column 1', 'Column 2'] },
          { _key: makeRowKey(1), _type: 'tableRow', cells: ['', ''] },
        ]
  const colCount = Math.max(
    minCols,
    ...safeRows.map((r) => (Array.isArray(r.cells) ? r.cells.length : 0)),
  )
  return {
    colCount,
    rows: safeRows.map((row, idx) => {
      const cells = Array.isArray(row.cells) ? [...row.cells] : []
      while (cells.length < colCount) cells.push('')
      return {
        _key: row._key || makeRowKey(idx),
        _type: 'tableRow',
        cells,
      }
    }),
  }
}

/** Inline editable grid input for `contentTable` blocks inside Article Content. */
export default function ContentTableInput(props: ObjectInputProps) {
  const { value, onChange, readOnly } = props
  const tableVal = (value || {}) as ContentTableValue
  const hasHeaderRow = tableVal.hasHeaderRow !== false

  const { rows, colCount } = useMemo(
    () => normalizeGrid(Array.isArray(tableVal.rows) ? tableVal.rows : []),
    [tableVal.rows],
  )

  const patchRows = useCallback(
    (nextRows: TableRowValue[]) => {
      onChange(PatchEvent.from(set(nextRows, ['rows'])))
    },
    [onChange],
  )

  const updateCell = useCallback(
    (rowIdx: number, colIdx: number, text: string) => {
      const next = rows.map((row, r) =>
        r === rowIdx
          ? {
              ...row,
              cells: (row.cells || []).map((cell, c) => (c === colIdx ? text : cell)),
            }
          : row,
      )
      patchRows(next)
    },
    [patchRows, rows],
  )

  const addRow = useCallback(() => {
    patchRows([
      ...rows,
      {
        _key: makeRowKey(rows.length),
        _type: 'tableRow',
        cells: Array.from({ length: colCount }, () => ''),
      },
    ])
  }, [colCount, patchRows, rows])

  const removeRow = useCallback(
    (rowIdx: number) => {
      if (rows.length <= 1) return
      patchRows(rows.filter((_, idx) => idx !== rowIdx))
    },
    [patchRows, rows],
  )

  const addColumn = useCallback(() => {
    patchRows(
      rows.map((row, rIdx) => ({
        ...row,
        cells: [...(row.cells || []), rIdx === 0 && hasHeaderRow ? `Column ${colCount + 1}` : ''],
      })),
    )
  }, [colCount, hasHeaderRow, patchRows, rows])

  const removeColumn = useCallback(
    (colIdx: number) => {
      if (colCount <= 1) return
      patchRows(
        rows.map((row) => ({
          ...row,
          cells: (row.cells || []).filter((_, c) => c !== colIdx),
        })),
      )
    },
    [colCount, patchRows, rows],
  )

  return (
    <div className="ub-table-editor">
      <div className="ub-table-toolbar">
        <label className="ub-table-check">
          <input
            type="checkbox"
            checked={hasHeaderRow}
            disabled={readOnly}
            onChange={(e) => onChange(PatchEvent.from(set(e.target.checked, ['hasHeaderRow'])))}
          />
          <span>First row is header</span>
        </label>

        {!readOnly && (
          <div className="ub-table-actions">
            <button type="button" onClick={addRow} className="ub-table-btn">
              <AddIcon />
              <span>Add Row</span>
            </button>
            <button type="button" onClick={addColumn} className="ub-table-btn">
              <AddIcon />
              <span>Add Column</span>
            </button>
          </div>
        )}
      </div>

      <div className="ub-table-scroll">
        <table className="ub-table-grid">
          <tbody>
            {rows.map((row, rIdx) => {
              const isHeader = hasHeaderRow && rIdx === 0
              return (
                <tr key={row._key} className={isHeader ? 'ub-table-row--head' : ''}>
                  {(row.cells || []).map((cell, cIdx) => (
                    <td key={`${row._key}-${cIdx}`} className="ub-table-cell">
                      <div className="ub-table-cell-wrap">
                        <input
                          type="text"
                          value={cell}
                          disabled={readOnly}
                          placeholder={isHeader ? `Header ${cIdx + 1}` : 'Cell text'}
                          onChange={(e) => updateCell(rIdx, cIdx, e.target.value)}
                          onPaste={(e) => {
                            if (readOnly) return
                            const pasted = e.clipboardData.getData('text/plain')
                            const parsedMatrix = parseTabularClipboardText(pasted)
                            if (!parsedMatrix || parsedMatrix.length < 2) return
                            e.preventDefault()

                            const neededRows = Math.max(rows.length, rIdx + parsedMatrix.length)
                            const neededCols = Math.max(
                              colCount,
                              cIdx + Math.max(...parsedMatrix.map((pr) => pr.length)),
                            )

                            const merged: TableRowValue[] = []
                            for (let rr = 0; rr < neededRows; rr++) {
                              const existingRow = rows[rr]
                              const nextCells = Array.from(
                                { length: neededCols },
                                (_, cc) => existingRow?.cells?.[cc] ?? '',
                              )
                              const pasteRow = parsedMatrix[rr - rIdx]
                              if (pasteRow) {
                                pasteRow.forEach((val, offset) => {
                                  nextCells[cIdx + offset] = val
                                })
                              }
                              merged.push({
                                _key: existingRow?._key || makeRowKey(rr),
                                _type: 'tableRow',
                                cells: nextCells,
                              })
                            }
                            patchRows(merged)
                          }}
                          className={`ub-table-input ${isHeader ? 'ub-table-input--head' : ''}`}
                        />
                        {!readOnly && rIdx === 0 && colCount > 1 && (
                          <button
                            type="button"
                            onClick={() => removeColumn(cIdx)}
                            title={`Remove column ${cIdx + 1}`}
                            aria-label={`Remove column ${cIdx + 1}`}
                            className="ub-table-del-col"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </td>
                  ))}
                  {!readOnly && (
                    <td className="ub-table-row-ctrl">
                      <button
                        type="button"
                        disabled={rows.length <= 1}
                        onClick={() => removeRow(rIdx)}
                        title="Remove row"
                        aria-label={`Remove row ${rIdx + 1}`}
                        className="ub-table-del-row"
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <input
        type="text"
        value={tableVal.caption || ''}
        disabled={readOnly}
        placeholder="Optional table caption..."
        onChange={(e) => onChange(PatchEvent.from(set(e.target.value, ['caption'])))}
        className="ub-table-caption-input"
      />
    </div>
  )
}
