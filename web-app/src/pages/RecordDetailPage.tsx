import { useParams } from 'react-router-dom'

import type { JSX } from 'react'

export function RecordDetailPage(): JSX.Element {
  const { id } = useParams()

  return (
    <div>
      <h1>Рекорд #{id}</h1>
      <p>Детали рекорда (заглушка).</p>
    </div>
  )
}