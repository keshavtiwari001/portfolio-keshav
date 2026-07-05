import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'purple',
    tags: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'Next.js',
      'Redux',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'cyan',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Microservices'],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'green',
    tags: ['MongoDB', 'Mongoose', 'MySQL', 'NoSQL Design'],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'main',
    tags: ['Git & GitHub', 'VS Code', 'Postman', 'Vercel', 'Docker'],
  },
];
