/**
 * Experience page copy (EN, source of truth for the shape).
 * Dates and job order live in src/components/experience/jobs.ts.
 */
export interface JobCopy {
  company: string
  /** e.g. "Full Stack · Contractor" */
  role: string
  highlights: string[]
}

export interface ExperienceDict {
  eyebrow: string
  title: string
  downloadCv: string
  jobs: Record<'aled' | 'neoCode' | 'softwareCore', JobCopy>
  skillsPrompt: string
  skillsLink: string
}

export const experience: ExperienceDict = {
  eyebrow: 'Experience',
  title: 'From internship to front-end leadership.',
  downloadCv: 'Download full CV',
  jobs: {
    aled: {
      company: 'ALED',
      role: 'Full Stack · Contractor',
      highlights: [
        'Developed and maintained an ERP with React and Java/Spring tailored to the lighting sector, from user management to logistics flow control.',
        'Played a key role leading the Front-End team, improving the existing architecture and making the system scalable.',
        'Adopted scalable architecture practices and optimization techniques to improve overall application performance.',
      ],
    },
    neoCode: {
      company: 'Neo Code Solutions',
      role: 'Full Stack · Freelance contractor',
      highlights: [
        "Developed and maintained MVP applications, delivering high-quality solutions tailored to each client's needs.",
        'Took an active part in development meetings, contributing ideas that drove project progress and communication between teams.',
        'Conducted detailed code reviews, ensuring consistency, security and efficiency at every stage.',
      ],
    },
    softwareCore: {
      company: 'Software Development Core',
      role: 'Full Stack · Internship',
      highlights: [
        'Collaborated on the front-end of the Academic Restaurant application, serving hundreds of students and optimizing service capacity.',
        'Contributed to an ERP used by over 2,000 students and staff, delivering high-impact tasks that improved campus administrative processes.',
        "Performed code reviews and unit tests on teammates' projects.",
        'Improved performance and architecture by applying design patterns and fixing irregularities.',
        'Mentored new members of the technical team.',
      ],
    },
  },
  skillsPrompt: 'Want to see the tools behind this work?',
  skillsLink: 'Explore my skills',
}
