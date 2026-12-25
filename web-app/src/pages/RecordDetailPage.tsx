import { useParams } from 'react-router-dom'

import type { ReactElement } from 'react'

export function RecordDetailPage(): ReactElement {
  const { id } = useParams()

  return (
    <div>
      <h1>Рекорд #{id}</h1>
      <p>Детали рекорда (заглушка).</p>
    </div>
  )
}