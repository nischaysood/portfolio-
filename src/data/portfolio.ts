export type AppId =
  | 'finder'
  | 'safari'
  | 'terminal'
  | 'notes'
  | 'photos'
  | 'gallery'
  | 'leetcode'
  | 'contact'
  | 'resume';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Web App' | 'AI / ML' | 'Open Source' | 'Design System';
  year: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  highlights: string[];
  accentColor: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
}

export interface ArticleItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  tags: string[];
  url: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  album: 'Setup' | 'Projects' | 'Events';
  caption: string;
  imageUrl?: string;
  gradient: string;
}

/**
 * Edit this single configuration object to personalize your entire macOS portfolio.
 */
export const PORTFOLIO_CONFIG = {
  profile: {
    firstName: 'Nischay',
    fullName: 'Nischay Sood',
    handle: 'nischaysood',
    role: 'SDE / AI',
    location: 'Panchkula, Chandigarh',
    availability: 'Open to work',
    email: 'nischay02sood@gmail.com',
    tagline:
      'Building full-stack web, mobile, and AI applications — from Google Play apps to LangChain & LangGraph agents.',
    bio: [
      "I'm a Computer Science student at Chitkara University, due to graduate in 2027, and I build full-stack web, mobile, and AI applications. I've published apps on Google Play, including CleanSwipe and Pairly, and I work across React Native, Next.js, FastAPI, Node.js, and Spring Boot.",
      "Lately I've been building AI systems: an ICU monitoring agent with Google ADK, a LangChain document assistant, and a multi-agent coding system on LangGraph. I also lead hackathons at Coding Ninjas Society, where I've organized six-plus events for 70+ students.",
      "I hold a CCNA and certifications in Python, SQL, and Red Hat Linux. I'm looking for software engineering roles and interesting projects to collaborate on.",
    ],
  },

  socials: {
    github: 'https://github.com/nischaysood',
    linkedin: 'https://linkedin.com/in/nischay-sood-57a34228b',
    instagram: 'https://instagram.com/nischay.sood',
    instagramHandle: 'nischay.sood',
    leetcode: 'https://leetcode.com/u/nischay02sood/',
    leetcodeUsername: 'nischay02sood',
    email: 'mailto:nischay02sood@gmail.com',
    formspreeId: '', // Optional: add your Formspree form ID (e.g. 'xabc1234') for silent background email delivery
  },

  skills: [
    {
      group: 'Frontend & Mobile',
      items: ['React', 'React Native', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      group: 'Backend & Data',
      items: ['Node.js', 'FastAPI', 'Spring Boot', 'MongoDB', 'MySQL', 'SQL', 'WebSockets'],
    },
    {
      group: 'AI & Tooling',
      items: ['LangChain', 'LangGraph', 'Google ADK', 'OpenAI API', 'Vector Databases', 'Python', 'Java', 'Git', 'Linux'],
    },
  ],

  certifications: [
    'Cisco Certified Network Associate (CCNA)',
    'Python Certification',
    'SQL Certification',
    'Red Hat Linux Certification',
  ],

  projects: [
    {
      id: 'music-generator',
      name: 'AI Music Generator',
      tagline: 'Generate custom music tracks with AI',
      description:
        'An AI-powered music generation web application that creates original audio tracks from prompts and musical parameters.',
      category: 'AI / ML',
      year: '2026',
      techStack: ['Next.js', 'AI Audio', 'TypeScript'],
      liveUrl: 'https://music-gen-fiinal-yuzh.vercel.app/',
      githubUrl: 'https://github.com/nischaysood',
      highlights: [
        'Prompt-driven AI music generation in the browser',
        'Live deployed web app on Vercel',
      ],
      accentColor: '#ec4899',
      featured: true,
    },
    {
      id: 'icu-copilot',
      name: 'ICU Copilot',
      tagline: 'AI agent for patient vitals monitoring',
      description:
        'An agent built with Google ADK that tracks patient vitals and pages the doctor when readings cross critical thresholds.',
      category: 'AI / ML',
      year: '2026',
      techStack: ['Google ADK', 'Python'],
      liveUrl: '',
      githubUrl: 'https://github.com/nischaysood',
      highlights: [
        'Continuous vitals tracking with threshold-based alerts',
        'Automatic doctor paging when a critical condition is detected',
        'Built at the Prompt Opinion hackathon',
      ],
      accentColor: '#ef4444',
    },
    {
      id: 'rag-doc-assistant',
      name: 'RAG Document Assistant',
      tagline: 'Question answering over your own documents',
      description:
        'A retrieval-augmented assistant that answers questions over uploaded documents using a vector database.',
      category: 'AI / ML',
      year: '2026',
      techStack: ['LangChain', 'Vector Database', 'Python'],
      liveUrl: '',
      githubUrl: 'https://github.com/nischaysood',
      highlights: [
        'Document ingestion and semantic search through a vector store',
        'Context-grounded answers built with LangChain',
        'Built at the Prompt Opinion hackathon',
      ],
      accentColor: '#8b5cf6',
    },
    {
      id: 'creatorconnect',
      name: 'CreatorConnect',
      tagline: 'Blockchain escrow for brand and creator collaborations',
      description:
        'A marketplace that connects brands with creators and holds payments in escrow, using x402 agent-to-agent payment settlement.',
      category: 'Web App',
      year: '2026',
      techStack: ['Next.js', 'Blockchain', 'x402'],
      liveUrl: 'https://creatorconnect-kappa.vercel.app',
      githubUrl: 'https://github.com/nischaysood',
      highlights: [
        'Escrow-based payments between brands and creators',
        'Agent-to-agent payment settlement via x402',
      ],
      accentColor: '#10b981',
    },
    {
      id: 'cleanswipe',
      name: 'CleanSwipe',
      tagline: 'Mobile app published on Google Play',
      description: 'A React Native mobile app, published on the Google Play Store.',
      category: 'Web App',
      year: '2025',
      techStack: ['React Native'],
      liveUrl: 'https://play.google.com/store/apps/details?id=com.nischaysood.cleanswipe',
      githubUrl: 'https://github.com/nischaysood',
      highlights: ['Live on Google Play', 'Built with React Native'],
      accentColor: '#3b82f6',
    },
    {
      id: 'chatty',
      name: 'Chatty',
      tagline: 'Real-time chat application',
      description: 'A real-time chat app built on Node.js, WebSockets, and MongoDB.',
      category: 'Web App',
      year: '2025',
      techStack: ['Node.js', 'WebSockets', 'MongoDB'],
      liveUrl: 'https://chat-app-cdya.onrender.com',
      githubUrl: 'https://github.com/nischaysood',
      highlights: ['Real-time messaging over WebSockets', 'MongoDB-backed message storage'],
      accentColor: '#f59e0b',
    },
  ] as Project[],

  experience: [
    {
      id: 'hackathons',
      role: 'Hackathon Participant & Builder',
      company: 'National & Campus Hackathons',
      period: '2024 — Present',
      location: 'India',
      summary: 'Took part in multiple hackathons and built multiple full-stack and AI projects under tight deadlines.',
      achievements: [
        'Built AI systems including ICU Copilot (Google ADK) and RAG Document Assistant (LangChain) at the Prompt Opinion hackathon.',
        'Shipped end-to-end web, mobile, and AI prototypes collaborating across fast-paced hackathon teams.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'B.Tech in Computer Science Engineering',
      school: 'Chitkara University, Punjab',
      period: '2023 — 2027',
      details: 'CGPA: 8.15',
    },
  ],

  articles: [] as ArticleItem[],

  photos: [
    {
      id: 'img-1240',
      title: 'Snapshot 1',
      album: 'Events',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_1240.jpg',
      gradient: 'from-sky-500 via-indigo-500 to-purple-600',
    },
    {
      id: 'img-0834',
      title: 'Snapshot 2',
      album: 'Setup',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_0834.jpg',
      gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    },
    {
      id: 'img-0833',
      title: 'Snapshot 3',
      album: 'Setup',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_0833.jpg',
      gradient: 'from-amber-500 via-orange-500 to-rose-500',
    },
    {
      id: 'img-0744',
      title: 'Snapshot 4',
      album: 'Events',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_0744.jpg',
      gradient: 'from-violet-500 via-fuchsia-500 to-pink-500',
    },
    {
      id: 'img-0576',
      title: 'Snapshot 5',
      album: 'Events',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_0576.jpg',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
    },
    {
      id: 'img-0252',
      title: 'Snapshot 6',
      album: 'Projects',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_0252.jpg',
      gradient: 'from-indigo-500 via-purple-500 to-rose-500',
    },
    {
      id: 'img-1618',
      title: 'Snapshot 7',
      album: 'Events',
      caption: 'Nischay Sood',
      imageUrl: '/photos/IMG_1618.jpg',
      gradient: 'from-rose-500 via-red-500 to-amber-500',
    },
  ] as GalleryPhoto[],
};
