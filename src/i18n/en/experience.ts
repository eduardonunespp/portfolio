/**
 * Experience page copy (EN, source of truth for the shape).
 * Dates and job order live in src/components/experience/jobs.ts.
 */
export interface JobCopy {
  company: string
  /** e.g. "Full Stack · Contractor" ("[Role] · [Contract type]" while unknown) */
  role: string
  highlights: string[]
}

export interface ExperienceDict {
  eyebrow: string
  title: string
  downloadCv: string
  /** End of the current job's period. */
  present: string
  /** Shown in place of a month that is not known yet. */
  monthPlaceholder: string
  jobs: Record<'metamundi' | 'aled' | 'neoCode' | 'softwareCore', JobCopy>
  skillsPrompt: string
  skillsLink: string
}

export const experience: ExperienceDict = {
  eyebrow: 'Experience',
  title: 'From internship to front-end leadership.',
  downloadCv: 'Download full CV',
  present: 'Present',
  monthPlaceholder: '[MM.YYYY]',
  jobs: {
    metamundi: {
      company: 'MetaMundi',
      role: '[Role] · [Contract type]',
      highlights: [
        'Building CRMundi, a multi-tenant SaaS ERP/CRM for travel agencies, with one isolated MySQL schema per tenant behind a central FastAPI API, plan-gated features and fine-grained RBAC.',
        "Developed ChatMundi, a dedicated FastAPI service for WhatsApp customer service, integrating Chatwoot (inbox, history, agent assignment) with the Evolution API, designed to extend to Meta's official WhatsApp Cloud API and a per-agency AI service agent.",
        'Integrated external travel suppliers: Amadeus GDS for flights (evolving toward multi-provider NDC content from low-cost carriers such as GOL/Azul) and Best Buy Travel (SOAP/XML) for hotels.',
        'Delivered plan-gated satellite modules (customer self-service portal, mileage management, financial audit/reconciliation, Super-Admin for plans/tenants/subscriptions, broadcast WhatsApp messaging) on React, Angular 20/PrimeNG and AWS (ECS Fargate, Lambda, S3) with GitLab CI/CD.',
      ],
    },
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
