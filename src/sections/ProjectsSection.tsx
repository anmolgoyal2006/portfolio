import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import OutlineButton from '../components/OutlineButton'
import ProjectStage from '../components/ProjectStage'

gsap.registerPlugin(ScrollTrigger)

/* ─────────────────────────────────────────────────────────────────
   Data (preserving real project details, metrics, and links)
───────────────────────────────────────────────────────────────── */
interface EngineeringDetail {
  heading: string
  body: string
}

interface Project {
  number: string
  category: string
  name: string
  tagline: string
  description: string
  tech: string[]
  highlights: string[]
  engineeringDetails: EngineeringDetail[]
  githubUrl?: string
  liveUrl?: string
  domainLabel: string
  image: string
  imageAlt: string
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Flagship Project',
    name: 'StudentAI',
    tagline: 'Academic management and career guidance in one platform.',
    description:
      'An all-in-one platform for students that combines academic tracking, LeetCode progress sync, hackathon discovery, AI-powered Q&A over notes, and automated notifications via background jobs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Google OAuth', 'Gemini', 'Firebase', 'Tesseract.js', 'Google Classroom API'],
    highlights: [
      '27 specialized backend services across six product domains',
      'Academic intelligence: attendance, marks, CGPA forecasts, and risk alerts',
      'OCR pipelines digitize marksheets and attendance registers',
      'Gemini features grounded in student data for coaching, notes, and commands',
      'LeetCode coaching, mock interviews, and placement preparation',
      'Scheduled Unstop and Devfolio collectors surface upcoming opportunities',
    ],
    engineeringDetails: [
      {
        heading: 'Architecture',
        body: 'React -> Express API -> Middleware -> Controller -> Service -> MongoDB. Each layer has a single responsibility; controllers never touch the database directly.',
      },
      {
        heading: 'Academic Intelligence',
        body: 'Attendance, marks, and semester results feed forward-looking shortage alerts, CGPA trajectories, and exam readiness scores rather than stopping at static summaries.',
      },
      {
        heading: 'OCR Pipelines',
        body: 'Tesseract.js extracts text from marksheets and attendance registers. Gemini can correct and structure marksheet OCR output; attendance rows are parsed into validated records.',
      },
      {
        heading: 'Grounded AI',
        body: 'Gemini powers study assistance, notes search, interview feedback, and natural-language dashboard actions using stored student context. Deterministic predictions and writes remain in application logic.',
      },
      {
        heading: 'Service Architecture',
        body: 'Six feature domains (academics, learning, OCR, placements, interviews, and opportunities) are implemented through a Node/Express API with specialized services.',
      },
    ],
    githubUrl: 'https://github.com/anmolgoyal2006/Student-Dashboard',
    liveUrl: 'https://student-dashboard-ashy-rho.vercel.app',
    domainLabel: 'student-dashboard-ashy-rho.vercel.app',
    image: '/projects/studentai.png',
    imageAlt: 'StudentAI dashboard with CGPA gauge, attendance per subject chart, and Dashboard AI assistant',
  },
  {
    number: '02',
    category: 'Computer Vision · Multi-Camera Re-ID',
    name: 'TRACE',
    tagline: 'Multi-camera person re-identification and route reconstruction.',
    description:
      'An AI surveillance research system that searches multi-camera CCTV footage from a reference photo, identifies sightings, and reconstructs a person’s route with timestamps.',
    tech: ['Python', 'FastAPI', 'PyTorch', 'YOLOv8', 'BoT-SORT', 'OSNet', 'ArcFace', 'KPR', 'ONNX Runtime', 'SQLite', 'WebSocket'],
    highlights: [
      'Detection and tracking with YOLOv8n and BoT-SORT',
      'Fuses body, face, and part-based visual signals for re-identification',
      'Reconstructs camera-to-camera routes with spatial and temporal scoring',
      'Explains match scores with per-signal and body-part evidence',
      'Streams pipeline progress and results over WebSockets',
    ],
    engineeringDetails: [
      {
        heading: 'Detection & Tracking',
        body: 'YOLOv8n detects people in each video and BoT-SORT maintains track IDs across frames. Quality-filtered crops become the input gallery for the embedding pipeline.',
      },
      {
        heading: 'Triple-Signal Re-ID',
        body: 'OSNet creates body embeddings, SCRFD and ArcFace provide face embeddings, and KPR creates visibility-weighted body-part embeddings. Available signals are normalized and fused; missing signals are excluded.',
      },
      {
        heading: 'Route Reconstruction',
        body: 'A greedy walk across the camera adjacency graph ranks candidate sightings using appearance similarity, spatial relationships, and feasible transit times.',
      },
      {
        heading: 'Explainability',
        body: 'Candidates include signal contributions, excluded-signal reasons, and KPR part visibility evidence. Explanations report similarity evidence and do not alter matching decisions.',
      },
    ],
    githubUrl: 'https://github.com/anmolgoyal2006/trace',
    domainLabel: 'github.com/anmolgoyal2006/trace',
    image: '/projects/trace.png',
    imageAlt: 'TRACE command dashboard showing sighting activity volume and camera sightings distribution',
  },
  {
    number: '03',
    category: 'Real-Time Systems',
    name: 'Cricket Clash',
    tagline: 'Collect, compete, score live, and test your cricket knowledge.',
    description:
      'A real-time multiplayer cricket application with ELO-based matchmaking, PvP battles, ball-by-ball scoring with full extras support, live spectator mode, collectible player cards, and reconnect handling.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT', 'Tailwind CSS'],
    highlights: [
      'Collectible player cards with rarity tiers and squad-building strategy',
      'PvE and real-time Socket.IO PvP card battles',
      'ELO rankings, rank tiers, leaderboards, and seasonal resets',
      'Ball-by-ball live scoring with extras, scorecards, and commentary',
      'Head-to-head player comparisons across formats and tournaments',
      'Cricket Wordle, quiz, and photo-reveal mini-games',
    ],
    engineeringDetails: [
      {
        heading: 'Live Scoring',
        body: 'Ball-by-ball scoring supports runs, extras, wickets, overs, scorecards, player career statistics, and automatically generated commentary, with score updates broadcast in real time.',
      },
      {
        heading: 'Card Battles',
        body: 'Players build five-card squads and compete across five rounds by choosing a stat category. PvP battles use Socket.IO matchmaking, ELO ratings, rank tiers, leaderboards, and seasonal resets.',
      },
      {
        heading: 'Player Comparison',
        body: 'Head-to-head comparisons bring together career statistics across ODIs, Tests, T20Is, World Cups, and knockout tournaments to produce a weighted verdict.',
      },
      {
        heading: 'Mini-Games',
        body: 'Cricket Wordle, trivia quizzes, and Face Reveal modes give users short ways to test cricket knowledge, including a clue-based reveal mode.',
      },
    ],
    githubUrl: 'https://github.com/anmolgoyal2006/Cricket-Attacks',
    liveUrl: 'https://cricket-attacks.vercel.app',
    domainLabel: 'cricket-attacks.vercel.app',
    image: '/projects/cricket.png',
    imageAlt: 'Cricket Clash collectible player cards showing rarity tiers, roles, and player ratings',
  },
  {
    number: '04',
    category: 'Applied AI',
    name: 'Sahara',
    tagline: 'An AI-powered eldercare platform for accessible essential services.',
    description:
      'Sahara brings worker booking, welfare scheme discovery, health assistance, location-based safety monitoring, family alerts, and video communication into one platform for elderly users, with natural-language AI interaction throughout.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Gemini', 'Leaflet', 'Jitsi', 'Cloudinary', 'ElevenLabs'],
    highlights: [
      'Voice -> Web Speech API -> text -> Gemini intent routing -> backend operation',
      'Deterministic eligibility engine: Gemini explains, it does not decide',
      'Haversine geofence logic for location-based family alerts',
      'Medical document analysis via Gemini Vision with safety caveats',
      'Jitsi video calls with room metadata stored in Supabase',
      'ElevenLabs TTS for accessible audio output',
      'Cloudinary for secure medical document storage',
    ],
    engineeringDetails: [
      {
        heading: 'Natural Language Action Routing',
        body: 'Browser Web Speech API performs speech-to-text. The resulting text is sent to Gemini, which interprets intent and returns a structured action. The backend parser executes the operation. Gemini is the intent router, not the speech recognizer.',
      },
      {
        heading: 'Welfare Eligibility Engine',
        body: 'A deterministic rule engine evaluates eligibility based on age, income, BPL status, Aadhaar, gender, state, and scheme-specific criteria. Gemini explains the result in plain language; the rule engine decides eligibility.',
      },
      {
        heading: 'Location Safety',
        body: 'The browser Geolocation API provides latitude/longitude. The backend applies Haversine distance calculation to check whether the user is inside a defined radius. If outside, a family alert is triggered. Leaflet renders the location.',
      },
      {
        heading: 'Medical Document Analysis',
        body: 'Documents are uploaded to Cloudinary and the secure URL is passed to Gemini Vision for plain-language explanations, key findings, and Normal/Needs Attention/Concerning categorization. Results are informational and should be reviewed by a healthcare professional.',
      },
    ],
    liveUrl: 'https://sahara-seven-virid.vercel.app',
    domainLabel: 'sahara-seven-virid.vercel.app',
    image: '/projects/sahara.png',
    imageAlt: 'Sahara elder care platform homepage with verified care workers, AI health companion, SOS alert, and sign-in',
  },
]

