import { Link } from 'react-router-dom'

import type { JSX } from 'react'

export function NavBar(): JSX.Element {
  return (
    <nav>
      <Link to="/">Главная</Link> | <Link to="/game/small">Игра</Link> | <Link to="/records">Рекорды</Link>
    </nav>
  )
}