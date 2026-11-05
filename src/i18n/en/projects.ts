/** Projects page copy (EN, source of truth for the shape). Project items live in src/data/projects.ts. */
export const projects = {
  eyebrow: 'Projects',
  title: 'From ERPs to marketplaces, built end to end.',
  /** Count under the title rule, e.g. "03 projects". */
  count: (padded: string, n: number) => `${padded} ${n === 1 ? 'project' : 'projects'}`,
  techLabel: 'Technologies: ',
  featured: {
    eyebrow: 'Featured',
    galleryLabel: (name: string) => `${name} screenshots`,
    /** Label of a thumbnail button, e.g. "Show CRMundi Self Booking requests (data blurred)". */
    show: (alt: string) => `Show ${alt}`,
  },
}

export type ProjectsDict = typeof projects
