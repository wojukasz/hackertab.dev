import clsx from 'clsx'
import { useRef, useState } from 'react'
import { identifyUserMaxVisibleCards, trackMaxVisibleCardsChange } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { useShallow } from 'zustand/shallow'

const MAX_COLUMNS = 12
const MAX_ROWS = 4

const range = (length: number) => Array.from({ length }, (_, index) => index + 1)
const clamp = (value: number, max: number) => Math.min(Math.max(value, 1), max)
const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? '' : 's'}`
const describe = (columns: number, rows: number) =>
  `${plural(columns, 'column')} × ${plural(rows, 'row')}`

const ARROW_STEPS: Record<string, [columns: number, rows: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

/** Picks columns and rows in one click, in the way word processors insert a table. */
export const GridSizePicker = () => {
  const { columns, rows, setMaxVisibleCards, setCardRows } = useUserPreferences(
    useShallow((state) => ({
      columns: state.maxVisibleCards,
      rows: state.cardRows,
      setMaxVisibleCards: state.setMaxVisibleCards,
      setCardRows: state.setCardRows,
    }))
  )
  const gridRef = useRef<HTMLDivElement>(null)
  const [preview, setPreview] = useState<{ columns: number; rows: number } | null>(null)
  const shown = preview ?? { columns, rows }

  const select = (newColumns: number, newRows: number) => {
    setCardRows(newRows)
    if (newColumns !== columns) {
      setMaxVisibleCards(newColumns)
      identifyUserMaxVisibleCards(newColumns)
      trackMaxVisibleCardsChange(newColumns)
    }
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = ARROW_STEPS[event.key]
    if (!step) {
      return
    }
    event.preventDefault()
    const newColumns = clamp(columns + step[0], MAX_COLUMNS)
    const newRows = clamp(rows + step[1], MAX_ROWS)
    setPreview(null)
    select(newColumns, newRows)
    gridRef.current?.querySelector<HTMLElement>(`[data-cell="${newColumns}x${newRows}"]`)?.focus()
  }

  return (
    <div>
      <div
        ref={gridRef}
        role="radiogroup"
        aria-label="Grid size"
        className="inline-grid"
        style={{ gridTemplateColumns: `repeat(${MAX_COLUMNS}, auto)` }}
        onKeyDown={onKeyDown}
        onPointerLeave={() => setPreview(null)}
      >
        {range(MAX_ROWS).flatMap((row) =>
          range(MAX_COLUMNS).map((column) => {
            const isSelected = column === columns && row === rows
            return (
              <button
                key={`${column}x${row}`}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={describe(column, row)}
                data-cell={`${column}x${row}`}
                tabIndex={isSelected ? 0 : -1}
                className="cursor-pointer rounded border-0 bg-transparent p-0.5 focus-visible:outline-2 focus-visible:outline-primary"
                onPointerEnter={() => setPreview({ columns: column, rows: row })}
                onClick={() => select(column, row)}
              >
                <span
                  className={clsx(
                    'block size-5 rounded-sm border',
                    column <= shown.columns && row <= shown.rows
                      ? 'border-primary bg-primary'
                      : 'border-card-action-fg/40'
                  )}
                />
              </button>
            )
          })
        )}
      </div>
      <div className="mt-1 text-sm text-text-primary">{describe(shown.columns, shown.rows)}</div>
    </div>
  )
}
