export const PROFILE = {
  name: 'Shaharyar Ahmad',
  title: 'Full-Stack and AI Engineer',
  email: 'shaharyarahmad.tech@gmail.com',
  phone: '+92 324 4773876',
  phoneHref: 'tel:+923244773876',
  linkedin: 'linkedin.com/in/shaharyar-ahmad-0a0a80454',
  linkedinHref: 'https://www.linkedin.com/in/shaharyar-ahmad-0a0a80454',
  github: 'github.com/sheri1189',
  githubHref: 'https://github.com/sheri1189',
  summary:
    'Software engineer with 4+ years of experience across Laravel, Next.js and Python. I focus on practical AI engineering: agents, automations and LLM features inside real products, built on solid full-stack foundations. I take work from requirements through to deployment.',
};

export const EXPERIENCE = [
  {
    role: 'Full-Stack and AI Engineer',
    company: 'Centum Logics',
    period: '2023 to Present',
    tech: ['Next.js', 'TypeScript', 'SQL', 'Python', 'n8n', 'LLM APIs'],
    points: [
      'Build AI products and automations: voice receptionists, RAG chatbots, n8n workflows and LLM features inside real software.',
      'Develop full-stack applications in Next.js and TypeScript on SQL databases, with Python services for the AI work.',
      'Own features from requirements to deployment, including the products listed under selected projects.',
    ],
  },
  {
    role: 'Full-Stack Laravel Developer',
    company: 'Techvisto',
    period: '2022 to 2023',
    tech: ['Laravel', 'PHP', 'MySQL', 'Git', 'GitHub'],
    points: [
      'Built and maintained web applications in Laravel and PHP, front to back.',
      'Handled deployment and server setup for client projects.',
      'Worked with Git and GitHub daily: branches, pull requests and releases.',
    ],
  },
];

export const EDUCATION = [
  { degree: 'BS Computer Science (BSCS)', period: '2020 to 2024' },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'AI and automation', items: ['OpenAI', 'Claude', 'Gemini', 'n8n', 'LangChain', 'RAG', 'Voice AI'] },
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind', 'React Native'] },
  { group: 'Backend', items: ['Python', 'FastAPI', 'Flask', 'Laravel', 'PHP', 'Node.js', 'REST APIs'] },
  { group: 'Data and hosting', items: ['Supabase', 'PostgreSQL', 'MySQL', 'VPS', 'Nginx', 'PM2', 'Git'] },
  { group: 'Integrations', items: ['WhatsApp Cloud API', 'Stripe', 'Shopify', 'Webhooks', 'Telegram bots'] },
];

export const RESUME_PDF = '/Shaharyar-Ahmad-Resume.pdf';

export const HIGHLIGHTS = [
  { value: '4+', label: 'Years building software' },
  { value: '6', label: 'Products and case studies' },
  { value: '13', label: 'Automations built' },
  { value: '84', label: 'Tools in PDFNova' },
];

export const STRENGTHS = [
  'Clear scope: requirements become tasks with owners and dates',
  'End-to-end delivery: build, deploy and keep it running',
  'Human in the loop: approval gates on sensitive actions',
  'Collaborative: regular demos and honest updates',
];
