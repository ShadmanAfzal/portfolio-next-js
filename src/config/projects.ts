export type ProjectType = {
  title: string;
  image: string;
  description: string;
  link: string;
  tech: string[];
};

export const PROJECTS: ProjectType[] = [
  {
    title: 'DevArena',
    link: 'https://github.com/ShadmanAfzal/DevArena',
    description:
      'DevArena is a full-stack coding platform where users can solve programming problems, submit code in multiple languages, and receive instant feedback with test case results. It features user authentication, problem tracking, and an admin dashboard, all built with a modern TypeScript/React frontend and a Node.js/Express backend.',
    image: '/images/dev-arena.png',
    tech: [
      'Node.js',
      'React.js',
      'Tailwind CSS',
      'Docker',
      'Google-auth',
      'Zustand',
      'Monaco editor',
    ],
  },
  {
    title: 'Velocity Email Client',
    link: 'https://github.com/ShadmanAfzal/Velocity-Email-Client',
    description:
      'A minimalist and intuitive email management application designed for seamless user experience. Features include inbox organization, dark mode, and secure user authentication with Google OAuth2.0, built using Redux Toolkit, Webpack, and Tailwind CSS.',
    image: '/images/velocity.png',
    tech: [
      'Node.js',
      'React.js',
      'Tailwind CSS',
      'Docker',
      'Passport.js',
      'Webpack',
      'Redux',
      'Redis',
    ],
  },
  {
    title: 'Real-Time Notification System',
    link: 'https://github.com/ShadmanAfzal/notification-system-design',
    description:
      'A prototype event-driven notification service built with Node.js (Express.js) uses Kafka for scalable event handling, processing user likes and comments efficiently. Designed as a proof of concept for robust architecture.',
    image: '/images/notification_design.png',
    tech: ['Node.js', 'Docker', 'Typescript', 'Prisma', 'Zod', 'Kafka'],
  },
  {
    title: 'Library Book Management Application',
    description:
      'A modern library management system built with Node.js and React.js ensures seamless book tracking and optimized performance using Webpack. Secure Google OAuth 2.0 enables effortless user authentication.',
    image: '/images/library-fullstack-application.png',
    link: 'https://github.com/ShadmanAfzal/Full-Stack-Library-Application',
    tech: [
      'Node.js',
      'React.js',
      'Sequelize',
      'Passport.js',
      'Formik',
      'Bootstrap',
      'Webpack',
      'Docker',
    ],
  },
];
