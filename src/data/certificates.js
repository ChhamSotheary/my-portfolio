const BASE_URL = import.meta.env.BASE_URL

export const certificates = [
  {
    title: 'Basics of Python',
    issuer: 'UniAthena & Cambridge International Qualifications',
    date: '15 September 2026',
    url: 'https://docs.uniathena.com/prod/user_262214733/certificate/262214733_323_1789481745_certificate.pdf',
    category: 'Programming',
    icon: 'bi-code-slash',
    image: `${BASE_URL}images/certificates/basics-of-python.png`,
  },
  {
    title: 'Build with v0',
    issuer: 'Vercel',
    date: '7 December 2026',
    url: 'https://vercel.com/academy/v0-foundations/certificate/9T04VpEzCbnN4I9BNm07ZBAD',
    category: 'Development',
    icon: 'bi-lightning-charge',
    image: `${BASE_URL}images/certificates/build-with-v0.png`,
  },
  {
    title: 'Special Premier English Laboratory (SPEL)',
    issuer: 'Paññasastra University of Cambodia',
    date: '9 September 2025',
    category: 'English',
    icon: 'bi-translate',
    image: `${BASE_URL}images/certificates/spel-certificate.jpg`,
  },
  {
    title: 'Intensive English Academic Program (IEAP)',
    issuer: 'Paññasastra University of Cambodia',
    date: '9 September 2025',
    category: 'English',
    icon: 'bi-book',
    image: `${BASE_URL}images/certificates/intensive-english-diploma.jpg`,
  },
]
