// Centralized portfolio data for Krrish Jain | NEXUS.
// Edit all personal content, skills, projects, and links here.

export const portfolioData = {
  brand: {
    initials: 'KJ',
    name: 'Krrish Jain',
    title: 'NEXUS',
    role: 'CSE Student | AI & ML',
  },

  hero: {
    eyebrow: 'NEXUS — ENTER MY DIGITAL WORLD',
    name: 'KRRISH JAIN',
    roleBadge: 'CSE STUDENT | AI & ML',
    tagline: 'Exploring intelligent systems and crafting immersive digital experiences.',
    intro:
      'Hi, I’m Krrish Jain — a Computer Science (AI & ML) undergrad at SRM IST KTR, building intelligent systems and data-driven applications that solve real-world problems.',
    primaryCta: 'Explore My World',
    secondaryCta: 'View Projects',
    contactCta: 'Contact Me',
  },

  about: {
    index: '02',
    title: 'Identity Archive',
    subtitle: 'Education, Academic Focus & Exploration',
    intro:
      'Hi, I’m Krrish Jain — a Computer Science (AI & ML) undergrad at SRM IST KTR, building intelligent systems and data-driven applications that solve real-world problems.',
    highlights: [
      { label: 'Degree', value: 'B.Tech CSE (AI & ML)' },
      { label: 'Institution', value: 'SRM IST, Kattankulathur (KTR)' },
      { label: 'Academic Status', value: 'Third Semester Completed' },
      { label: 'Current CGPA', value: '9.60' },
    ],
    timeline: [
      {
        id: 'edu-srm',
        tag: 'ACADEMICS',
        period: 'Ongoing',
        title: 'B.Tech CSE (AI & ML)',
        organization: 'SRM Institute of Science and Technology, Kattankulathur (KTR)',
        summary: 'Third semester completed with a current CGPA of 9.60.',
        details:
          'Focused on core computer science foundations, algorithms, data structures, and artificial intelligence & machine learning concepts.',
      },
      {
        id: 'hackathons',
        tag: 'COMPETITIONS',
        period: 'Continuous',
        title: 'Multiple Hackathons',
        organization: 'Collaborative Problem Solving',
        summary: 'Participating in multiple hackathons to prototype practical ideas under time constraints.',
        details:
          'Applying rapid prototyping, teamwork, and practical engineering to build functional solutions to real-world problem statements.',
      },
      {
        id: 'exploration',
        tag: 'SKILL EXPANSION',
        period: 'Current Focus',
        title: 'Web, AI Prompting & Video Editing',
        organization: 'Self-Directed Learning',
        summary: 'Continuously learning new technologies across web development, AI prompting, and video editing.',
        details:
          'Building interactive web experiences with React and Three.js, exploring effective AI prompting workflows, and developing visual storytelling through video editing.',
      },
    ],
  },

  skills: {
    index: '03',
    title: 'Tech Matrix',
    subtitle: 'Technologies and languages I work with and actively learn.',
    categories: [
      {
        id: 'programming',
        label: 'Category A',
        title: 'Programming',
        accent: '#22d3ee',
        description:
          'Core programming languages used for problem solving, desktop utilities, and foundational software engineering.',
        items: ['Python', 'C', 'C++', 'Java'],
      },
      {
        id: 'web',
        label: 'Category B',
        title: 'Web Development',
        accent: '#3b82f6',
        description:
          'Modern frontend technologies for building responsive, interactive, and structured web applications.',
        items: ['HTML', 'CSS', 'JavaScript', 'React'],
      },
      {
        id: 'interactive-3d',
        label: 'Category C',
        title: '3D & Interactive Development',
        accent: '#8b5cf6',
        description:
          'Real-time 3D graphics in the browser to create spatial environments and immersive visual experiences.',
        items: ['Three.js'],
      },
    ],
  },

  projects: {
    index: '04',
    title: 'Project Dimension',
    subtitle: 'Interactive 3D portal gallery of selected projects.',
    items: [
      {
        id: 'novabuild',
        portalLabel: 'PORTAL 01',
        title: 'NovaBuild — 3D Modern Web Experience',
        accent: '#22d3ee',
        summary:
          'A modern web development project featuring a futuristic visual experience and interactive 3D presentation.',
        description:
          'NovaBuild is a modern web development project built to deliver a futuristic visual experience, combining responsive web architecture with interactive 3D aesthetics.',
        stack: ['React', 'Three.js', 'JavaScript', 'CSS'],
        liveUrl: 'https://web-development-alpha-ten.vercel.app',
        repoUrl: null,
      },
      {
        id: 'inventory-system',
        portalLabel: 'PORTAL 02',
        title: 'Inventory Stock Management System',
        accent: '#8b5cf6',
        summary:
          'A desktop inventory management application built using Python and Tkinter.',
        description:
          'A structured desktop inventory management system developed in Python with a Tkinter graphical user interface for organizing and managing stock records.',
        stack: ['Python', 'Tkinter'],
        liveUrl: null,
        repoUrl: null,
      },
    ],
  },

  contact: {
    index: '05',
    title: 'Signal Beacon',
    subtitle: 'Establish a direct transmission or connect across platforms.',
    email: 'krrishjain850@gmail.com',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/krrishjn01',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/krrish-jain-a6abab3a1/',
      },
    ],
  },
};
