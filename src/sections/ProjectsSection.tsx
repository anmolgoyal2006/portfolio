import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import OutlineButton from '../components/OutlineButton'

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
  accentColor: string   // used for subtle tints
  visual: 'studentai' | 'cricket' | 'sahara'
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Flagship Project',
    name: 'StudentAI',
    tagline: 'Academic management + career guidance in one platform.',
    description:
      'An all-in-one platform for students that combines academic tracking, LeetCode progress sync, hackathon discovery, AI-powered Q&A over notes, and automated notifications via background jobs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Passport.js', 'Gemini', 'FCM', 'Google Classroom API', 'node-cron', 'Jest', 'GitHub Actions'],
    highlights: [
      '120+ REST endpoints across 20 route files',
      'Student / Teacher RBAC with JWT + Google OAuth',
      'RAG over notes — 500-word chunks, cosine similarity, top-4 retrieval',
      '10 cron jobs across 5 services for background automation',
      'LeetCode GraphQL sync with 4-failure circuit breaker',
      '118-test Jest suite + GitHub Actions CI',
      'Security: IDOR, mass-assignment, and SSRF fixes with regression tests',
    ],
    engineeringDetails: [
      {
        heading: 'Architecture',
        body: 'React → Express API → Middleware → Controller → Service → MongoDB. Each layer has a single responsibility; controllers never touch the database directly.',
      },
      {
        heading: 'Authentication & Authorization',
        body: 'Google OAuth establishes identity. StudentAI issues its own JWT. Every protected route validates the JWT, then checks resource ownership (RBAC) — authentication alone is insufficient.',
      },
      {
        heading: 'RAG Pipeline',
        body: 'Notes are parsed, split into ~500-word chunks with ~50-word overlap, embedded, and stored in MongoDB. At query time the query is embedded and cosine similarity finds the top-4 relevant chunks. These are passed to Gemini with a prompt that instructs the model to treat note content as untrusted data.',
      },
      {
        heading: 'Background Automation',
        body: '10 node-cron jobs across 5 services — per-minute attendance checks, risk scans, weekly digests, 6-hour Google Classroom sync. FCM delivers push notifications; 24-hour deduplication suppresses repeated alerts.',
      },
      {
        heading: 'LeetCode Sync & Circuit Breaker',
        body: 'Axios calls LeetCode\'s GraphQL API. A circuit breaker opens after 4 consecutive failures, waits 30 s (OPEN), then tests with one request (HALF-OPEN) before returning to CLOSED.',
      },
      {
        heading: 'Security Work',
        body: 'Fixed mass-assignment privilege escalation (never trust req.body for privileged fields), IDOR (check ownership, not just authentication), and SSRF (validate/allowlist outbound destinations). Each fix is backed by a Jest regression test.',
      },
    ],
    githubUrl: 'https://github.com/anmolxgoyal',
    accentColor: '#4f7a8a',
    visual: 'studentai',
  },
  {
    number: '02',
    category: 'Real-Time Systems',
    name: 'Cricket Clash',
    tagline: 'ELO matchmaking, ball-by-ball scoring and live spectator feeds.',
    description:
      'A real-time multiplayer cricket application with ELO-based matchmaking, PvP battles, ball-by-ball scoring with full extras support, live spectator mode, collectible player cards, and reconnect handling.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT', 'Tailwind CSS'],
    highlights: [
      'MongoDB replica-set transactions for atomic multi-document ball scoring',
      'Aggregation pipeline updates with $add/$cond/$ifNull operators',
      'Server-authoritative game state — all scoring logic lives on the server',
      'ELO matchmaking: ±100 initial range, +50 per 5 s, max ±500',
      'Socket.io namespaces: / (PvP + matchmaking) and /live-match (spectators)',
      'Transactional undo — reverses innings, extras, stats and completion state',
      '30 s reconnect grace period with full battle state restoration',
    ],
    engineeringDetails: [
      {
        heading: 'Ball-by-Ball Scoring & Transactions',
        body: 'A single delivery can update Ball, Innings, PlayerMatchStats and ScoringMatch simultaneously. MongoDB replica-set transactions with session.withTransaction ensure either all updates commit or none do. Atomic aggregation pipeline operators ($add, $cond, $ifNull) prevent lost updates from concurrent writes.',
      },
      {
        heading: 'Extras & Transactional Undo',
        body: 'Supports wides, no-balls, byes, leg-byes, legal-ball counting, over rollover, innings completion and match completion. Undo reverses all affected innings scores, wickets, extras, batting/bowling statistics, completion flags, and auto-created second-innings state — inside the same transaction so failures roll back cleanly.',
      },
      {
        heading: 'ELO Matchmaking',
        body: 'ELO estimates relative skill. Initial search window is ±100. Every 5 s the window expands by +50, capping at ±500. The server matchmaking loop runs every 2 s. K-factor is 32 normally, 24 when the rating gap exceeds 200. Six tiers: Bronze → Silver → Gold → Platinum → Diamond → Master.',
      },
      {
        heading: 'Socket Architecture',
        body: 'JWT authenticates the Socket.io connection. A connection does not mean the player has joined matchmaking — they must emit matchmaking:join which the server validates before adding them to the queue. Two logical namespaces share the same server and the same JWT auth.',
      },
      {
        heading: 'Reconnect & State',
        body: 'Active matchmaking queue and battle state are held in Node memory. On reconnect within 30 s, the player re-authenticates, the server identifies the active match and restores battle state. A future improvement would add Redis + Socket.io adapter for multi-instance deployment (not currently implemented).',
      },
    ],
    githubUrl: 'https://github.com/anmolxgoyal',
    accentColor: '#5a7a4a',
    visual: 'cricket',
  },
  {
    number: '03',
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
    githubUrl: 'https://github.com/anmolxgoyal',
    accentColor: '#7a5a8a',
    visual: 'sahara',
  },
]

