import { ContactMethod } from '../types';

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    label: 'mailto: email',
    href: 'mailto:keshavtiwari.dev@gmail.com',
    variant: 'cyan',
  },
  {
    id: 'github',
    label: 'sudo git clone',
    href: 'https://github.com/keshavtiwari001',
    variant: 'green',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'curl linkedin',
    href: 'https://www.linkedin.com/in/keshav-tiwari-5786b3224/',
    variant: 'cyan',
    external: true,
  },
];
