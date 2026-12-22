import type { ReactElement } from 'react'
import type { ReactNode } from 'react'

import { NavBar } from './NavBar'

export interface LayoutProps {
  readonly children: ReactNode
}

export function Layout({ children }: LayoutProps): ReactElement {
  return (
    <div>
      <NavBar />
      <main>{children}</main>
    </div>
  )
}