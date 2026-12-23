import { Button } from '@minesweeper/ui-library'
import type { JSX } from 'react'
import { Link } from 'react-router-dom'

export function HomePage(): JSX.Element {
  return (
    <div>
      <h1>Сапёр</h1>
      <p>Выберите сложность:</p>
      <Link to="/game/small"><Button>9×9</Button></Link>
      <Link to="/game/large"><Button>16×16</Button></Link>
    </div>
  )
}