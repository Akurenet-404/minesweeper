import type { ReactNode } from 'react'
import type { ReactElement } from 'react'

export interface ModalProps {
  readonly open: boolean
  readonly children: ReactNode
  readonly onClose?: () => void
}

export function Modal({ open, children, onClose }: ModalProps): ReactElement | null {
  if (!open) return null

  return (
    <div>
      <div>{children}</div>
      <button type="button" onClick={onClose}>Закрыть</button>
    </div>
  )
}