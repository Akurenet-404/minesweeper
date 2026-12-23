import { jest, describe, it, expect } from '@jest/globals'
import { render, screen, fireEvent } from '@testing-library/react'

import { Button } from './Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click</Button>)
    expect(screen.getByText('Click')).toBeTruthy()
  })

  it('calls onClick', () => {
    const onClick = jest.fn()

    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('disabled blocks click', () => {
    const onClick = jest.fn()

    render(<Button onClick={onClick} disabled>Click</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies variant and size attributes', () => {
    render(<Button variant="danger" size="lg">X</Button>)
    const btn = screen.getByRole('button')

    expect(btn.getAttribute('data-variant')).toBe('danger')
    expect(btn.getAttribute('data-size')).toBe('lg')
  })
})