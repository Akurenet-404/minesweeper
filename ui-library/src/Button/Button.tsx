import type { JSX, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'ghost' | 'danger'

export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  readonly children: ReactNode
  readonly onClick?: () => void
  readonly variant?: ButtonVariant
  readonly size?: ButtonSize
  readonly disabled?: boolean
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false
}: ButtonProps): JSX.Element {
  return (
    <button
      type="button"
      data-variant={variant}
      data-size={size}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}