import samPortrait from '../assets/founder-sam.jpg';
import vamshiPortrait from '../assets/founder-vamshi.jpg';

/**
 * Structured data for Mission 04 — Founders & Story.
 * Real founder photos and verified Instagram handles can be dropped directly here
 * without modifying component markup.
 */
export const FOUNDERS_DATA = [
  {
    id: 'bhukya-sam',
    number: '01',
    name: 'Bhukya Sam',
    initials: 'BS',
    role: 'Co-Founder — Technology & Digital Experiences',
    description:
      'Sam brings ideas to life through design and technology. He focuses on building thoughtful digital experiences, developing useful products and turning ambitious ideas into working solutions.',
    expertise: [
      'Web Development',
      'Web Design',
      'Application Development',
      'UI/UX Design',
      'Full-Stack Development',
      'Digital Product Development',
    ],
    cardBg: '#FAF4E6',
    accentColor: '#173E2D',
    badgeBg: '#D9DFC9',
    photoSrc: samPortrait,
    photoAlt: 'Bhukya Sam, Co-Founder of Onmimi Co Studio — Technology and Digital Experiences',
    instagramHandle: '@onmini.co',
    instagramUrl: 'https://www.instagram.com/onmini.co/',
    githubUrl: 'https://github.com/sam77-eng',
    githubLabel: 'Bhukya Sam on GitHub',
  },
  {
    id: 'jurru-vamshi',
    number: '02',
    name: 'Jurru Vamshi',
    initials: 'JV',
    role: 'Co-Founder — Creative & Growth',
    description:
      'Vamshi brings brands to life through visual creativity and strategic growth. He focuses on distinctive identities, compelling content and meaningful digital visibility.',
    expertise: [
      'Graphic Design',
      'Branding',
      'SEO',
      'Content Creation',
      'Photography',
      'Meta Ads',
      'Google Ads',
    ],
    cardBg: '#F7E9DD',
    accentColor: '#D98B5F',
    badgeBg: '#EED6C4',
    photoSrc: vamshiPortrait,
    photoAlt: 'Jurru Vamshi, Co-Founder of Onmimi Co Studio — Creative and Growth',
    instagramHandle: '@onmini.co',
    instagramUrl: 'https://www.instagram.com/onmini.co/',
  },
];

export const OUR_STORY_PARAGRAPHS = [
  'OnMimi.Co began with a shared ambition: to bring creativity and technology together.',
  'We believe digital work should go beyond individual services. Great experiences happen when thoughtful design, powerful technology, distinctive branding and meaningful growth strategies work together.',
  'We are building OnMimi.Co with a global mindset, an experimental spirit and a commitment to making ideas extraordinary.',
];

export const PHILOSOPHY_CARDS = [
  {
    number: '01',
    title: 'Think Beyond',
    description: 'Explore possibilities beyond ordinary solutions.',
    bg: '#FAF4E6',
    accent: '#D98B5F',
  },
  {
    number: '02',
    title: 'Design With Purpose',
    description: 'Every visual and interaction should have meaning.',
    bg: '#E9EEE1',
    accent: '#173E2D',
  },
  {
    number: '03',
    title: 'Build With Intention',
    description:
      'Combine creativity and technology to create useful digital experiences.',
    bg: '#F7EED7',
    accent: '#E9B95E',
  },
  {
    number: '04',
    title: 'Grow Together',
    description: 'Believe in collaboration, experimentation and evolution.',
    bg: '#F7E9DD',
    accent: '#D98B5F',
  },
];

export const APPROACH_STAGES = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the idea, business and goals.',
    accent: '#D98B5F',
  },
  {
    step: '02',
    title: 'Imagine',
    description: 'Explore creative directions and possibilities.',
    accent: '#E9B95E',
  },
  {
    step: '03',
    title: 'Create',
    description: 'Design, develop and bring the idea to life.',
    accent: '#173E2D',
  },
  {
    step: '04',
    title: 'Evolve',
    description: 'Improve, learn and help the project grow.',
    accent: '#D98B5F',
  },
];
