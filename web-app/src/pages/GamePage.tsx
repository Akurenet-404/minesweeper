import { GameBoard, StatusPanel } from '@minesweeper/ui-library'
import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import type { CellData, GameStatus } from '@minesweeper/ui-library'
import type { JSX } from 'react'

interface InternalCell extends CellData {
  readonly hasMine: boolean
  readonly adjacent: number
}

const DIFFICULTIES = {
  small: { rows: 9, cols: 9, mines: 10 },
  large: { rows: 16, cols: 16, mines: 40 }
} as const

type DifficultyKey = keyof typeof DIFFICULTIES

function createEmptyBoard(rows: number, cols: number): InternalCell[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      state: 'hidden' as const,
      value: 'empty' as const,
      hasMine: false,
      adjacent: 0
    }))
  )
}

function buildBoard(rows: number, cols: number, mines: number): InternalCell[][] {
  const board = createEmptyBoard(rows, cols)
  const total = rows * cols
  const indices = Array.from({ length: total }, (_, i) => i)

  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = indices[i]

    indices[i] = indices[j]
    indices[j] = tmp
  }

  for (let i = 0; i < mines; i++) {
    const idx = indices[i]
    const r = Math.floor(idx / cols)
    const c = idx % cols

    board[r][c] = { ...board[r][c], hasMine: true, value: 'mine' }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].hasMine) continue

      let count = 0

      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue
          const nr = r + dr
          const nc = c + dc

          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].hasMine) {
            count++
          }
        }
      }

      board[r][c] = {
        ...board[r][c],
        adjacent: count,
        value: count === 0 ? 'empty' : count
      }
    }
  }

  return board
}

function revealFlood(
  board: InternalCell[][],
  startR: number,
  startC: number,
  rows: number,
  cols: number
): void {
  const stack: [number, number][] = [[startR, startC]]

  while (stack.length > 0) {
    const item = stack.pop()

    if (!item) continue

    const [r, c] = item
    const cell = board[r][c]

    if (cell.state !== 'hidden' || cell.hasMine) continue
    board[r][c] = { ...cell, state: 'revealed' }

    if (cell.adjacent === 0) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue
          const nr = r + dr
          const nc = c + dc

          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            if (board[nr][nc].state === 'hidden' && !board[nr][nc].hasMine) {
              stack.push([nr, nc])
            }
          }
        }
      }
    }
  }
}

function saveRecord(difficulty: DifficultyKey, time: number): void {
  const key = 'minesweeper_records'
  const raw = localStorage.getItem(key)
  const records: Record<string, number[]> = raw ? JSON.parse(raw) : {}

  if (!records[difficulty]) records[difficulty] = []
  records[difficulty].push(time)
  records[difficulty].sort((a, b) => a - b)
  records[difficulty] = records[difficulty].slice(0, 10)
  localStorage.setItem(key, JSON.stringify(records))
}

export function GamePage(): JSX.Element {
  const params = useParams()
  const difficulty: DifficultyKey = params.difficulty === 'large' ? 'large' : 'small'
  const config = DIFFICULTIES[difficulty]

  useEffect(() => {
    setBoard(buildBoard(config.rows, config.cols, config.mines))
    setStatus('idle')
    setTime(0)
  }, [config.rows, config.cols, config.mines])

  const [board, setBoard] = useState<InternalCell[][]>(() =>
    buildBoard(config.rows, config.cols, config.mines),
  )
  const [status, setStatus] = useState<GameStatus>('idle')
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (status !== 'playing') return
    const interval = setInterval(() => setTime((t) => t + 1), 1000)

    return () => clearInterval(interval)
  }, [status])

  const flags = board.flat().filter((c) => c.state === 'flagged').length
  const minesLeft = config.mines - flags

  const reset = useCallback((): void => {
    setBoard(buildBoard(config.rows, config.cols, config.mines))
    setStatus('idle')
    setTime(0)
  }, [config.rows, config.cols, config.mines])

  const handleCellClick = (r: number, c: number): void => {
    if (status === 'won' || status === 'lost') return
    const cell = board[r][c]

    if (cell.state !== 'hidden') return

    const newBoard = board.map((row) => row.map((cl) => ({ ...cl })))

    if (status === 'idle') setStatus('playing')

    if (cell.hasMine) {
      for (const row of newBoard) {
        for (const cl of row) {
          if (cl.hasMine) cl.state = 'revealed'
        }
      }

      setBoard(newBoard)
      setStatus('lost')

      return
    }

    revealFlood(newBoard, r, c, config.rows, config.cols)
    setBoard(newBoard)

    const isWin = newBoard.every((row) =>
      row.every((cl) => cl.hasMine || cl.state === 'revealed')
    )

    if (isWin) {
      setStatus('won')
      saveRecord(difficulty, time)
    }
  }

  const handleRightClick = (r: number, c: number): void => {
    if (status === 'won' || status === 'lost') return
    const cell = board[r][c]

    if (cell.state === 'revealed') return

    const newBoard = board.map((row) => row.map((cl) => ({ ...cl })))

    newBoard[r][c].state = cell.state === 'flagged' ? 'hidden' : 'flagged'
    setBoard(newBoard)
    if (status === 'idle') setStatus('playing')
  }

  return (
    <div>
      <h1>Игра ({difficulty})</h1>
      <StatusPanel
        time={time}
        minesLeft={minesLeft}
        status={status}
        onNewGame={reset}
      />
      <GameBoard
        board={board}
        onCellClick={handleCellClick}
        onCellRightClick={handleRightClick}
      />
    </div>
  )
}