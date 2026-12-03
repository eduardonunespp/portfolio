import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'
import { LANG_STORAGE_KEY } from './I18nProvider'

describe('language toggle', () => {
  it('defaults to English', () => {
    renderApp('/experience')
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  })

  it('switches copy to pt-BR, updates <html lang> and title, and persists the choice', async () => {
    const user = userEvent.setup()
    renderApp('/experience')

    await user.click(screen.getByRole('button', { name: 'Ver em português' }))

    const nav = screen.getByRole('navigation', { name: 'Principal' })
    expect(within(nav).getByRole('link', { name: 'Experiência' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Início' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(document.title).toBe('Experiência — Carlos Eduardo')
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('pt')

    await user.click(screen.getByRole('button', { name: 'View in English' }))
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('en')
  })

  it('restores the persisted language on load', () => {
    window.localStorage.setItem(LANG_STORAGE_KEY, 'pt')
    renderApp('/')
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('ignores invalid stored values', () => {
    window.localStorage.setItem(LANG_STORAGE_KEY, 'fr')
    renderApp('/')
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  })

  it('still works when localStorage throws', async () => {
    const user = userEvent.setup()
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    renderApp('/')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument()
    get.mockRestore()
    set.mockRestore()
  })
})