const TOTAL = PROJECTS.length

/* ─────────────────────────────────────────────────────────────────
   Abstract project visuals (SVG compositions — no fake screenshots)
───────────────────────────────────────────────────────────────── */
function StudentAIVisual() {
  return (
    <svg viewBox="0 0 440 300" className="w-full h-full" aria-hidden="true">
      {/* Background grid */}
      <defs>
        <pattern id="saGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(79,122,138,0.15)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="440" height="300" fill="url(#saGrid)" />
      {/* API layer boxes */}
      {[0,1,2,3,4].map(i => (
        <motion.rect key={i} x={20 + i*84} y={20} width={72} height={28} rx={6}
          fill="rgba(79,122,138,0.12)" stroke="rgba(79,122,138,0.35)" strokeWidth="1"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }} />
      ))}
      {/* Route labels */}
      {['/auth','/student','/teacher','/ai','/jobs'].map((label, i) => (
        <motion.text key={label} x={56 + i*84} y={38} textAnchor="middle"
          fill="rgba(139,167,184,0.7)" fontSize="8" fontFamily="monospace"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.1 }}>
          {label}
        </motion.text>
      ))}
      {/* Middleware arrow */}
      <motion.line x1="220" y1="52" x2="220" y2="76"
        stroke="rgba(79,122,138,0.4)" strokeWidth="1.5" strokeDasharray="3 3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }} />
      {/* RAG pipeline */}
      {['Parse','Chunk','Embed','Store','Query','Similarity','Gemini'].map((step, i) => (
        <g key={step}>
          <motion.rect x={14 + i*60} y={85} width={52} height={24} rx={5}
            fill="rgba(79,122,138,0.1)" stroke="rgba(79,122,138,0.3)" strokeWidth="1"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1 + i * 0.08 }} />
          <motion.text x={40 + i*60} y={100} textAnchor="middle"
            fill="rgba(139,167,184,0.65)" fontSize="7.5" fontFamily="monospace"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.1 + i * 0.08 }}>
            {step}
          </motion.text>
          {i < 6 && (
            <motion.line x1={66 + i*60} y1="97" x2={74 + i*60} y2="97"
              stroke="rgba(79,122,138,0.4)" strokeWidth="1"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ delay: 1.15 + i * 0.08, duration: 0.3 }} />
          )}
        </g>
      ))}
      {/* Cron jobs */}
      {[0,1,2,3,4].map(i => (
        <motion.g key={`cron-${i}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8 + i * 0.1 }}>
          <circle cx={44 + i * 80} cy={148} r={4}
            fill="rgba(79,122,138,0.25)" stroke="rgba(79,122,138,0.5)" strokeWidth="1" />
          <text x={44 + i*80} y={162} textAnchor="middle"
            fill="rgba(139,167,184,0.4)" fontSize="7" fontFamily="monospace">
            {['attend','risk','digest','gclas','leetcode'][i]}
          </text>
        </motion.g>
      ))}
      {/* Circuit breaker */}
      <motion.rect x={155} y={178} width={130} height={32} rx={8}
        fill="rgba(79,122,138,0.08)" stroke="rgba(79,122,138,0.25)" strokeWidth="1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }} />
      <motion.text x={220} y={197} textAnchor="middle"
        fill="rgba(139,167,184,0.5)" fontSize="9" fontFamily="monospace"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.3 }}>
        circuit breaker
      </motion.text>
      {/* MongoDB */}
      <motion.ellipse cx={220} cy={255} rx={60} ry={16}
        fill="rgba(79,122,138,0.1)" stroke="rgba(79,122,138,0.3)" strokeWidth="1"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ delay: 2.5, duration: 0.5 }} />
      <motion.rect x={160} cy={239} width={120} height={16}
        fill="rgba(79,122,138,0.08)" stroke="rgba(79,122,138,0.3)" strokeWidth="1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }} />
      <motion.text x={220} y={268} textAnchor="middle"
        fill="rgba(139,167,184,0.5)" fontSize="9" fontFamily="monospace"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.7 }}>
        MongoDB
      </motion.text>
    </svg>
  )
}

function CricketVisual() {
  return (
    <svg viewBox="0 0 440 300" className="w-full h-full" aria-hidden="true">
      {/* Field circle */}
      <motion.circle cx="220" cy="150" r="120"
        fill="none" stroke="rgba(90,122,74,0.2)" strokeWidth="1.5"
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }} />
      <motion.circle cx="220" cy="150" r="80"
        fill="none" stroke="rgba(90,122,74,0.15)" strokeWidth="1"
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }} />
      {/* Pitch */}
      <motion.rect x="208" y="100" width="24" height="100" rx="4"
        fill="rgba(90,122,74,0.15)" stroke="rgba(90,122,74,0.4)" strokeWidth="1"
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        style={{ transformOrigin: 'center' }}
        transition={{ delay: 0.4, duration: 0.5 }} />
      {/* Players */}
      {[[220,95,'bat'],[220,205,'bowl'],[155,130,'field'],[285,170,'field'],[165,185,'field'],[275,115,'field']].map(([cx,cy,role],i) => (
        <motion.g key={i}
          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.12 }}>
          <circle cx={cx as number} cy={cy as number} r={6}
            fill={role === 'bat' ? 'rgba(90,122,74,0.5)' : role === 'bowl' ? 'rgba(139,167,184,0.5)' : 'rgba(215,226,234,0.2)'}
            stroke={role === 'bat' ? 'rgba(90,122,74,0.9)' : role === 'bowl' ? 'rgba(139,167,184,0.8)' : 'rgba(215,226,234,0.4)'}
            strokeWidth="1.5" />
        </motion.g>
      ))}
      {/* Matchmaking queue nodes */}
      {[-120,-60,0,60,120].map((dx, i) => (
        <motion.g key={`mq-${i}`}
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 + i * 0.1 }}>
          <rect x={220 + dx - 24} y={10} width={48} height={18} rx={5}
            fill="rgba(90,122,74,0.1)" stroke="rgba(90,122,74,0.3)" strokeWidth="1" />
          <text x={220 + dx} y={22} textAnchor="middle"
            fill="rgba(139,167,184,0.5)" fontSize="7.5" fontFamily="monospace">
            {['ELO','±100','±150','±200','±500'][i]}
          </text>
        </motion.g>
      ))}
      {/* Score overlay */}
      <motion.rect x={310} y={60} width={110} height={70} rx={8}
        fill="rgba(12,12,12,0.7)" stroke="rgba(90,122,74,0.3)" strokeWidth="1"
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8 }} />
      {['47/3','8.2 ov','CRR 5.7','TGT 182'].map((line, i) => (
        <motion.text key={line} x={365} y={80 + i * 14} textAnchor="middle"
          fill="rgba(139,167,184,0.7)" fontSize="10" fontFamily="monospace" fontWeight="600"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.9 + i * 0.07 }}>
          {line}
        </motion.text>
      ))}
      {/* Socket connections */}
      {[[60,240],[160,270],[280,270],[380,240]].map(([x,y],i) => (
        <motion.g key={`sock-${i}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 2.2 + i * 0.1 }}>
          <circle cx={x} cy={y} r={5}
            fill="rgba(90,122,74,0.2)" stroke="rgba(90,122,74,0.5)" strokeWidth="1" />
          <line x1={x} y1={y-5} x2={220} y2={160}
            stroke="rgba(90,122,74,0.12)" strokeWidth="1" strokeDasharray="4 4" />
        </motion.g>
      ))}
    </svg>
  )
}

