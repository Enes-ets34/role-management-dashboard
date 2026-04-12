import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { UserFormModal } from '@/features/users/components/user-form-modal'

describe('UserFormModal', () => {
  it('shows validation messages when submitting an empty form', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)

    render(<UserFormModal open onClose={vi.fn()} onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /Kaydet/i }))

    expect(await screen.findByText('İsim zorunludur.')).toBeInTheDocument()
    expect(screen.getByText('E-posta zorunludur.')).toBeInTheDocument()
    expect(screen.getByText('En az bir izin seçmelisiniz.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('shows duplicate-email error from submit handler', async () => {
    const user = userEvent.setup()
    const onSubmit = vi
      .fn()
      .mockRejectedValue(new Error('Bu e-posta ile kayıtlı bir kullanıcı var.'))

    render(<UserFormModal open onClose={vi.fn()} onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/Ad soyad/i), 'Yeni Kullanıcı')
    await user.type(screen.getByLabelText(/E-posta/i), 'duplicate@kurum.demo')
    await user.click(screen.getByRole('checkbox', { name: /^Okuma$/i }))

    await user.click(screen.getByRole('button', { name: /Kaydet/i }))

    expect(
      await screen.findByText(/Bu e-posta ile kayıtlı bir kullanıcı var/)
    ).toBeInTheDocument()

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('calls onSubmit with valid payload when form is filled correctly', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)

    render(<UserFormModal open onClose={vi.fn()} onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/Ad soyad/i), 'Geçerli Kullanıcı Adı')
    await user.type(
      screen.getByLabelText(/E-posta/i),
      'unique.user+vitest@kurum.demo'
    )
    await user.click(screen.getByRole('checkbox', { name: /^Okuma$/i }))

    await user.click(screen.getByRole('button', { name: /Kaydet/i }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Geçerli Kullanıcı Adı',
        email: 'unique.user+vitest@kurum.demo',
        permissions: expect.arrayContaining(['read']),
      })
    )
  })
})
