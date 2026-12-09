export const profile = {
  name: 'Darshan H Naik',
  role: 'B.Tech Computer Science & Engineering Student',
  semester: '3rd Semester',
  github: 'https://github.com/DarshanHNaik',
  linkedin: 'https://www.linkedin.com/in/darshanhnaik',
};

export const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['C', 'C++', 'Java', 'SQL'],
  },
  {
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Supabase', 'Git', 'GitHub'],
  },
];

export const skillDetails: Record<string, { level: number; note: string }> = {
  C: { level: 80, note: 'Linked lists, pointers, file handling' },
  'C++': { level: 75, note: 'OOP and data structures' },
  Java: { level: 70, note: 'Core Java and OOP concepts' },
  SQL: { level: 72, note: 'Queries, joins, database design' },
  HTML: { level: 88, note: 'Semantic, accessible markup' },
  CSS: { level: 82, note: 'Flexbox, Grid, animations' },
  JavaScript: { level: 80, note: 'ES6+, DOM, async programming' },
  React: { level: 78, note: 'Hooks, components, state' },
  Vite: { level: 80, note: 'Fast modern tooling' },
  Supabase: { level: 74, note: 'Auth, database, realtime' },
  Git: { level: 76, note: 'Branching, merging, collaboration' },
  GitHub: { level: 76, note: 'Repos, PRs, project hosting' },
};

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string | null;
  icon: 'trophy' | 'ticket' | 'graduation' | 'code';
}

export const projects: Project[] = [
  {
    title: 'Sports Club Management Platform',
    description:
      'A platform for managing sports training schedules, events, members, and announcements — all in one place.',
    tags: ['React', 'Vite', 'Supabase'],
    link: null,
    icon: 'trophy',
  },
  {
    title: 'IPL Ticket Booking System',
    description:
      'A web application for viewing upcoming matches, booking tickets, and managing booking history.',
    tags: ['React', 'Supabase'],
    link: null,
    icon: 'ticket',
  },
  {
    title: 'CollegeFinder',
    description:
      'A college-related platform with registration, login, email OTP verification, and role-based access.',
    tags: ['React', 'JavaScript', 'Supabase'],
    link: null,
    icon: 'graduation',
  },
  {
    title: 'Line Editor',
    description:
      'A text editor developed in C using linked-list concepts for efficient line insertion and deletion.',
    tags: ['C', 'Linked Lists'],
    link: null,
    icon: 'code',
  },
];

export const journey = [
  {
    period: '2024 — Present',
    title: 'B.Tech in Computer Science & Engineering',
    subtitle: '3rd Semester',
    points: [
      'Building a strong foundation in data structures, algorithms, and object-oriented programming.',
      'Learning through hands-on projects instead of only theory.',
    ],
  },
  {
    period: 'Current Focus',
    title: 'Full-Stack Web Development',
    subtitle: 'React · Supabase · Modern Tooling',
    points: [
      'Shipping full-stack apps with React, Vite and Supabase covering auth, databases and deployment.',
      'Practicing clean, organized, reusable code across every project.',
    ],
  },
  {
    period: 'Next Steps',
    title: 'Growing Toward Industry-Ready',
    subtitle: 'Open Source · Internships · Bigger Projects',
    points: [
      'Exploring advanced patterns, testing, and performance optimization.',
      'Looking for internships and collaborations where I can contribute to real products.',
    ],
  },
];
