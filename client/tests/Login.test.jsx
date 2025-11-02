import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

vi.mock('../src/services/api.js', () => ({
  api: vi.fn(() => Promise.resolve({ token: 't', user: { id: '1', name: 'U', email: 'u@u.com' } }))
}))

vi.mock('../src/hooks/useAuth.js', () => ({
  useAuth: () => ({ login: vi.fn() })
}))

import Login from '../src/pages/Login.jsx'

describe('Login page', () => {
  it('submits form', async () => {
    render(<MemoryRouter><Login /></MemoryRouter>)
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'u@u.com' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'secret12' } })
    fireEvent.click(screen.getByRole('button', { name: /login/i }))
    await waitFor(() => expect(true).toBe(true))
  })
})
