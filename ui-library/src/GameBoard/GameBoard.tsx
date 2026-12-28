import type { ReactElement } from 'react'

export interface GameBoardProps {
  readonly rows: number
  readonly cols: number
}

export function GameBoard({ rows, cols }: GameBoardProps): ReactElement {
  return (
    <div>
      GameBoard {rows}×{cols} (заглушка)
    </div>
  )
}