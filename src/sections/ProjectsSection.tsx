import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import OutlineButton from '../components/OutlineButton'
import ProjectStage from '../components/ProjectStage'

gsap.registerPlugin(ScrollTrigger)

/* ─────────────────────────────────────────────────────────────────
   Data
───────────────────────────────────────────────────────────────── */
interface EngineeringDetail { heading: string; body: string }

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
  accentColor: string
  image: string
  imageAlt: string
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Flagship Project',
    name: 'StudentAI',
    tagline: 'Academic management + career guidance in one platform.',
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
        body: 'React → Express API → Middleware → Controller → Service → MongoDB. Each layer has a single responsibility; controllers never touch the database directly.',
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
        body: 'Six feature domains — academics, learning, OCR, placements, interviews, and opportunities — are implemented through a Node/Express API with specialized services.',
      },
    ],
    githubUrl: 'https://github.com/anmolgoyal2006/Student-Dashboard',
    liveUrl: 'https://student-dashboard-ashy-rho.vercel.app',
    accentColor: '#3b82ff',
    image: '/projects/studentai.png',
    imageAlt: 'StudentAI dashboard with CGPA 8.91, attendance by subject, and a live gauge',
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
    accentColor: '#6c4dff',
    image: '/projects/trace.png',
    imageAlt: 'TRACE command dashboard with sighting volume and camera distribution charts',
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
    accentColor: '#ff7a3d',
    image: '/projects/cricket.png',
    imageAlt: 'Cricket Clash card collection with rarity, roles, and player ratings',
  },
  {
    number: '04',
    category: 'Applied AI',
    name: 'Sahara',
    tagline: 'An AI-powered eldercare platform for accessible essential services.',
    description:
      'Sahara brings worker booking, welfare scheme discovery, health assistance, location-based safety monitoring, family alerts, and video communication into one platform for elderly users — with natural-language AI interaction throughout.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Gemini', 'Leaflet', 'Jitsi', 'Cloudinary', 'ElevenLabs'],
    highlights: [
      'Voice → Web Speech API → text → Gemini intent routing → backend operation',
      'Deterministic eligibility engine — Gemini explains, it does not decide',
      'Haversine geofence logic for location-based family alerts',
      'Medical document analysis via Gemini Vision with appropriate safety caveats',
      'Jitsi video calls with room metadata stored in Supabase',
      'ElevenLabs TTS for accessible audio output',
      'Cloudinary for secure medical document storage',
    ],
    engineeringDetails: [
      {
        heading: 'Natural Language Action Routing',
        body: 'Browser Web Speech API performs speech-to-text. The resulting text is sent to Gemini, which interprets intent and returns a structured action. The backend parser executes the operation. Gemini is the intent router — it does not perform speech recognition itself.',
      },
      {
        heading: 'Welfare Eligibility Engine',
        body: 'A deterministic rule engine evaluates eligibility based on age, income, BPL status, Aadhaar, gender, state and scheme-specific criteria. Gemini explains the result in plain language. The rule engine decides eligibility — not the model.',
      },
      {
        heading: 'Location Safety',
        body: 'The browser Geolocation API provides latitude/longitude. The backend applies Haversine distance calculation to check whether the user is inside a defined radius. If outside, a family alert is triggered. Leaflet renders the location. This is periodic polling — not continuous streaming.',
      },
      {
        heading: 'Medical Document Analysis',
        body: 'Documents are uploaded to Cloudinary and the secure URL is passed to Gemini Vision. The analysis provides simple explanations, key findings, and a Normal/Needs Attention/Concerning categorisation. This is not a medical diagnosis tool — results should be reviewed by a healthcare professional.',
      },
    ],
    liveUrl: 'https://sahara-seven-virid.vercel.app',
    accentColor: '#3b82ff',
    image: '/projects/sahara.png',
    imageAlt: 'Sahara elder care homepage with verified workers, AI companion, and SOS',
  },
]

