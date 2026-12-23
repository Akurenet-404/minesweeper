import type { JSX, ReactNode } from 'react'

import { NavBar } from './NavBar'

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