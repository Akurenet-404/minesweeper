import type { ReactElement } from 'react'
import { useParams } from 'react-router-dom'

export function RecordDetailPage(): ReactElement {
  const { id } = useParams()

  return (
    <div>
      <h1>Рекорд #{id}</h1>
      <p>Детали рекорда (заглушка).</p>
    </div>
  )
}