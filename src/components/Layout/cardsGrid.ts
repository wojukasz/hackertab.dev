import { useLayoutEffect, useState } from 'react'

const CARDS_GAP = 12
const MIN_CARD_WIDTH = 280
const MIN_CARD_HEIGHT = 200

type CardsGrid = { columns: number; rows: number }

type FitCardsGridParams = CardsGrid & {
  width: number
  height: number
  cardsCount: number
}

const countThatFits = (available: number, minSize: number) =>
  Math.max(1, Math.floor((available + CARDS_GAP) / (minSize + CARDS_GAP)))

/**
 * Reduces the requested grid to what the container can show at a readable card size, and to what
 * the number of cards can fill. Cards that do not fit are reached by scrolling sideways.
 */
export const fitCardsGrid = ({
  columns,
  rows,
  width,
  height,
  cardsCount,
}: FitCardsGridParams): CardsGrid => {
  const cards = Math.max(1, cardsCount)
  const fittedRows = Math.min(rows, cards, countThatFits(height, MIN_CARD_HEIGHT))
  const fittedColumns = Math.min(
    columns,
    Math.ceil(cards / fittedRows),
    countThatFits(width, MIN_CARD_WIDTH)
  )

  return { columns: fittedColumns, rows: fittedRows }
}

/** Returns null until the container has been measured, which happens before the first paint. */
export const useCardsGrid = (
  container: HTMLElement | null,
  { columns, rows, cardsCount }: CardsGrid & { cardsCount: number }
): CardsGrid | null => {
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)

  useLayoutEffect(() => {
    if (!container) {
      return
    }

    const measure = () => {
      const styles = window.getComputedStyle(container)
      const width = container.clientWidth
      const height =
        container.clientHeight -
        Number.parseFloat(styles.paddingTop) -
        Number.parseFloat(styles.paddingBottom)
      setSize((current) =>
        current?.width === width && current.height === height ? current : { width, height }
      )
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(container)
    return () => resizeObserver.disconnect()
  }, [container])

  return size && fitCardsGrid({ ...size, columns, rows, cardsCount })
}