/* ─────────────────────────────────────────────────────────────────
   Engineering details expandable panel
───────────────────────────────────────────────────────────────── */
function EngineeringPanel({ details, accentColor }: { details: EngineeringDetail[]; accentColor: string }) {
  const [open, setOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <div className="mt-5">
      <button
        className="flex items-center gap-2 text-xs uppercase tracking-widest font-medium
                   transition-colors duration-200 hover:opacity-80"
        style={{ color: accentColor }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{open ? '— Hide' : '+ Engineering Details'}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mt-4 rounded-2xl p-5 sm:p-6 border"
              style={{
                background: 'rgba(255,255,255,0.025)',
                borderColor: `${accentColor}25`,
              }}
            >
              {/* Tab pills */}
              <div className="flex flex-wrap gap-2 mb-5">
                {details.map((d, i) => (
                  <button
                    key={d.heading}
                    onClick={() => setActiveIdx(i)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200`}
                    style={
                      activeIdx === i
                        ? { background: `${accentColor}25`, borderColor: `${accentColor}60`, color: '#ECEAF4' }
                        : { background: 'transparent', borderColor: 'rgba(236,234,244,0.12)', color: 'rgba(236,234,244,0.45)' }
                    }
                  >
                    {d.heading}
                  </button>
                ))}
              </div>

              {/* Active detail body */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <p
                    className="text-[#ECEAF4]/60 font-light leading-relaxed"
                    style={{ fontSize: 'clamp(0.8rem, 1.4vw, 0.95rem)' }}
                  >
                    {details[activeIdx].body}
                  </p>
                </motion.div>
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
    <article className="project-row" aria-label={`Project: ${project.name}`}>
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center rounded-card border p-6 sm:p-8 md:p-10"
        style={{
          background: 'rgba(22, 18, 42, 0.78)',
          borderColor: `${project.accentColor}33`,
        }}
      >
        <div className="project-stage-wrap order-1">
          <ProjectStage src={project.image} alt={project.imageAlt} accent={project.accentColor} />
        </div>
        <div className="project-copy flex flex-col gap-5 order-2">
            {/* Header row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span
                  className="font-display font-semibold leading-none"
                  style={{ color: `${project.accentColor}70`, fontSize: 'clamp(2rem, 5vw, 4rem)' }}
                >
                  {project.number}
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#ECEAF4]/35 font-medium mb-0.5">
                    {project.category}
                  </p>
                  <h3
                    className="font-bold text-[#ECEAF4] leading-tight"
                    style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)' }}
                  >
                    {project.name}
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap justify-end gap-2">
                {project.liveUrl && (
                  <OutlineButton
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-none text-[10px] sm:text-xs !px-4 !py-2"
                    aria-label={`Open ${project.name} live demo`}
                  >
                    Live Demo ↗
                  </OutlineButton>
                )}
                {project.githubUrl && (
                  <OutlineButton
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-none text-[10px] sm:text-xs !px-4 !py-2"
                    aria-label={`View ${project.name} source on GitHub`}
                  >
                    GitHub ↗
                  </OutlineButton>
                )}
              </div>
            </div>

            {/* Tagline */}
            <p
              className="font-medium leading-snug"
              style={{ color: `${project.accentColor}cc`, fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
            >
              {project.tagline}
            </p>

            {/* Description */}
            <p
              className="text-[#ECEAF4]/55 font-light leading-relaxed"
              style={{ fontSize: 'clamp(0.8rem, 1.3vw, 0.95rem)' }}
            >
              {project.description}
            </p>

            {/* Highlights */}
            <ul className="flex flex-col gap-1.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1 h-1 rounded-full flex-none" style={{ backgroundColor: `${project.accentColor}80` }} />
                  <span
                    className="text-[#ECEAF4]/50 font-light leading-snug"
                    style={{ fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)' }}
                  >
                    {h}
                  </span>
                </li>
              ))}
            </ul>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium border"
                  style={{
                    borderColor: `${project.accentColor}25`,
                    color: `${project.accentColor}cc`,
                    background: `${project.accentColor}0d`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Engineering details expandable */}
            <EngineeringPanel details={project.engineeringDetails} accentColor={project.accentColor} />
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
        gsap.from(row, {
          y: 56,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={containerRef}
      className="page-section px-4 sm:px-6 md:px-8 pt-24 md:pt-32 pb-24"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading id="projects-heading" delay={0}>
          Projects
        </SectionHeading>

        <FadeIn delay={0.15} y={16}>
          <p className="text-center text-ink/50 text-body mt-6 mb-16 md:mb-24 font-normal max-w-2xl mx-auto">
            Four products across academic systems, computer vision, real-time play, and elder care.
          </p>
        </FadeIn>

        <div className="flex flex-col gap-16 md:gap-24">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
