import {
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  git,
  figma,
  threejs,
  LittleLemon,
  csharp,
  cplusplus,
  unity,
  unreal,
  AKlogoW,
  AK,
  stepnbloom,
  happytracker,
  eneme,
  uwe,
  coursera,
  portfolio,
  rootodyssey,
  oldschool,
  platformer,
  PRGlogo,
  portfolio2026,
  dronykLogo,
  dronykHero,
  prgHero,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "C#",
    icon: csharp,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "C++",
    icon: cplusplus,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Unity",
    icon: unity,
  },
  {
    name: "Unreal Engine",
    icon: unreal,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Games Technology",
    company_name: [
      "Bachelor of Science, Games Technology, 2:1 ",
      "University of the West of England",
    ],
    icon: uwe,
    iconBg: "#383E56",
    date: "2020 - 2023",
    points: [],
  },
  {
    title: "Meta Front-End Developer Certificate",
    company_name:
      "Focused on React, JavaScript, and front-end development best practices",
    icon: coursera,
    iconBg: "#E6DEDD",
    date: "2025",
    points: [],
  },
    {
    title: "Ali-Ketola Farm Freelance Web Design",
    company_name:
      "Ali-Ketola Farm",
    icon: AKlogoW,
    iconBg: "#E6DEDD",
    date: "2025",
    points: ["Redesigned a farm business website in Wix to make the content clearer, mobile-friendly, and easier to navigate.",],
  },
   {
    title: "UI/UX Team Lead",
    company_name:
      "Psyche's Royale Gaming ry",
    icon: PRGlogo,
    iconBg: "#E6DEDD",
    date: "2025 - Present",
    points: [
      "Lead a six person UI/UX team across three products: the ALT Zone mobile game, the ALT Zone website and the PRG organisation website.",
      "Building the PRG design system from scratch in Figma, and leading a rebuild of the inherited ALT Zone Figma files to proper practice.",
      "Joined in October 2025 as a UI developer building ALT Zone game UI in Unity and C#, and was promoted to team lead in June 2026.",
    ],
  },
  {
    title: "Dronyk Skills Coaching Freelance Web Design & Build",
    company_name:
      "Dronyk Skills Coaching",
    icon: dronykLogo,
    iconBg: "#0C0C0C",
    date: "2026",
    points: ["Designed and built a Next.js + TypeScript site from scratch for a basketball coach, integrating Setmore booking, Google Reviews, and a live Instagram feed."],
  },
];



