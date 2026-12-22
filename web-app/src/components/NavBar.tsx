import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'

export function NavBar(): ReactElement {
  return (
    <nav>
      <Link to="/">Главная</Link> | <Link to="/game/small">Игра</Link> | <Link to="/records">Рекорды</Link>
    </nav>
  )
}