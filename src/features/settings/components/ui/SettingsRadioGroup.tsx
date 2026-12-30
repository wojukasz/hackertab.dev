import clsx from 'clsx'
import { useId } from 'react'

type SettingsRadioGroupProps<T extends string> = {
  label: string
  options: Array<{ value: T; label: string; icon?: React.ReactNode }>
  value: T
  onChange: (value: T) => void
}

export const SettingsRadioGroup = <T extends string>({
  label,
  options,
  value,
  onChange,
}: SettingsRadioGroupProps<T>) => {
  // The same setting can be mounted twice, in the header menu and in the settings page.
  const name = useId()

  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label
          key={option.value}
          className={clsx(
            'flex cursor-pointer select-none items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary',
            value === option.value
              ? 'border-button-bg bg-button-bg text-button-fg'
              : 'border-card-border bg-transparent text-text-secondary transition-colors hover:text-text-primary'
          )}
        >
          <input
            className="sr-only"
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          {option.icon}
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  )
}
