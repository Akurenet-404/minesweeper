import type { JSX } from 'react'
import { Link } from 'react-router-dom'

export function NavBar(): JSX.Element {
  return (
    <nav>
      <Link to="/">Главная</Link> | <Link to="/game/small">Игра</Link> | <Link to="/records">Рекорды</Link>
    </nav>
  )
}