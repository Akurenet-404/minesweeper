export interface StatusPanelProps {
  readonly time: number
  readonly minesLeft: number
  readonly status?: 'idle' | 'playing' | 'won' | 'lost'
  readonly onNewGame?: () => void
}

export function StatusPanel({
  time,
  minesLeft,
  status = 'idle',
  onNewGame
}: StatusPanelProps): JSX.Element {
  return (
    <div>
      StatusPanel: ⏱ {time}s, 💣 {minesLeft}, статус: {status}
      <button type="button" onClick={onNewGame}>Новая игра</button>
    </div>
  )
}