/* ─────────────────────────────────────────────────────────────────
   Engineering details expandable panel
───────────────────────────────────────────────────────────────── */
function EngineeringPanel({ details }: { details: EngineeringDetail[] }) {
  const [open, setOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <div className="pt-2 border-t border-white/10">
      <button
        type="button"
        className="inline-flex items-center gap-2 py-2 text-xs uppercase tracking-[0.14em] font-medium
                   text-accent hover:text-accent-hover transition-colors duration-200"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{open ? 'Hide Engineering Details' : 'Engineering Details'}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.85}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-xl border border-white/10 bg-[#0A0E16] p-4 sm:p-5">
              {/* Tab pills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {details.map((d, i) => {
                  const active = activeIdx === i
                  return (
                    <button
                      type="button"
                      key={d.heading}
                      onClick={() => setActiveIdx(i)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 ${
                        active
                          ? 'bg-accent/15 border-accent/50 text-white'
                          : 'bg-transparent border-white/10 text-ink-soft hover:text-ink hover:border-white/25'
                      }`}
                    >
                      {d.heading}
                    </button>
                  )
                })}
              </div>

              {/* Active detail body */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeIdx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-sm text-ink-dim leading-relaxed"
                >
                  {details[activeIdx].body}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="project-row ix-card p-5 sm:p-7 md:p-8"
      aria-label={`Project: ${project.name}`}
    >
      {/* Top header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
        <div className="flex items-baseline gap-4">
          <span className="font-display font-semibold text-2xl sm:text-3xl text-accent/80 leading-none">
            {project.number}
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-ink-soft font-medium mb-1">
              {project.category}
            </p>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl text-ink leading-tight">
              {project.name}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {project.liveUrl && (
            <OutlineButton
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2.5 !text-[11px]"
              aria-label={`Open ${project.name} live demo`}
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
            </OutlineButton>
          )}
          {project.githubUrl && (
            <OutlineButton
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2.5 !text-[11px]"
              aria-label={`View ${project.name} source on GitHub`}
            >
              <span>Source Code</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
            </OutlineButton>
          )}
        </div>
      </div>

      {/* Main content grid — generous 7/5 split keeps widescreen shots crisp and uncut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
        <div className="lg:col-span-7">
          <ProjectStage
            src={project.image}
            alt={project.imageAlt}
            title={project.name}
            label={project.domainLabel}
            accent="#3B82F6"
          />
          <p className="mt-2.5 text-xs text-ink-mute">
            Full uncropped interface preview. Click image to inspect at full resolution.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <p className="font-medium text-ink text-base sm:text-lg leading-snug">
            {project.tagline}
          </p>

          <p className="text-sm sm:text-[15px] text-ink-soft leading-relaxed">
            {project.description}
          </p>

          <ul className="flex flex-col gap-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-ink-dim leading-snug">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-accent flex-none"
                  aria-hidden="true"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((t) => (
              <span key={t} className="tech-chip">
                {t}
              </span>
            ))}
          </div>

          <EngineeringPanel details={project.engineeringDetails} />
        </div>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────────── */
export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.project-row').forEach((row) => {
        gsap.fromTo(
          row,
          { y: 36, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          },
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={containerRef}
      className="page-section scroll-mt-20 px-4 sm:px-6 md:px-10 py-24 md:py-32"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading id="projects-heading" eyebrow="Selected Work" delay={0}>
          Projects
        </SectionHeading>

        <FadeIn delay={0.12} y={16}>
          <p className="text-center text-ink-soft text-body mt-5 mb-14 md:mb-20 max-w-2xl mx-auto">
            Four production-focused builds across academic platforms, computer vision, real-time multiplayer, and accessible elder care.
          </p>
        </FadeIn>

        <div className="flex flex-col gap-10 md:gap-14">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
