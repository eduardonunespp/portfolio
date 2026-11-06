import type { ProjectsDict } from '../en/projects'

/** Projects page copy (pt-BR). Must satisfy the EN shape. */
export const projects: ProjectsDict = {
  eyebrow: 'Projetos',
  title: 'De ERPs a marketplaces, desenvolvidos de ponta a ponta.',
  count: (padded: string, n: number) => `${padded} ${n === 1 ? 'projeto' : 'projetos'}`,
  techLabel: 'Tecnologias: ',
  featured: {
    eyebrow: 'Destaque',
    galleryLabel: (name: string) => `Capturas de tela do ${name}`,
    show: (alt: string) => `Mostrar ${alt}`,
  },
}
