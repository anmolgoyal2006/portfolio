export type RoomId = 'studentai' | 'cricket' | 'trace'

export interface SocialProfile {
  label: string
  href: string
  handle: string
}

export const PROFILE = {
  name: 'Anmol Goyal',
  firstName: 'ANMOL',
  lastName: 'GOYAL',
  headline: 'BUILDING BEYOND THE ORDINARY.',
  subheadline: 'Engineering intelligent systems and immersive digital experiences.',
  roles: ['Full-Stack Developer', 'AI / ML Engineer', 'Computer Vision Developer', 'Software Engineer'],
  location: 'Chandigarh, India',
  college: 'Punjab Engineering College (PEC), Chandigarh',
  degree: 'B.Tech in Computer Science and Engineering',
  duration: '2024 – 2028',
  cgpa: '8.84',
  leetcodeCount: '750+',
  email: 'anmolgoyal1974@gmail.com',
  phone: '+91-7087567347',
  resumePath: '/Anmol_Goyal_Resume.pdf',
  bio: "I'm Anmol, a Computer Science engineering student at PEC Chandigarh. I enjoy building complex software systems, exploring AI and computer vision, and solving challenging engineering problems.",
  socials: {
    github: {
      label: 'GitHub',
      href: 'https://github.com/anmolgoyal2006',
      handle: '@anmolgoyal2006',
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/anmol-goyal-015354383/',
      handle: 'Anmol Goyal',
    },
    leetcode: {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Anmol19042006/',
      handle: 'Anmol19042006',
    },
  } satisfies Record<string, SocialProfile>,
  achievements: [
    { value: '750+', label: 'LeetCode Problems Solved', detail: 'DP, graphs, trees & heaps using 15+ paradigms in C++' },
    { value: '98.81', label: 'JEE Mains Percentile', detail: 'Top national engineering entrance performance' },
    { value: '8.84', label: 'CGPA at PEC Chandigarh', detail: 'B.Tech Computer Science & Engineering (2024–2028)' },
    { value: '95.2%', label: 'Class X Score', detail: 'Consistent academic foundation' },
  ],
  positions: [
    {
      role: 'Secretary',
      org: 'Computer Science Society, IEEE Student Branch, PEC',
    },
    {
      role: 'IB Member',
      org: 'PEC ACM Student Chapter',
    },
  ],
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface ProjectRoom {
  id: RoomId
  number: string
  name: string
  shortTag: string
  doorSubtitle: string
  period: string
  headline: string
  description: string
  accent: string
  accentLight: string
  roomBg: string
  roomBgDeep: string
  doorColor: string
  githubUrl: string
  liveUrl?: string
  image: string
  imageAlt: string
  tech: string[]
  metrics: ProjectMetric[]
  highlights: string[]
}

export const PROJECT_ROOMS: ProjectRoom[] = [
  {
    id: 'studentai',
    number: '01',
    name: 'StudentAI',
    shortTag: 'Intelligent Academic Ecosystem',
    doorSubtitle: 'RAG · OCR · 120+ REST APIs',
    period: '2024 – 2026',
    headline: 'An intelligent command center for student workflows.',
    description:
      'A full-stack academic productivity platform uniting multi-semester SGPA/CGPA analytics, attendance alerts, OCR notes processing, RAG-based semantic search, voice assistance, and automated background collectors.',
    accent: '#6366F1',
    accentLight: '#A5B4FC',
    roomBg: '#3730A3',
    roomBgDeep: '#1E1B4B',
    doorColor: '#5B4BFF',
    githubUrl: 'https://github.com/anmolgoyal2006/Student-Dashboard',
    liveUrl: 'https://student-dashboard-ashy-rho.vercel.app',
    image: '/projects/studentai.png',
    imageAlt: 'StudentAI academic dashboard showing CGPA gauge, attendance chart, and Dashboard AI assistant',
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'Chart.js',
      'Gemini API',
      'Firebase Cloud Messaging',
      'JWT & OAuth',
      'Google Classroom API',
      'node-cron',
    ],
    metrics: [
      { value: '120+', label: 'REST Endpoints' },
      { value: '46.5%', label: 'Lower Dashboard Latency' },
      { value: '51%', label: 'Lower AI Notes Latency' },
      { value: '2.02×', label: 'AI Notes Throughput' },
    ],
    highlights: [
      'Modular REST API with 120+ endpoints across 20 route files, JWT + OAuth (Passport.js), and teacher/student RBAC.',
      'Raised throughput 1.87× (dashboard) and 2.02× (AI Notes) via compound indexes, in-memory HashMap lookups, pooling, and concurrent reads.',
      'FCM push engine with 4-tier urgency escalation and 24-hour deduplication plus 10 node-cron jobs across 5 services.',
      'RAG semantic search over notes with chunked embeddings, top-4 cosine retrieval, and prompt-injection sandboxing.',
      'Resilient LeetCode GraphQL sync behind a 4-failure circuit breaker.',
      'Multi-semester SGPA/CGPA forecasting, OCR notes digitization, and Google Classroom sync.',
    ],
  },
  {
    id: 'cricket',
    number: '02',
    name: 'Cricket Clash',
    shortTag: 'Multiplayer Cricket Gaming Arena',
    doorSubtitle: 'Socket.io · Transactions · ELO',
    period: '2025 – 2026',
    headline: 'Real-time multiplayer cricket built for concurrency safety.',
    description:
      'A full-stack multiplayer cricket arena combining server-authoritative ball-by-ball live scoring, real-time Socket.io PvP card battles, ELO matchmaking, spectator feeds, and replica-set transactional safety.',
    accent: '#10B981',
    accentLight: '#6EE7B7',
    roomBg: '#047857',
    roomBgDeep: '#022C22',
    doorColor: '#10B981',
    githubUrl: 'https://github.com/anmolgoyal2006/Cricket-Attacks',
    liveUrl: 'https://cricket-attacks.vercel.app',
    image: '/projects/cricket.png',
    imageAlt: 'Cricket Clash collectible player cards showing rarity tiers, roles, and player ratings',
    tech: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'Socket.io v4',
    ],
    metrics: [
      { value: '87', label: 'Collectible Player Cards' },
      { value: '2', label: 'Socket.io Namespaces' },
      { value: 'K=32', label: 'Dynamic ELO Engine' },
      { value: '30s', label: 'Reconnect Grace Period' },
    ],
    highlights: [
      'Ball-by-ball scoring engine powered by MongoDB replica-set transactions (session.withTransaction) and atomic pipeline updates ($add, $cond).',
      'Transactional undo safely reverts a delivery across Ball, Innings, and PlayerMatchStats together.',
      'ELO matchmaking (K=32, dynamic ±100 to ±500 range) on a 2-second server-side loop across a 6-tier Bronze-to-Master ladder.',
      'Collectible card battler with 87 players across 4 rarity tiers, weighted AI opponent, and a 3-tier pack economy.',
      'Two dedicated Socket.io namespaces separating PvP battle rooms from live-scoring spectator feeds with 30s reconnect recovery.',
    ],
  },
  {
    id: 'trace',
    number: '03',
    name: 'TRACE',
    shortTag: 'AI Investigation & Computer Vision',
    doorSubtitle: 'Re-ID · Beam Search · Explainable AI',
    period: '2026',
    headline: 'Multi-camera person re-identification and route reconstruction.',
    description:
      'A computer vision research platform that searches multi-camera footage from a reference photo, fuses body/face/part visual signals, reconstructs feasible routes across a camera graph, and explains every match score.',
    accent: '#06B6D4',
    accentLight: '#67E8F9',
    roomBg: '#0E7490',
    roomBgDeep: '#04121D',
    doorColor: '#0EA5E9',
    githubUrl: 'https://github.com/anmolgoyal2006/trace',
    image: '/projects/trace.png',
    imageAlt: 'TRACE command dashboard showing sighting activity volume and camera sightings distribution',
    tech: [
      'Python',
      'FastAPI',
      'PyTorch',
      'OpenCV',
      'YOLOv8n',
      'BoT-SORT',
      'OSNet',
      'SOLIDER-ReID',
      'SCRFD',
      'ArcFace',
      'KPR',
      'SQLite',
      'WebSockets',
      'Google Maps API',
    ],
    metrics: [
      { value: '0.60', label: 'Appearance Weight' },
      { value: '0.25', label: 'Spatial Weight' },
      { value: '0.15', label: 'Temporal Weight' },
      { value: '20', label: 'Route Logic Tests' },
    ],
    highlights: [
      'Multi-camera Re-ID pipeline pairing YOLOv8n detection and BoT-SORT tracking with weighted OSNet, ArcFace, and KPR fusion plus face veto.',
      'Built on FastAPI with "Why this score?" evidence explanations and OSNet evaluation on Market-1501.',
      'Topology-aware beam-search route reconstructor enforcing camera-graph, temporal, and GPS-distance constraints.',
      'Detects ambiguous sightings and produces per-step route explanations backed by 20 automated route tests.',
      'Streams pipeline progress over WebSockets with Google Maps route visualization.',
    ],
  },
]

