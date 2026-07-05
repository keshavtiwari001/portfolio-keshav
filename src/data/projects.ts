import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'bhaskar-startup-portal',
    title: 'Startup India — Bhaskar Portal',
    description:
      'Government-backed startup portal serving 10,000+ users. Engineered and maintained the frontend, integrated multiple REST APIs for real-time search, filtering, and dashboard analytics, and improved page-load performance through code splitting, lazy loading, and component optimization.',
    tech: ['Next.js', 'React.js', 'Redux Toolkit', 'RESTful APIs'],
    imageGradient: 'from-[#1f2937] to-[#111827]',
    githubUrl: 'https://github.com/keshavtiwari001',
    liveUrl: '#',
  },
  {
    id: 'gail-gas-portal',
    title: 'GAIL Gas Limited Portal',
    description:
      'Backend platform handling 100+ daily transactions with reliable uptime. Designed and optimized 40+ RESTful API endpoints, implemented JWT-based authentication with role-based access control, and built the core insurance module for policy creation, management, and claims processing.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'JWT'],
    imageGradient: 'from-[#0f172a] to-[#1e1b4b]',
    githubUrl: 'https://github.com/keshavtiwari001',
    liveUrl: '#',
  },
  {
    id: 'auth-user-management',
    title: 'Full-Stack Auth & User Management',
    description:
      'MERN application with a hardened authentication system built during an internship at Regex Softwares: JWT-based auth, bcrypt password hashing, session handling with token refresh, and protected routes — reduced average API response latency by nearly 150ms via query optimization, indexing, and caching.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    imageGradient: 'from-[#064e3b] to-[#022c22]',
    githubUrl: 'https://github.com/keshavtiwari001',
    liveUrl: '#',
  },
    {
    id: 'chat-app',
    title: 'Full-Stack Chat Application',
    description:
      'Real-time chat application with user authentication, message persistence, and group communication features. Built with a modern tech stack for seamless performance and scalability.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB','Socket.io', 'Bcrypt', 'JWT'],
    imageGradient: 'from-[#064e3b] to-[#022c22]',
    githubUrl: 'https://github.com/keshavtiwari001?tab=repositories',
    liveUrl: 'https://mern-chat-fe.vercel.app/',
  },
];
