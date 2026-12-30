import { RiSparkling2Fill } from 'react-icons/ri'
import { TfiLayoutColumn4Alt } from 'react-icons/tfi'
import { identifyDisplayLayout, trackDisplayTypeChange } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Layout } from 'src/types'
import { SettingsRadioGroup } from '../ui'

const VIEW_OPTIONS: Array<{ value: Layout; label: string; icon: React.ReactNode }> = [
  { value: 'cards', label: 'Cards', icon: <TfiLayoutColumn4Alt /> },
  { value: 'grid', label: 'AI Feed (Beta)', icon: <RiSparkling2Fill color="#F1D247" /> },
]

export const ViewControl = () => {
  const layout = useUserPreferences((state) => state.layout)
  const setLayout = useUserPreferences((state) => state.setLayout)

  const onChange = (value: Layout) => {
    setLayout(value)
    identifyDisplayLayout(value)
    trackDisplayTypeChange(value)
  }

  return (
    <SettingsRadioGroup label="View" options={VIEW_OPTIONS} value={layout} onChange={onChange} />
  )
}
