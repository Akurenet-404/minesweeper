import { useParams } from 'react-router-dom'
import { GameBoard, StatusPanel, Button } from '@minesweeper/ui-library'

export function GamePage(): JSX.Element {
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