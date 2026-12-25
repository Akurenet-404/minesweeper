import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Layout } from './components/Layout'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { RecordDetailPage } from './pages/RecordDetailPage'
import { RecordsPage } from './pages/RecordsPage'

import type { ReactElement } from 'react'

export function App(): ReactElement {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/game/:difficulty" element={<GamePage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/records/:id" element={<RecordDetailPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}