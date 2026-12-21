export interface GameBoardProps {
  readonly rows: number
  readonly cols: number
}

export function GameBoard({ rows, cols }: GameBoardProps): JSX.Element {
  return (
    <div>
      GameBoard {rows}×{cols} (заглушка)
    </div>
  )
}