function SaharaVisual() {
  return (
    <svg viewBox="0 0 440 300" className="w-full h-full" aria-hidden="true">
      {/* Location ring */}
      <motion.circle cx="220" cy="150" r="90"
        fill="none" stroke="rgba(122,90,138,0.2)" strokeWidth="1.5" strokeDasharray="6 4"
        initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }}
        transition={{ scale: { duration: 0.8 }, rotate: { duration: 40, repeat: Infinity, ease: 'linear' } }} />
      {/* User marker */}
      <motion.circle cx="220" cy="150" r="8"
        fill="rgba(122,90,138,0.4)" stroke="rgba(122,90,138,0.9)" strokeWidth="2"
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: 'spring' }} />
      <motion.circle cx="220" cy="150" r="20"
        fill="rgba(122,90,138,0.08)"
        animate={{ r: [20, 38, 20], opacity: [0.4, 0.1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2.5 }} />
      {/* Service nodes */}
      {[
        [100, 80, 'Worker Booking'],
        [340, 80, 'Welfare'],
        [80, 210, 'Health AI'],
        [360, 210, 'Video Call'],
        [220, 40, 'Alerts'],
      ].map(([cx, cy, label], i) => (
        <motion.g key={label as string}
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.15 }}>
          <rect x={(cx as number)-36} y={(cy as number)-12} width={72} height={24} rx={6}
            fill="rgba(122,90,138,0.1)" stroke="rgba(122,90,138,0.3)" strokeWidth="1" />
          <text x={cx as number} y={(cy as number)+4} textAnchor="middle"
            fill="rgba(215,226,234,0.5)" fontSize="7.5" fontFamily="monospace">
            {label as string}
          </text>
          <line x1={cx as number} y1={(cy as number)+12} x2={220} y2={142}
            stroke="rgba(122,90,138,0.15)" strokeWidth="1" strokeDasharray="3 3" />
        </motion.g>
      ))}
      {/* AI flow */}
      <motion.rect x={148} y={215} width={144} height={22} rx={6}
        fill="rgba(122,90,138,0.08)" stroke="rgba(122,90,138,0.25)" strokeWidth="1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }} />
      <motion.text x={220} y={229} textAnchor="middle"
        fill="rgba(139,167,184,0.55)" fontSize="8.5" fontFamily="monospace"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}>
        Voice → Gemini → Action
      </motion.text>
      {/* Haversine label */}
      <motion.text x={220} y={280} textAnchor="middle"
        fill="rgba(122,90,138,0.4)" fontSize="9" fontFamily="monospace"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}>
        Haversine geofence · Leaflet · PostgreSQL
      </motion.text>
    </svg>
  )
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'studentai') return <StudentAIVisual />
  if (type === 'cricket') return <CricketVisual />
  return <SaharaVisual />
}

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
                        ? { background: `${accentColor}25`, borderColor: `${accentColor}60`, color: '#D7E2EA' }
                        : { background: 'transparent', borderColor: 'rgba(215,226,234,0.12)', color: 'rgba(215,226,234,0.45)' }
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
                    className="text-[#D7E2EA]/60 font-light leading-relaxed"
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

