import { GameBoard, StatusPanel, Button } from '@minesweeper/ui-library'
import { useParams } from 'react-router-dom'

import type { ReactElement } from 'react'

export function GamePage(): ReactElement {
  const { difficulty } = useParams()
  const rows = difficulty === 'large' ? 16 : 9
  const cols = difficulty === 'large' ? 16 : 9
  const mines = difficulty === 'large' ? 40 : 10

  return (
    <div>
      <h1>Игра ({difficulty ?? 'small'})</h1>
      <StatusPanel time={0} minesLeft={mines} status="idle" />
      <GameBoard rows={rows} cols={cols} />
      <Button>Новая игра</Button>
    </div>
  )
}