import { NavBar } from './NavBar'

import type { ReactElement } from 'react'
import type { ReactNode } from 'react'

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