/* ─────────────────────────────────────────────────────────────────
   Single project card (sticky stacking)
───────────────────────────────────────────────────────────────── */
interface CardProps {
  project: Project
  index: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}

function ProjectCard({ project, index, scrollYProgress }: CardProps) {
  const targetScale = 1 - (TOTAL - 1 - index) * 0.04
  const scale = useTransform(scrollYProgress, [index / TOTAL, 1], [1, targetScale])

  return (
    <div className="h-[90vh] flex items-start" style={{ paddingTop: `${index * 30}px` }}>
      <motion.article
        className="sticky top-20 md:top-24 w-full rounded-[32px] sm:rounded-[40px] md:rounded-[48px]
                   border overflow-hidden"
        style={{
          scale,
          backgroundColor: '#0e1418',
          borderColor: `${project.accentColor}30`,
          transformOrigin: 'top center',
          boxShadow: `0 0 60px ${project.accentColor}08`,
        }}
        aria-label={`Project: ${project.name}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left — content */}
          <div className="p-6 sm:p-8 md:p-10 flex flex-col gap-5 order-2 lg:order-1">
            {/* Header row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span
                  className="font-black leading-none"
                  style={{ color: `${project.accentColor}70`, fontSize: 'clamp(2rem, 5vw, 4rem)' }}
                >
                  {project.number}
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/35 font-medium mb-0.5">
                    {project.category}
                  </p>
                  <h3
                    className="font-bold text-[#D7E2EA] leading-tight"
                    style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)' }}
                  >
                    {project.name}
                  </h3>
                </div>
              </div>
              <OutlineButton
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-none text-[10px] sm:text-xs !px-4 !py-2"
                aria-label={`View ${project.name} on GitHub`}
              >
                GitHub ↗
              </OutlineButton>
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
              className="text-[#D7E2EA]/55 font-light leading-relaxed"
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
                    className="text-[#D7E2EA]/50 font-light leading-snug"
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

          {/* Right — visual */}
          <div
            className="order-1 lg:order-2 flex items-center justify-center p-6 sm:p-8 min-h-[200px] sm:min-h-[260px] lg:min-h-0"
            style={{ background: `${project.accentColor}08` }}
          >
            <div className="w-full max-w-[440px] aspect-[440/300]">
              <ProjectVisual type={project.visual} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────────── */
export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projects"
      ref={containerRef}
      className="px-4 sm:px-6 md:px-8 pt-20 sm:pt-28 md:pt-36 pb-20"
      style={{ backgroundColor: '#0c0c0c' }}
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading id="projects-heading" delay={0}>
          Projects
        </SectionHeading>

        <FadeIn delay={0.15} y={16}>
          <p className="text-center text-[#D7E2EA]/35 text-sm mt-4 mb-16 sm:mb-20 font-light tracking-wide">
            Three full-stack projects — each built to understand a different area of software engineering
          </p>
        </FadeIn>

        <div>
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={i}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
