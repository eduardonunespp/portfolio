/** Projects page copy (EN, source of truth for the shape). Project items live in src/data/projects.ts. */
export const projects = {
  eyebrow: 'Projects',
  title: 'From ERPs to marketplaces, built end to end.',
  filters: {
    ariaLabel: 'Filter by technology',
    all: 'All',
  },
  /** Live count under the filters, e.g. "08 projects". */
  count: (padded: string, n: number) => `${padded} ${n === 1 ? 'project' : 'projects'}`,
  techLabel: 'Technologies: ',
}

export type ProjectsDict = typeof projects
