import { useUserPreferences } from 'src/stores/preferences'
import { GridSizePicker } from '../LayoutControls'
import { SettingsField, SettingsHint } from '../ui'

export const GridSettings = () => {
  const layout = useUserPreferences((state) => state.layout)

  if (layout === 'grid') {
    return null // Hide this setting in grid layout
  }

  return (
    <SettingsField title="Cards grid">
      <GridSizePicker />
      <SettingsHint>
        Fewer columns or rows are shown when the window is too small to fit them. Scroll sideways to
        reach the remaining cards.
      </SettingsHint>
    </SettingsField>
  )
}
