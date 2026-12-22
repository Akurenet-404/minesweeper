import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'

import { App } from './App'

describe('App', () => {
  it('renders home page', () => {
    render(<App />)
    expect(screen.getByText('Сапёр')).toBeTruthy()
  })
})