export type SkillClusterId = 'languages' | 'frontend' | 'backend' | 'databases' | 'aiml' | 'tools'

export interface SkillNode {
  id: string
  name: string
  cluster: SkillClusterId
  description: string
  projects: string[]
  related: string[]
  position: [number, number, number]
}

export const SKILL_CLUSTERS: Record<SkillClusterId, { label: string; color: string; center: [number, number, number] }> = {
  languages: { label: 'Programming', color: '#F59E0B', center: [-6.4, 2.5, 0] },
  frontend: { label: 'Frontend', color: '#3B82F6', center: [0, 2.6, -0.6] },
  backend: { label: 'Backend & Real-Time', color: '#8B5CF6', center: [6.4, 2.4, 0] },
  databases: { label: 'Databases', color: '#10B981', center: [-6.2, -2.5, 0.4] },
  aiml: { label: 'AI / ML & Vision', color: '#06B6D4', center: [0, -2.6, 0.3] },
  tools: { label: 'Tools & DevOps', color: '#F97316', center: [6.4, -2.5, -0.3] },
}

export const SKILL_NODES: SkillNode[] = [
  // Languages
  { id: 'cpp', name: 'C++', cluster: 'languages', description: 'Primary language for algorithmic problem solving across 750+ LeetCode challenges.', projects: ['LeetCode / DSA'], related: ['python', 'cv'], position: [-7.5, 2.75, 0.2] },
  { id: 'python', name: 'Python', cluster: 'languages', description: 'Used for TRACE computer vision, PyTorch pipelines, and FastAPI services.', projects: ['TRACE'], related: ['fastapi', 'reid', 'cv', 'cpp'], position: [-5.3, 2.75, -0.2] },
  { id: 'js', name: 'JavaScript', cluster: 'languages', description: 'Core language powering StudentAI frontend/backend services and cron jobs.', projects: ['StudentAI', 'Cricket Clash'], related: ['ts', 'react', 'node', 'express'], position: [-7.5, 1.35, -0.3] },
  { id: 'ts', name: 'TypeScript', cluster: 'languages', description: 'Strict typing for real-time multiplayer state and Socket.io contracts.', projects: ['Cricket Clash', 'Portfolio'], related: ['js', 'nextjs', 'react', 'socketio'], position: [-5.1, 1.35, 0.4] },

  // Frontend
  { id: 'react', name: 'React', cluster: 'frontend', description: 'Component architecture, interactive visualizations, and Three.js / R3F apps.', projects: ['StudentAI', 'Portfolio'], related: ['nextjs', 'tailwind', 'js', 'ts'], position: [-1.5, 2.7, -0.5] },
  { id: 'nextjs', name: 'Next.js', cluster: 'frontend', description: 'Powers Cricket Clash frontend with App Router and Framer Motion interactions.', projects: ['Cricket Clash'], related: ['react', 'ts', 'tailwind'], position: [0.3, 2.7, -1.0] },
  { id: 'tailwind', name: 'Tailwind CSS', cluster: 'frontend', description: 'Design-token driven styling for responsive dark/light interfaces.', projects: ['Cricket Clash', 'StudentAI', 'Portfolio'], related: ['react', 'nextjs'], position: [-0.4, 1.35, -0.5] },

  // Backend
  { id: 'node', name: 'Node.js', cluster: 'backend', description: 'Asynchronous runtime running modular REST services and scheduled jobs.', projects: ['StudentAI', 'Cricket Clash'], related: ['express', 'rest', 'socketio', 'mongodb'], position: [4.8, 2.75, 0.3] },
  { id: 'express', name: 'Express', cluster: 'backend', description: 'Layered route -> middleware -> controller -> service APIs with RBAC.', projects: ['StudentAI', 'Cricket Clash'], related: ['node', 'rest', 'mongodb'], position: [6.8, 2.75, -0.2] },
  { id: 'fastapi', name: 'FastAPI', cluster: 'backend', description: 'Async Python API orchestrating TRACE video analysis and WebSocket streams.', projects: ['TRACE'], related: ['python', 'reid', 'rest'], position: [8.4, 1.8, 0.3] },
  { id: 'rest', name: 'REST APIs', cluster: 'backend', description: '120+ modular endpoints in StudentAI with validation and circuit breakers.', projects: ['StudentAI', 'Cricket Clash', 'TRACE'], related: ['express', 'fastapi', 'node'], position: [4.9, 1.25, 0.5] },
  { id: 'socketio', name: 'Socket.io', cluster: 'backend', description: 'Dual-namespace PvP rooms and live spectator feeds with 30s reconnect recovery.', projects: ['Cricket Clash'], related: ['node', 'ts', 'mongodb'], position: [6.9, 1.15, -0.2] },

  // Databases
  { id: 'mongodb', name: 'MongoDB', cluster: 'databases', description: 'Replica-set transactions, atomic pipeline updates, and compound indexing.', projects: ['StudentAI', 'Cricket Clash'], related: ['mongoose', 'node', 'express', 'socketio'], position: [-7.2, -2.0, 0.4] },
  { id: 'mongoose', name: 'Mongoose', cluster: 'databases', description: 'Schema design, query optimization, and transactional session orchestration.', projects: ['StudentAI', 'Cricket Clash'], related: ['mongodb', 'node'], position: [-5.1, -3.1, 0.6] },

  // AI / ML
  { id: 'rag', name: 'RAG', cluster: 'aiml', description: 'Chunked semantic search with top-4 cosine retrieval and prompt-injection sandboxing.', projects: ['StudentAI'], related: ['embeddings', 'llm', 'mongodb'], position: [-2.0, -1.9, 0.4] },
  { id: 'embeddings', name: 'Embeddings', cluster: 'aiml', description: 'Vector representations for notes retrieval and OSNet/ArcFace identity matching.', projects: ['StudentAI', 'TRACE'], related: ['rag', 'reid', 'cv'], position: [0.0, -1.85, -0.1] },
  { id: 'cv', name: 'Computer Vision', cluster: 'aiml', description: 'Object detection (YOLOv8n), tracking (BoT-SORT), and OpenCV frame pipelines.', projects: ['TRACE'], related: ['reid', 'python', 'fastapi'], position: [2.2, -2.1, 0.5] },
  { id: 'reid', name: 'Person Re-ID', cluster: 'aiml', description: 'Weighted OSNet, ArcFace, and KPR fusion with face veto and Market-1501 eval.', projects: ['TRACE'], related: ['cv', 'embeddings', 'python'], position: [1.1, -3.35, 0.5] },
  { id: 'llm', name: 'LLM Integration', cluster: 'aiml', description: 'Grounded Gemini API coaching, structured action routing, and OCR correction.', projects: ['StudentAI'], related: ['rag', 'embeddings'], position: [-1.4, -3.35, -0.1] },

  // Tools
  { id: 'git', name: 'Git', cluster: 'tools', description: 'Clean branching, atomic history, and collaborative source control.', projects: ['StudentAI', 'Cricket Clash', 'TRACE'], related: ['github'], position: [4.8, -1.95, -0.3] },
  { id: 'github', name: 'GitHub', cluster: 'tools', description: 'Repositories, pull requests, and GitHub Actions CI workflows.', projects: ['StudentAI', 'Cricket Clash', 'TRACE'], related: ['git', 'docker'], position: [6.7, -1.95, -0.6] },
  { id: 'docker', name: 'Docker', cluster: 'tools', description: 'Containerized development and repeatable service environments.', projects: ['Backend & Vision Workflows'], related: ['github', 'fastapi', 'node'], position: [8.4, -2.55, -0.1] },
  { id: 'postman', name: 'Postman', cluster: 'tools', description: 'API testing and contract checks across 120+ REST endpoints.', projects: ['StudentAI', 'Cricket Clash'], related: ['rest'], position: [4.8, -3.35, -0.1] },
  { id: 'vercel', name: 'Vercel', cluster: 'tools', description: 'Fast production frontend deployments for React and Next.js apps.', projects: ['StudentAI', 'Cricket Clash', 'Portfolio'], related: ['react', 'nextjs', 'render'], position: [6.5, -3.45, -0.4] },
  { id: 'render', name: 'Render', cluster: 'tools', description: 'Production hosting for Node.js/Express APIs and real-time services.', projects: ['StudentAI', 'Cricket Clash'], related: ['node', 'express', 'vercel'], position: [8.2, -3.55, 0.0] },
]

