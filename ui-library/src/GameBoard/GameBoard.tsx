import type { JSX } from 'react'

export type CellState = 'hidden' | 'revealed' | 'flagged'

export type CellValue = 'empty' | 'mine' | number

export interface CellData {
  readonly state: CellState
  readonly value: CellValue
}

export interface GameBoardProps {
  readonly board: ReadonlyArray<ReadonlyArray<CellData>>
  readonly onCellClick?: (row: number, col: number) => void
  readonly onCellRightClick?: (row: number, col: number) => void
  readonly disabled?: boolean
}

export function GameBoard({
  board,
  onCellClick,
  onCellRightClick,
  disabled = false
}: GameBoardProps): JSX.Element {
  const cols = board[0]?.length ?? 0

  const getContent = (cell: CellData): string => {
    if (cell.state === 'flagged') return '🚩'
    if (cell.state === 'hidden') return ''
    if (cell.value === 'mine') return '💣'
    if (cell.value === 'empty') return ''

    return String(cell.value)
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 32px)`,
        gap: '2px',
        opacity: disabled ? 0.6 : 1
      }}
    >
      {board.map((row, r) =>
        row.map((cell, c) => (
          <button
            key={`${r}-${c}`}
            type="button"
            disabled={disabled}
            onClick={() => onCellClick?.(r, c)}
            onContextMenu={(e) => {
              e.preventDefault()
              onCellRightClick?.(r, c)
            }}
            style={{ width: 32, height: 32 }}
            aria-label={`cell ${r} ${c}`}
          >
            {getContent(cell)}
          </button>
        ))
      )}
    </div>
  )
}