const projects = [
  {
    name: "PRG: Psyche's Royale Gaming ry",
    description:
      "Building a design system from scratch for a nonprofit gaming community, then shipping the front page entirely from it.",
    tags: [
      {
        name: "figma",
        color: "blue-text-gradient",
      },
      {
        name: "designsystem",
        color: "green-text-gradient",
      },
      {
        name: "ux",
        color: "pink-text-gradient",
      },
    ],
    image: prgHero,
    source_code_link: null,
    page: "/psyches-royale-gaming",
    bgColor: "#8C52FD",
    status: "In progress",
  },
  {
    name: "Dronyk Skills Coaching",
    description:
      "Next.js + TypeScript freelance build for a basketball coach's first-ever website — inline Setmore booking, Google reviews, and a live Instagram gallery.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "figma",
        color: "pink-text-gradient",
      },
      {
        name: "ux",
        color: "pink-text-gradient",
      },
    ],
    image: dronykHero,
    source_code_link: null,
    live_demo: "https://dronykskillscoaching.co.uk",
    page: "/dronyk-skills-coaching",
    bgColor: "#F844C2",
  },
  {
    name: "Ali-Ketola",
    description:
      "Full UX redesign and Wix build for a countryside venue: clearer structure, warmer branding and a mobile first layout. Bounce rate down 17%, pages per session up 21%.",
    tags: [
      {
        name: "wix",
        color: "blue-text-gradient",
      },
      {
        name: "figma",
        color: "green-text-gradient",
      },
      {
        name: "ux",
        color: "pink-text-gradient",
      },
      {
        name: "webdesign",
        color: "pink-text-gradient",
      },
    ],
    image: AK,
    source_code_link: null,
    live_demo: "https://en.ali-ketolantila.fi/",
    page: "/ali-ketola",
    bgColor: "#F087FE",
  },
  {
    name: "Little Lemon",
    description:
      "Fictional Mediterranean restaurant brief turned into a desktop React app with a guided Reserve-a-Table flow.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: LittleLemon,
    source_code_link: "https://github.com/MAla-Ketola/Little-Lemon",
    live_demo: "https://little-lemon.marjutala-ketola.com",
    live_demo_label: "DEMO SITE",
    page: "/little-lemon",
    bgColor: "#25E995",
  },
  {
    name: "Happy Tracker",
    description:
      "A vertical slice of a user-friendly habit-building app designed to help users manage daily habits, and track progress.​",
    tags: [
      {
        name: "xcode",
        color: "blue-text-gradient",
      },
      {
        name: "swift",
        color: "green-text-gradient",
      },
    ],
    image: happytracker,
    source_code_link: null,
    page: "/happy-tracker",
    bgColor: "#01D6FB",
  },
  {
    name: "Portfolio 2026",
    description: "My portfolio website 2026, which you are currently viewing!",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "threejs",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: portfolio2026,
    source_code_link: "https://github.com/MAla-Ketola/2026PortfolioWebsite",
    bgColor: "#8C52FD",
  },
  {
    name: "Step & Bloom",
    description:
      "Step & Bloom is a vertical-slice step tracker where every step waters a virtual flower, motivating daily movement through light gamification.​",
    tags: [
      {
        name: "csharp",
        color: "blue-text-gradient",
      },
      {
        name: "unity",
        color: "green-text-gradient",
      },
    ],
    image: stepnbloom,
    source_code_link: null,
    page: "/step-and-bloom",
    bgColor: "#FED814",
  },
  {
    name: "Portfolio 2025",
    description: "My portfolio website 2025. Built with React, Tailwind, and Three.js.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "threejs",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: portfolio,
    source_code_link: "https://github.com/MAla-Ketola/PortfolioWebsite",
    live_demo: "https://portfolio2025.marjutala-ketola.com",
  },
  {
    name: "Eneme",
    description:
      "Two-player puzzle-platformer: sabotage your time-displaced twin in a past–present limbo. Inspired by It Takes Two and Fez.",
    tags: [
      {
        name: "c++",
        color: "blue-text-gradient",
      },
    ],
    image: eneme,
    source_code_link: null,
  },
  {
    name: "Root Odyssey",
    description:
      "I designed and implemented an advanced inventory system with an intuitive user interface. Working in a five-person team (Global Game Jam 2023) strengthened my integration and collaboration skills.",
    tags: [
      {
        name: "unity",
        color: "blue-text-gradient",
      },
      {
        name: "csharp",
        color: "blue-text-gradient",
      },
    ],
    image: rootodyssey,
    source_code_link: null,
  },
  {
    name: "Fantasy RPG Platformer",
    description:
      "Designed a challenging level with complex puzzles and dynamic player abilities, showcasing expertise in level design, gameplay mechanics, and problem-solving.",
    tags: [
      {
        name: "unrealengine",
        color: "blue-text-gradient",
      },
    ],
    image: platformer,
    source_code_link: null,
  },
  {
    name: "Old School FPS",
    description:
      "A vertical slice of an old-school first-person shooter game inspired by classic titles such as Wolfenstein 3D and Doom.",
    tags: [
      {
        name: "c++",
        color: "blue-text-gradient",
      },
      {
        name: "unrealengine",
        color: "blue-text-gradient",
      },
    ],
    image: oldschool,
    source_code_link: null,
  },
];

export { technologies, experiences, projects };
