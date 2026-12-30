import { useId, useRef, useState } from 'react'
import { RiDashboardHorizontalFill } from 'react-icons/ri'
import {
  DensityControl,
  GridSizePicker,
  ViewControl,
} from 'src/features/settings/components/LayoutControls'
import { useUserPreferences } from 'src/stores/preferences'
import { CircleButton } from '../Elements'

const MENU_OFFSET = 8

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-2">
    <h3 className="m-0 text-xs font-semibold text-text-secondary">{title}</h3>
    {children}
  </section>
)

export const LayoutMenu = () => {
  const layout = useUserPreferences((state) => state.layout)
  const menuId = useId()
  const anchorRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ top: 0, right: 0 })

  const updatePosition = () => {
    const bounds = anchorRef.current?.getBoundingClientRect()
    if (bounds) {
      setPosition({
        top: bounds.bottom + MENU_OFFSET,
        right: document.documentElement.clientWidth - bounds.right,
      })
    }
  }

  return (
    <div ref={anchorRef} className="inline-flex">
      <CircleButton label="Layout options" popoverTarget={menuId} onClick={updatePosition}>
        <RiDashboardHorizontalFill />
      </CircleButton>
      {/* A native popover renders in the top layer, above the cards and their scroll buttons. */}
      <div
        id={menuId}
        popover="auto"
        role="dialog"
        aria-label="Layout options"
        style={position}
        className="fixed bottom-auto left-auto m-0 rounded-xl border border-card-border bg-card-bg p-4 text-text-primary shadow-[0_0_20px_var(--card-border-color)]"
        onKeyDown={(event) => {
          // The cards listen for the arrow keys on window to scroll sideways.
          if (event.key.startsWith('Arrow')) {
            event.stopPropagation()
          }
        }}
      >
        <div className="flex flex-col gap-4">
          <Section title="View">
            <ViewControl />
          </Section>
          {layout === 'cards' && (
            <Section title="Grid">
              <GridSizePicker />
            </Section>
          )}
          <Section title="Density">
            <DensityControl />
          </Section>
        </div>
      </div>
    </div>
  )
}
