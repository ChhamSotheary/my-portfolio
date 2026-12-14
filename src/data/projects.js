const BASE_URL = import.meta.env.BASE_URL

export const projects = [
  {
    number: '01',
    title: 'Fashion Store Cambodia',
    description: 'A fashion storefront project deployed on Vercel.',
    image: `${BASE_URL}images/project-1.png`,
    codeUrl: 'https://github.com/ChhamSotheary/fashion-store',
    liveUrl: 'https://fashion-store-nine-zeta.vercel.app/',
  },
  {
    number: '02',
    title: 'Project coming soon',
    description: 'This card is a placeholder for a project I build and publish in the future.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: `${BASE_URL}images/project-2.png`,
  },
  {
    number: '03',
    title: 'Project coming soon',
    description: 'I’ll add another real project here as my frontend learning continues.',
    tech: ['React', 'API', 'Vite'],
    image: `${BASE_URL}images/project-3.png`,
  },
]
