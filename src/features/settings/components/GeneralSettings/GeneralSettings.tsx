import { BsMoonFill } from 'react-icons/bs'
import { IoMdSunny } from 'react-icons/io'
import { MdMonitor } from 'react-icons/md'
import { Footer } from 'src/components/Layout'
import { SettingsContentLayout } from 'src/components/Layout/SettingsContentLayout'
import {
  identifyUserLinksInNewTab,
  identifyUserTheme,
  trackTabTarget,
  trackThemeSelect,
} from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Theme } from 'src/types'
import { DensityControl } from '../LayoutControls'
import { SettingsField, SettingsRadioGroup, SettingsToggle } from '../ui'
import { DeleteAccount } from '../UserSettings/DeleteAccount'
import { UserInfo } from '../UserSettings/UserInfo'
import { DNDSettings } from './DNDSettings'
import { GridSettings } from './GridSettings'
import { LayoutSettings } from './LayoutSettings'

const themeOptions: Array<{ value: Theme; label: string; icon: React.ReactNode }> = [
  { value: 'light', label: 'Light', icon: <IoMdSunny /> },
  { value: 'dark', label: 'Dark', icon: <BsMoonFill /> },
  { value: 'system', label: 'System', icon: <MdMonitor /> },
]

export const GeneralSettings = () => {
  const {
    openLinksNewTab,
    theme,
    showReadPosts,
    setTheme,
    setOpenLinksNewTab,
    setShowReadPosts,
  } = useUserPreferences()

  const onOpenLinksNewTabChange = (checked: boolean) => {
    trackTabTarget(checked)
    identifyUserLinksInNewTab(checked)
    setOpenLinksNewTab(checked)
  }

  const onThemeChange = (newTheme: Theme) => {
    setTheme(newTheme)
    trackThemeSelect(newTheme)
    identifyUserTheme(newTheme)
  }

  return (
    <SettingsContentLayout
      title="General Settings"
      description="Customize your experience by selecting the number of cards you want to see, the search engine you want to use and more."
    >
      <div>
        <UserInfo />
        <LayoutSettings />
        <GridSettings />

        <SettingsField title="Theme">
          <SettingsRadioGroup
            label="Theme"
            options={themeOptions}
            value={theme}
            onChange={onThemeChange}
          />
        </SettingsField>

        <SettingsField title="Open links in a new tab">
          <SettingsToggle
            checked={openLinksNewTab}
            onChange={onOpenLinksNewTabChange}
            ariaLabel="Toggle open links in new tab"
          />
        </SettingsField>

        <SettingsField title="Display read posts">
          <SettingsToggle
            checked={showReadPosts}
            onChange={setShowReadPosts}
            ariaLabel="Toggle display read posts"
          />
        </SettingsField>

        <SettingsField title="Density">
          <DensityControl />
        </SettingsField>

        <DNDSettings />
        <DeleteAccount />
        <Footer />
      </div>
    </SettingsContentLayout>
  )
}
