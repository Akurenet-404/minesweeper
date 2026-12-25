import { Link } from 'react-router-dom'

import type { ReactElement } from 'react'

export function NavBar(): ReactElement {
  return (
    <nav>
      <Link to="/">Главная</Link> | <Link to="/game/small">Игра</Link> | <Link to="/records">Рекорды</Link>
    </nav>
  )
}