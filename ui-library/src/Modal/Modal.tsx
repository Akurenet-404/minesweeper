import type { JSX, ReactNode } from 'react'

export interface ModalProps {
  readonly open: boolean
  readonly children: ReactNode
  readonly onClose?: () => void
}

export function Modal({ open, children, onClose }: ModalProps): JSX.Element | null {
  if (!open) return null

  return (
    <div>
      <div>{children}</div>
      <button type="button" onClick={onClose}>Закрыть</button>
    </div>
  )
}