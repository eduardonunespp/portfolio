import type { ProjectsDict } from '../en/projects'

/** Projects page copy (pt-BR). Must satisfy the EN shape. */
export const projects: ProjectsDict = {
  eyebrow: 'Projetos',
  title: 'De ERPs a marketplaces, construídos de ponta a ponta.',
  count: (padded: string, n: number) => `${padded} ${n === 1 ? 'projeto' : 'projetos'}`,
  techLabel: 'Tecnologias: ',
}
