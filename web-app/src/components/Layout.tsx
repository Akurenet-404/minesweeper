import { NavBar } from './NavBar'

import type { JSX, ReactNode } from 'react'

export interface LayoutProps {
  readonly children: ReactNode
}

export function Layout({ children }: LayoutProps): JSX.Element {
  return (
    <div>
      <NavBar />
      <main>{children}</main>
    </div>
  )
}