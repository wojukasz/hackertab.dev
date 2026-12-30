import { MdDensityLarge, MdDensityMedium, MdDensitySmall } from 'react-icons/md'
import { identifyUserListingMode, trackListingModeSelect } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { ListingMode } from 'src/types'
import { SettingsRadioGroup } from '../ui'

const DENSITY_OPTIONS: Array<{ value: ListingMode; label: string; icon: React.ReactNode }> = [
  { value: 'normal', label: 'Normal', icon: <MdDensityLarge /> },
  { value: 'compact', label: 'Compact', icon: <MdDensityMedium /> },
  { value: 'dense', label: 'Dense', icon: <MdDensitySmall /> },
]

export const DensityControl = () => {
  const listingMode = useUserPreferences((state) => state.listingMode)
  const setListingMode = useUserPreferences((state) => state.setListingMode)

  const onChange = (value: ListingMode) => {
    trackListingModeSelect(value)
    identifyUserListingMode(value)
    setListingMode(value)
  }

  return (
    <SettingsRadioGroup
      label="Density"
      options={DENSITY_OPTIONS}
      value={listingMode}
      onChange={onChange}
    />
  )
}
