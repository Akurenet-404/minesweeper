import type { JSX } from 'react'

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost'

export interface StatusPanelProps {
  readonly time: number
  readonly minesLeft: number
  readonly status: GameStatus
  readonly onNewGame?: () => void
  readonly disabled?: boolean
}

const STATUS_LABEL: Record<GameStatus, string> = {
  idle: 'Готов к игре',
  playing: 'Игра идёт',
  won: 'Победа!',
  lost: 'Поражение'
}

export function StatusPanel({
  time,
  minesLeft,
  status,
  onNewGame,
  disabled = false
}: StatusPanelProps): JSX.Element {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <div aria-label="timer">⏱ {time}s</div>
      <div aria-label="mines">💣 {minesLeft}</div>
      <div aria-label="status">{STATUS_LABEL[status]}</div>
      <button type="button" onClick={onNewGame} disabled={disabled}>
        Новая игра
      </button>
    </div>
  )
}