export interface JourneyMilestone {
  id: string
  period: string
  badge: string
  title: string
  subtitle: string
  detail: string
  accent: string
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'pec',
    period: '2024 – 2028',
    badge: 'Education',
    title: 'Punjab Engineering College, Chandigarh',
    subtitle: 'B.Tech in Computer Science & Engineering · CGPA 8.84',
    detail: 'Core foundations in Data Structures, Algorithms, OOP, Operating Systems, DBMS, and Computer Networks. Entered with 98.81 percentile in JEE Mains (95.2% in Class X).',
    accent: '#3B82F6',
  },
  {
    id: 'studentai',
    period: '2024 – 2026',
    badge: 'Flagship Build',
    title: 'StudentAI — Academic Intelligence Platform',
    subtitle: '120+ Endpoints · RAG · OCR · Cron Automation',
    detail: 'Built a full-stack student ecosystem cutting dashboard latency by 46.5% and AI Notes latency by 51% through indexing, pooling, HashMap lookups, and concurrent reads.',
    accent: '#6366F1',
  },
  {
    id: 'leadership',
    period: 'Campus Leadership',
    badge: 'Positions of Responsibility',
    title: 'IEEE CSS Secretary & ACM IB Member',
    subtitle: 'PEC Student Chapters',
    detail: 'Serving as Secretary of the Computer Science Society (IEEE Student Branch, PEC) and IB Member of the PEC ACM Student Chapter.',
    accent: '#F59E0B',
  },
  {
    id: 'cricket',
    period: '2025 – 2026',
    badge: 'Real-Time Build',
    title: 'Cricket Clash — Multiplayer Arena',
    subtitle: 'Socket.io v4 · MongoDB Transactions · ELO',
    detail: 'Engineered concurrency-safe ball-by-ball scoring with replica-set transactions, dynamic K=32 ELO matchmaking, 87 collectible cards, and dual Socket.io namespaces.',
    accent: '#10B981',
  },
  {
    id: 'trace',
    period: '2026',
    badge: 'Computer Vision',
    title: 'TRACE — Multi-Camera Re-ID & Routing',
    subtitle: 'YOLOv8n · BoT-SORT · OSNet · ArcFace · KPR',
    detail: 'Created an explainable multi-camera person search and beam-search route reconstruction engine evaluated on Market-1501 and backed by 20 route tests.',
    accent: '#06B6D4',
  },
  {
    id: 'dsa',
    period: 'Ongoing',
    badge: 'Milestone',
    title: '750+ LeetCode Problems Solved',
    subtitle: '15+ Algorithmic Paradigms in C++',
    detail: 'Consistent practice across dynamic programming, graphs, trees, heaps, sliding window, union-find, monotonic stack, and binary search.',
    accent: '#F97316',
  },
]
