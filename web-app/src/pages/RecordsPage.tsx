import { Link } from 'react-router-dom'

import type { JSX } from 'react'

export function RecordsPage(): JSX.Element {
  const raw = localStorage.getItem('minesweeper_records')
  const records: Record<string, number[]> = raw ? JSON.parse(raw) : {}

  return (
    <div>
      <h1>Рекорды</h1>
      {(['small', 'large'] as const).map((key) => (
        <div key={key}>
          <h2>{key === 'small' ? '9×9' : '16×16'}</h2>
          {records[key] && records[key].length > 0 ? (
            <ul>
              {records[key].map((t, i) => (
                <li key={i}>
                  <Link to={`/records/${key}-${i}`}>{t} сек</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>Рекордов пока нет.</p>
          )}
        </div>
      ))}
    </div>
  )
}