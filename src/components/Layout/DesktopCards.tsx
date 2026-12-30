import { Suspense, useLayoutEffect, useMemo, useState } from 'react'
//import SortableList, { SortableItem } from 'react-easy-sort'
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { clsx } from 'clsx'
import { MdOutlineDragIndicator } from 'react-icons/md'
import { CardPlaceholder } from 'src/components/placeholders'
import { SUPPORTED_CARDS } from 'src/config/supportedCards'
import { CustomRssCard } from 'src/features/cards'
import { trackPageDrag } from 'src/lib/analytics'
import { DesktopBreakpoint } from 'src/providers/DesktopBreakpoint'
import { useUserPreferences } from 'src/stores/preferences'
import { SelectedCard, SupportedCardType } from 'src/types'
import { useCardsGrid } from './cardsGrid'

type SortableItemProps = {
  id: string
  card: SupportedCardType
  withAds: boolean
}

const SortableItem = ({ id, card, withAds }: SortableItemProps) => {
  const { attributes, listeners, setNodeRef, isDragging, transform, transition } = useSortable({
    id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const Component = card.component || CustomRssCard

  return (
    <div ref={setNodeRef} style={style} data-card-wrapper>
      <Suspense fallback={<CardPlaceholder />}>
        <Component
          meta={card}
          className={clsx(isDragging && 'rotate-3 opacity-50')}
          withAds={withAds}
          knob={
            <DesktopBreakpoint>
              <button
                className="absolute left-0 top-0 hidden h-full w-12 cursor-grab items-center justify-center border-0 bg-transparent p-0 text-2xl text-[#96a2ae] opacity-0 transition-opacity duration-200 group-hover/card-header:flex group-hover/card-header:opacity-100 focus-visible:flex focus-visible:opacity-100"
                {...attributes}
                {...listeners}
              >
                <MdOutlineDragIndicator />
              </button>
            </DesktopBreakpoint>
          }
        />
      </Suspense>
    </div>
  )
}

export const DesktopCards = ({
  cards,
  userCustomCards,
  onContainerChange,
}: {
  cards: SelectedCard[]
  userCustomCards: SupportedCardType[]
  onContainerChange: (node: HTMLDivElement | null) => void
}) => {
  const AVAILABLE_CARDS = [...SUPPORTED_CARDS, ...userCustomCards]
  const { updateCardOrder, maxVisibleCards, cardRows } = useUserPreferences()
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = () => {
    setIsDragging(true)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setIsDragging(false)

    if (active.id !== over?.id) {
      const previousCard = cards.find((card) => card.name === active.id)
      const newCard = cards.find((card) => card.name === over?.id)
      if (!previousCard || !newCard) {
        return
      }

      const oldIndex = cards.findIndex((card) => card.name === previousCard.name)
      const newIndex = cards.findIndex((card) => card.name === newCard.name)

      updateCardOrder(oldIndex, newIndex)
      trackPageDrag()
    }
  }

  const memoCards = useMemo(() => {
    return cards
      .map((card) => {
        const constantCard = AVAILABLE_CARDS.find((c) => c.value === card.name)
        if (!constantCard) {
          return null
        }

        return {
          card: constantCard,
          id: card.name,
        }
      })
      .filter(Boolean) as { id: string; card: SupportedCardType }[]
  }, [cards])

  const grid = useCardsGrid(container, {
    columns: maxVisibleCards,
    rows: cardRows,
    cardsCount: memoCards.length,
  })
  const hasGrid = grid !== null

  // The cards are mounted once the grid is known, and the scroll buttons need to observe a card.
  useLayoutEffect(() => {
    onContainerChange(hasGrid ? container : null)
    return () => onContainerChange(null)
  }, [container, hasGrid, onContainerChange])

  return (
    <div
      ref={setContainer}
      data-cards-container="true"
      style={{ '--grid-columns': grid?.columns, '--grid-rows': grid?.rows } as React.CSSProperties}
      className={clsx(
        'cards-grid relative box-border h-full gap-[var(--cards-gap)] overflow-x-auto overflow-y-hidden pt-5 md:pb-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        isDragging ? '[scroll-snap-type:none]' : '[scroll-snap-type:x_mandatory]'
      )}
    >
      <DndContext
        sensors={sensors}
        autoScroll={{
          canScroll: (element) => element === container,
          threshold: { x: 0.15, y: 0 },
        }}
        onDragCancel={() => setIsDragging(false)}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
      >
        <SortableContext
          items={memoCards.map(({ id }) => id)}
          strategy={rectSortingStrategy}
        >
          {grid &&
            memoCards.map(({ id, card }, index) => {
              return <SortableItem key={id} id={id} card={card} withAds={index === 0} />
            })}
        </SortableContext>
      </DndContext>
    </div>
  )
}
