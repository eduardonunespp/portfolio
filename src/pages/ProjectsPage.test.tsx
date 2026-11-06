import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { projects } from '../data/projects'
import { renderApp } from '../test/renderApp'

const CRMUNDI_TECH =
  'React.JS · Angular 20 · PrimeNG · Python 3.12 · FastAPI · MySQL (multi-schema) · AWS (ECS Fargate, Lambda, S3) · GitLab CI/CD'

function list() {
  return screen.getAllByRole('list').find((l) => l.classList.contains('projects-list'))!
}
function featured() {
  return screen.getByRole('article', { name: /CRMundi/ })
}
function gallery() {
  return within(featured()).getByRole('group', { name: 'CRMundi screenshots' })
}
function mainImage() {
  return gallery().querySelector('.featured__main img') as HTMLImageElement
}

describe('Projects page', () => {
  it('renders CRMundi (featured), SysLed and SysRa in order, numbered 01–03', () => {
    renderApp('/projects')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From ERPs to marketplaces, built end to end.')
    expect(projects.map((p) => p.id)).toEqual(['crmundi', 'sysled', 'sysra'])
    expect(within(featured()).getByRole('heading', { level: 2 })).toHaveTextContent('01CRMundi')
    const titles = within(list()).getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(titles).toEqual(['02SysLed', '03SysRa'])
    expect(screen.getByText('03 projects')).toBeInTheDocument()
  })

  it('shows the featured copy: lead, the three labelled blocks and the tech line', () => {
    renderApp('/projects')
    const block = featured()
    expect(within(block).getByText('Featured')).toBeInTheDocument()
    expect(within(block).getByText('SaaS / Travel CRM')).toBeInTheDocument()
    expect(within(block).getByText(/^Multi-tenant SaaS platform for travel agencies/)).toHaveClass('featured__lead')
    const labels = within(block).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(labels).toEqual(['Customer service', 'Integrations', 'Modules'])
    expect(within(block).getByText(/^ChatMundi, a dedicated FastAPI service/)).toBeInTheDocument()
    expect(within(block).getByText(/^Flight and hotel search connect to external suppliers/)).toBeInTheDocument()
    expect(within(block).getByText(/^Plan-gated satellite modules extend the core/)).toBeInTheDocument()
    expect(block.querySelector('.featured__tech')).toHaveTextContent(`Technologies: ${CRMUNDI_TECH}`)
    expect(within(block).queryByText('[Your role]')).not.toBeInTheDocument()
  })

  it('CRMundi has 3 screenshots with redaction-aware alt texts, ChatMundi as the cover', () => {
    renderApp('/projects')
    const crmundi = projects[0]
    expect(crmundi.images).toHaveLength(3)
    // Alts say what was redacted (Self Booking only has the tenant code blurred, so no note).
    expect(crmundi.images.map((img) => img.alt.en)).toEqual([
      'CRMundi ChatMundi inbox (phone numbers blurred)',
      'CRMundi Self Booking requests',
      'CRMundi Gerente Mundi AI assistant (data blurred)',
    ])
    expect(crmundi.images.map((img) => img.alt.pt)).toEqual([
      'Caixa de entrada do ChatMundi no CRMundi (telefones desfocados)',
      'Solicitações de Self Booking no CRMundi',
      'Assistente de IA Gerente Mundi no CRMundi (dados desfocados)',
    ])
    expect(mainImage()).toHaveAttribute('alt', 'CRMundi ChatMundi inbox (phone numbers blurred)')
    expect(mainImage()).toHaveAttribute('srcset', expect.stringMatching(/1200w, .+ 2400w$/))
    expect(within(gallery()).getAllByRole('button')).toHaveLength(2)
  })

  it('swaps a thumbnail into the main frame on click and on keyboard activation', async () => {
    const user = userEvent.setup()
    renderApp('/projects')
    const chatSrc = mainImage().getAttribute('src')

    const selfBooking = within(gallery()).getByRole('button', {
      name: 'Show CRMundi Self Booking requests',
    })
    expect(selfBooking).toHaveAttribute('aria-controls', gallery().querySelector('.featured__main')!.id)
    await user.click(selfBooking)

    expect(mainImage()).toHaveAttribute('alt', 'CRMundi Self Booking requests')
    expect(mainImage().getAttribute('src')).not.toBe(chatSrc)
    // The old main image takes the clicked thumbnail's slot.
    const buttons = within(gallery()).getAllByRole('button')
    expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual([
      'Show CRMundi ChatMundi inbox (phone numbers blurred)',
      'Show CRMundi Gerente Mundi AI assistant (data blurred)',
    ])

    buttons[1].focus()
    await user.keyboard('{Enter}')
    expect(mainImage()).toHaveAttribute('alt', 'CRMundi Gerente Mundi AI assistant (data blurred)')
    await user.keyboard(' ')
    expect(mainImage()).toHaveAttribute('alt', 'CRMundi Self Booking requests')
  })

  it('has no technology filter and no outbound links in the project rows', () => {
    renderApp('/projects')
    expect(screen.queryByRole('group', { name: /Filter by technology/ })).not.toBeInTheDocument()
    expect(within(list()).queryAllByRole('link')).toHaveLength(0)
    expect(within(featured()).queryAllByRole('link')).toHaveLength(0)
  })

  it('shows SysLed and SysRa in browser frames with responsive images', () => {
    renderApp('/projects')
    for (const article of within(list()).getAllByRole('article')) {
      expect(article.querySelector('.work__frame > .work__bar[aria-hidden="true"]')).not.toBeNull()
    }
    const sysled = screen.getByRole('img', { name: 'SysLed sign-in screen' })
    expect(sysled).toHaveAttribute('sizes', '(min-width: 1000px) 58vw, 100vw')
    expect(sysled).toHaveAttribute('width', '2400')
    expect(screen.getByRole('img', { name: 'SysRa landing page' })).toBeInTheDocument()
  })

  it('translates the page to pt-BR', async () => {
    const user = userEvent.setup()
    renderApp('/projects')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('De ERPs a marketplaces, desenvolvidos de ponta a ponta.')
    expect(screen.getByText('03 projetos')).toBeInTheDocument()

    const block = featured()
    expect(within(block).getByText('Destaque')).toBeInTheDocument()
    expect(within(block).getByText('SaaS / CRM de turismo')).toBeInTheDocument()
    expect(within(block).getByText(/^Plataforma SaaS multi-tenant para agências de viagem/)).toBeInTheDocument()
    const labels = within(block).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(labels).toEqual(['Atendimento', 'Integrações', 'Módulos'])
    expect(within(block).getByText(/^O ChatMundi, um serviço dedicado em FastAPI/)).toBeInTheDocument()
    expect(within(block).getByText(/^A busca de voos e hotéis/)).toBeInTheDocument()
    expect(within(block).getByText(/^Módulos satélites/)).toBeInTheDocument()
    expect(block.querySelector('.featured__tech')).toHaveTextContent(`Tecnologias: ${CRMUNDI_TECH}`)

    const g = within(block).getByRole('group', { name: 'Capturas de tela do CRMundi' })
    expect(within(g).getByRole('img', { name: 'Caixa de entrada do ChatMundi no CRMundi (telefones desfocados)' })).toBeInTheDocument()
    expect(
      within(g).getByRole('button', { name: 'Mostrar Solicitações de Self Booking no CRMundi' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Tela de login do SysLed' })).toBeInTheDocument()
    expect(screen.getByText('Gestão')).toBeInTheDocument()
    expect(document.title).toBe('Projetos — Carlos Eduardo')
  })
})
