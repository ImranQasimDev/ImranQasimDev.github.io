/*
 * All public portfolio content lives in this file.
 * Everything below comes from Muhammad Imran Qasim's CV.
 * Add links (github, linkedin), project screenshots or store links when ready.
 */

export const profile = {
  name: "Muhammad Imran Qasim",

  initials: "IQ",

  role: "Senior Unity Game Developer",

  eyebrow: "Gameplay • Multiplayer • AR / VR • WebGL",

  tagline:
    "Building stable gameplay systems and interactive experiences with Unity and C#.",

  description:
    "I lead Unity development across 2D, 3D, WebGL, multiplayer, AR and VR projects, designing player controllers, UI, game mechanics and backend integrations for authentication, data sync, rewards and monetisation.",

  about:
    "I am a Senior Unity Game Developer based in Lahore with experience since 2021 across four game studios. I architect gameplay systems, player controllers, UI and interactive environments, and I have shipped multiplayer games with Photon and PlayFab, location-based AR games with real-time maps and GPS, and AR/VR educational applications. I also handle the production side: backend integration, monetisation with AdMob, Unity Ads and ironSource, code reviews, performance optimisation and client-driven feature updates. I love exploring, learning new skills, and discovering emerging technologies.",

  github: "https://github.com/ImranQasimDev",

  linkedin: "https://www.linkedin.com/in/muhammad-imran-qasim-a4b7921b6/",

  // Profile photo in public/profile.jpg
  avatar: { url: `${import.meta.env.BASE_URL}profile.jpg` },

  email: "imranqasim134@gmail.com",

  phone: "+92 307 5171638",

  location: "Lahore, Pakistan • Open to remote",

  // Put a real CV at public/resume.pdf and set this to "/resume.pdf" to show the button.
  resumeUrl: "",

  availableForWork: true,
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const focusAreas = [
  {
    title: "Gameplay Systems",
    description:
      "Player controllers, game mechanics, UI systems, physics interactions and interactive environments built from scratch in Unity and C#.",
    icon: "gamepad",
  },
  {
    title: "Multiplayer & Backend",
    description:
      "Photon and PlayFab multiplayer with player sync and session management, plus backend APIs for authentication, profiles, data sync and rewards.",
    icon: "server",
  },
  {
    title: "AR, VR & WebGL",
    description:
      "Location-based AR with real-time maps and GPS, AR/VR educational apps, and WebGL projects delivered from architecture to production.",
    icon: "mobile",
  },
  {
    title: "Monetisation & Live Ops",
    description:
      "AdMob, Unity Ads, ironSource, Firebase and Unity services for ads, analytics, engagement tracking, leaderboards and reward workflows.",
    icon: "cloud",
  },
];

export const skillGroups = [
  {
    category: "Core Development",
    description: "Main tools for gameplay programming and production.",
    skills: [
      { name: "Unity", icon: "unity" },
      { name: "C#", icon: "code" },
      { name: "Game Architecture", icon: "layers" },
      { name: "Version Control", icon: "git" },
    ],
  },
  {
    category: "Platforms",
    description: "The kinds of projects I build and ship.",
    skills: [
      { name: "2D & 3D Games", icon: "package" },
      { name: "WebGL", icon: "cloud" },
      { name: "AR / VR", icon: "activity" },
      { name: "Mobile", icon: "android" },
    ],
  },
  {
    category: "Backend & Multiplayer",
    description: "Services for online play and persistent player data.",
    skills: [
      { name: "Photon", icon: "server" },
      { name: "PlayFab", icon: "database" },
      { name: "Firebase", icon: "firebase" },
      { name: "Backend APIs", icon: "cloud" },
    ],
  },
  {
    category: "Monetisation & Leadership",
    description: "Revenue, quality and the team around the code.",
    skills: [
      { name: "AdMob / Unity Ads / ironSource", icon: "analytics" },
      { name: "Performance Optimisation", icon: "cpu" },
      { name: "Code Review", icon: "code" },
      { name: "Technical Leadership", icon: "animation" },
    ],
  },
];

export { projects } from "./projects";

export const experience = [
  {
    period: "Apr 2022 — Dec 2026",
    role: "Senior Game Developer",
    company: "Brain Game Studio • Lahore",
    description:
      "Architected and implemented gameplay systems, player controllers, UI systems, game mechanics and interactive environments across 2D, 3D, WebGL, multiplayer, AR and VR applications.",
    highlights: [
      "Implemented multiplayer with Photon and PlayFab, including player sync and session management",
      "Integrated backend APIs for authentication, data sync, user profiles and reward management",
      "Built scoring, daily leaderboards, automated winner selection, reward allocation and withdrawals",
      "Developed location-based AR games for the A.O. Gold app with real-time maps and GPS",
      "Integrated Firebase, AdMob and Unity services for analytics, backend and monetisation",
      "Led AR/VR education apps, WebGL and client projects; managed code reviews and optimisation",
    ],
  },
  {
    period: "Jan 2022 — Jan 2023",
    role: "Unity Game Developer",
    company: "Twink Studio.Inc • Lahore",
    description:
      "Led development of multiple 3D game projects from scratch to production, starting part-time and moving into a full-time lead developer role.",
    highlights: [
      "Developed player controllers, gameplay mechanics and level designs",
      "Integrated AdMob, Unity Ads, Firebase and other third-party SDKs",
      "Managed development, testing, debugging and production workflows",
    ],
  },
  {
    period: "Oct 2021 — Apr 2022",
    role: "Unity Game Developer",
    company: "Ingenious Concepts • Lahore",
    description:
      "Developed 3D gameplay mechanics and core systems from scratch using Unity and C#.",
    highlights: [
      "Built player controllers, movement systems and physics interactions",
      "Debugged, tested and optimised gameplay for performance and stability",
      "Integrated AdMob, Unity Ads, ironSource and Firebase with analytics and engagement tracking",
    ],
  },
  {
    period: "Mar 2021 — Oct 2021",
    role: "2D Unity Game Developer",
    company: "Mindbotix Studio • Lahore",
    description:
      "Worked with artists and designers to integrate assets and implement game features.",
    highlights: [
      "Wrote storylines and dialogue for game characters",
      "Tested and debugged game code, fixing errors before release",
    ],
  },
  {
    period: "2021",
    role: "BS Information Technology",
    company: "Islamia University of Bahawalpur",
    description:
      "Bachelor of Science in Information Technology. Languages: Urdu (proficient, C2) and English (intermediate, B1).",
    highlights: [],
  },
];
