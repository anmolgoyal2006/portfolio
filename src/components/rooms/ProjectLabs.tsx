import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  CheckCircle2,
  Database,
  Info,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'

/* ── Reusable Flow Diagram ─────────────────────────────────────── */
interface FlowStep {
  title: string
  detail: string
  badge?: string
}

function InteractiveFlow({
  title,
  note,
  steps,
  accent,
}: {
  title: string
  note: string
  steps: FlowStep[]
  accent: string
}) {
  const [active, setActive] = useState(0)

  return (
    <div
      className="rounded-2xl p-5 sm:p-6"
      style={{ background: 'rgba(6, 10, 20, 0.55)', border: `1px solid ${accent}38` }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <h4 className="font-display font-bold text-lg text-white">{title}</h4>
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full"
          style={{ background: `${accent}22`, color: '#E2E8F0', border: `1px solid ${accent}44` }}
        >
          {note}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 flex flex-col items-stretch">
          {steps.map((step, i) => {
            const isSel = active === i
            return (
              <div key={step.title} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="w-full text-left rounded-xl px-4 py-3 transition-all duration-200 flex items-center justify-between gap-3"
                  style={{
                    background: isSel ? `${accent}26` : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${isSel ? accent : 'rgba(148,163,184,0.16)'}`,
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="flex-none w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center"
                      style={{
                        background: isSel ? accent : 'rgba(255,255,255,0.08)',
                        color: isSel ? '#080B11' : '#CBD5E1',
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="font-display font-semibold text-sm text-white truncate">
                      {step.title}
                    </span>
                  </div>
                  {step.badge && (
                    <span className="flex-none text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      {step.badge}
                    </span>
                  )}
                </button>
                {i < steps.length - 1 && (
                  <ArrowDown className="w-4 h-4 my-1.5 text-slate-500" />
                )}
              </div>
            )
          })}
        </div>

        <div
          className="md:col-span-5 rounded-xl p-5 min-h-[160px] flex flex-col justify-center"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(148,163,184,0.14)' }}
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2" style={{ color: accent }}>
            Stage {active + 1} of {steps.length}
          </p>
          <p className="font-display font-bold text-lg text-white mb-2">
            {steps[active].title}
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            {steps[active].detail}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── 1. StudentAI Interactive Lab ──────────────────────────────── */
export function StudentAILab() {
  return (
    <div className="space-y-6">
      <InteractiveFlow
        title="Backend & Data Architecture"
        note="Implemented Architecture"
        accent="#818CF8"
        steps={[
          { title: 'React Frontend', badge: 'Vercel', detail: 'Multi-semester dashboard with Chart.js visualizations, OCR uploads, voice actions, and role-aware views.' },
          { title: 'Express REST API', badge: '120+ Endpoints', detail: '20 modular route files on Node.js/Express with request validation, pooling, and concurrent reads across independent queries.' },
          { title: 'Authentication & Authorization', badge: 'JWT + OAuth', detail: 'Passport.js Google OAuth + JWT sessions enforcing teacher/student RBAC and ownership checks against IDOR.' },
          { title: 'Business Logic & Jobs', badge: '10 Cron Jobs', detail: 'Services for academic risk scans, attendance checks, 4-tier FCM escalation with 24h dedup, and 4-failure LeetCode circuit breaker.' },
          { title: 'MongoDB Atlas', badge: 'Indexed', detail: 'Compound indexes and in-memory HashMap lookups helped cut dashboard latency 46.5% and AI Notes latency 51%.' },
        ]}
      />

      <InteractiveFlow
        title="RAG Semantic Search Pipeline"
        note="Implemented AI Flow"
        accent="#C084FC"
        steps={[
          { title: 'User Query', badge: 'Text / Voice', detail: 'Student asks a natural-language question about uploaded notes or coursework.' },
          { title: 'Embedding / Retrieval', badge: 'Top-4 Cosine', detail: 'Query is embedded and matched against chunked note vectors using cosine similarity to surface the top 4 chunks.' },
          { title: 'Relevant Context + Sandbox', badge: 'Safety', detail: 'Retrieved note text is wrapped with prompt-injection sandboxing so embedded text is treated strictly as untrusted data.' },
          { title: 'LLM (Gemini API)', badge: 'Grounded', detail: 'Grounded prompt is sent to Gemini API for clear explanations and study recommendations; deterministic writes remain in app code.' },
          { title: 'Response', badge: 'Verified', detail: 'Returns cited, context-grounded study help inside the StudentAI assistant panel.' },
        ]}
      />
    </div>
  )
}

/* ── 2. Cricket Clash Interactive Lab ──────────────────────────── */
type TxState = 'idle' | 'pending' | 'committed' | 'undone' | 'duplicate'

export function CricketClashLab() {
  const [txState, setTxState] = useState<TxState>('idle')
  const [score, setScore] = useState({ runs: 142, wickets: 3, balls: 104 })
  const [lastKey, setLastKey] = useState('delivery-18-2')

  const deliverSix = () => {
    setTxState('pending')
    setTimeout(() => {
      setScore((s) => ({ runs: s.runs + 6, wickets: s.wickets, balls: s.balls + 1 }))
      setLastKey(`delivery-${Math.floor((score.balls + 1) / 6)}-${(score.balls + 1) % 6}`)
      setTxState('committed')
    }, 360)
  }

  const replaySameKey = () => {
    setTxState('duplicate')
  }

  const undoDelivery = () => {
    if (score.balls <= 104) return
    setScore((s) => ({ runs: Math.max(142, s.runs - 6), wickets: s.wickets, balls: s.balls - 1 }))
    setTxState('undone')
  }

  return (
    <div className="space-y-6">
      <InteractiveFlow
        title="Real-Time Multiplayer Architecture"
        note="Implemented Architecture"
        accent="#34D399"
        steps={[
          { title: 'Next.js 16 Client', badge: 'TypeScript', detail: 'Framer Motion + Tailwind UI for collectible 87-card battles, live scoring, leaderboards, and spectator feeds.' },
          { title: 'Node.js / Express Backend', badge: 'ELO K=32', detail: 'Server-authoritative match state with a 2-second matchmaking loop (±100 to ±500 dynamic range) across 6 Bronze-to-Master tiers.' },
          { title: 'Socket.io v4 (2 Namespaces)', badge: 'Real-Time', detail: 'Separates PvP battle rooms from live-scoring spectator feeds, with a 30-second disconnect grace window restoring full state.' },
          { title: 'Event Processing & Idempotency', badge: 'Safe', detail: 'Validates every ball delivery event with idempotency keys so retries or network hiccups never double-count runs or wickets.' },
          { title: 'MongoDB Replica-Set', badge: 'Transactions', detail: 'session.withTransaction() + atomic pipeline updates ($add, $cond) update Ball, Innings, and PlayerMatchStats all-or-nothing.' },
        ]}
      />

      {/* Interactive Transaction & Concurrency Simulator */}
      <div
        className="rounded-2xl p-5 sm:p-6"
        style={{ background: 'rgba(6, 10, 20, 0.55)', border: '1px solid rgba(16,185,129,0.4)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="font-display font-bold text-lg text-white">
              Interactive Transaction & Undo Simulator
            </h4>
            <p className="text-xs text-slate-400">
              Demonstration data illustrating how Cricket Clash prevents partial writes & duplicate deliveries.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 rounded-full px-3 py-1">
            <Database className="w-3.5 h-3.5" /> session.withTransaction()
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div className="rounded-xl p-4 bg-white/5 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Demo Score</p>
            <p className="font-display font-bold text-3xl text-white mt-1">
              {score.runs}/{score.wickets}
            </p>
          </div>
          <div className="rounded-xl p-4 bg-white/5 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Overs</p>
            <p className="font-display font-bold text-3xl text-emerald-300 mt-1">
              {Math.floor(score.balls / 6)}.{score.balls % 6}
            </p>
          </div>
          <div className="rounded-xl p-4 bg-white/5 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Idempotency Key</p>
            <p className="font-mono text-sm text-amber-300 mt-2 truncate">{lastKey}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          <button
            type="button"
            onClick={deliverSix}
            className="pill-btn !py-2.5 !px-5 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950"
          >
            <Zap className="w-3.5 h-3.5" /> Commit +6 Runs
          </button>
          <button
            type="button"
            onClick={replaySameKey}
            className="pill-btn !py-2.5 !px-5 text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Replay Duplicate Request
          </button>
          <button
            type="button"
            onClick={undoDelivery}
            disabled={score.balls <= 104}
            className="pill-btn !py-2.5 !px-5 text-xs bg-white/10 hover:bg-white/20 text-white border border-white/15 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Transactional Undo
          </button>
        </div>

        <div
          className="rounded-xl p-3.5 text-xs sm:text-sm flex items-start gap-2.5"
          style={{
            background:
              txState === 'duplicate'
                ? 'rgba(245,158,11,0.12)'
                : txState === 'committed'
                  ? 'rgba(16,185,129,0.12)'
                  : 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(148,163,184,0.18)',
          }}
        >
          {txState === 'duplicate' ? (
            <ShieldCheck className="w-4 h-4 text-amber-300 flex-none mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-300 flex-none mt-0.5" />
          )}
          <span className="text-slate-200">
            {txState === 'idle' && 'Ready. Trigger a ball delivery, duplicate retry, or undo to observe atomic MongoDB state transitions.'}
            {txState === 'pending' && 'Opening replica-set session and executing atomic $add / $cond updates across Ball, Innings, and PlayerMatchStats...'}
            {txState === 'committed' && `Committed atomically! All three collections updated together for key "${lastKey}".`}
            {txState === 'duplicate' && `Idempotency guard rejected duplicate key "${lastKey}". Score stayed safely unchanged.`}
            {txState === 'undone' && 'Transactional undo reverted Ball, Innings, and PlayerMatchStats atomically in one commit.'}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── 3. TRACE Interactive Lab ──────────────────────────────────── */
const DEMO_CANDIDATES = [
  { id: 'Candidate A · CAM-03', appearance: 0.91, spatial: 0.88, temporal: 0.85, faceVeto: false, note: 'Accepted — OSNet body, KPR upper-torso, and ArcFace match agree within feasible walking time.' },
  { id: 'Candidate B · CAM-02', appearance: 0.78, spatial: 0.92, temporal: 0.74, faceVeto: false, note: 'Plausible — strong camera-graph adjacency and moderate appearance similarity; flagged for review.' },
  { id: 'Candidate C · CAM-04', appearance: 0.84, spatial: 0.35, temporal: 0.18, faceVeto: true, note: 'Rejected by face veto & infeasible transit time between CAM-01 and CAM-04.' },
]

export function TraceLab() {
  const [wApp, setWApp] = useState(0.6)
  const [wSpa, setWSpa] = useState(0.25)
  const [wTem, setWTem] = useState(0.15)

  const sum = wApp + wSpa + wTem || 1
  const nApp = wApp / sum
  const nSpa = wSpa / sum
  const nTem = wTem / sum

  const resetDefault = () => {
    setWApp(0.6)
    setWSpa(0.25)
    setWTem(0.15)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 bg-cyan-500/10 border border-cyan-400/30 text-cyan-100">
        <Info className="w-4 h-4 flex-none mt-0.5 text-cyan-300" />
        <span>
          <strong>Representative Demonstration Data:</strong> This portfolio runs locally in your browser and is not connected to any live surveillance feed. Visualizations explain the implemented TRACE research pipeline (OSNet evaluated on Market-1501; 20 automated route tests).
        </span>
      </div>

      <InteractiveFlow
        title="Person Re-Identification Pipeline"
        note="Implemented Pipeline"
        accent="#22D3EE"
        steps={[
          { title: 'Video Input', badge: 'Multi-Camera', detail: 'Ingests CCTV clip frames across camera nodes with known adjacency graph and GPS coordinates.' },
          { title: 'Person Detection', badge: 'YOLOv8n', detail: 'Detects person bounding boxes per frame and filters low-quality or occluded crops.' },
          { title: 'Tracking', badge: 'BoT-SORT', detail: 'Maintains consistent track IDs across consecutive frames to assemble reliable tracklets.' },
          { title: 'Feature Extraction', badge: 'OSNet / ArcFace / KPR', detail: 'Extracts whole-body (OSNet / SOLIDER-ReID), face (SCRFD + ArcFace), and visibility-weighted body-part (KPR) signals.' },
          { title: 'Embedding Generation', badge: 'Normalized', detail: 'Normalizes available embeddings and excludes missing signals while recording explicit exclusion reasons.' },
          { title: 'Similarity Matching', badge: 'Explainable', detail: 'Fuses available scores with face-veto safeguards and outputs "Why this score?" evidence per sighting.' },
        ]}
      />

      {/* Interactive Route Fusion Explorer */}
      <div
        className="rounded-2xl p-5 sm:p-6"
        style={{ background: 'rgba(6, 10, 20, 0.55)', border: '1px solid rgba(6,182,212,0.4)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="font-display font-bold text-lg text-white">
              Route Fusion Explorer
            </h4>
            <p className="font-mono text-xs text-cyan-300 mt-1">
              Fusion = {nApp.toFixed(2)} × Appearance + {nSpa.toFixed(2)} × Spatial + {nTem.toFixed(2)} × Temporal
            </p>
          </div>
          <button
            type="button"
            onClick={resetDefault}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-400/35 hover:bg-cyan-500/25"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Implemented Weights (0.60 / 0.25 / 0.15)
          </button>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Appearance', val: wApp, set: setWApp, color: '#22D3EE' },
            { label: 'Spatial', val: wSpa, set: setWSpa, color: '#60A5FA' },
            { label: 'Temporal', val: wTem, set: setWTem, color: '#F59E0B' },
          ].map((s) => (
            <label key={s.label} className="block rounded-xl p-3.5 bg-white/5 border border-white/10">
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span style={{ color: s.color }}>{s.label}</span>
                <span className="font-mono text-white">{(s.val / sum).toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={s.val}
                onChange={(e) => s.set(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
          ))}
        </div>

        {/* Candidate Evaluation Cards */}
        <div className="space-y-3">
          {DEMO_CANDIDATES.map((c) => {
            const total = c.appearance * nApp + c.spatial * nSpa + c.temporal * nTem
            const accepted = !c.faceVeto && total >= 0.78
            return (
              <motion.div
                key={c.id}
                layout
                className="rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  background: accepted ? 'rgba(16,185,129,0.09)' : c.faceVeto ? 'rgba(244,63,94,0.1)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${accepted ? 'rgba(16,185,129,0.4)' : c.faceVeto ? 'rgba(244,63,94,0.35)' : 'rgba(148,163,184,0.18)'}`,
                }}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-sm text-white">{c.id}</span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        background: accepted ? 'rgba(16,185,129,0.22)' : c.faceVeto ? 'rgba(244,63,94,0.22)' : 'rgba(245,158,11,0.2)',
                        color: accepted ? '#6EE7B7' : c.faceVeto ? '#FDA4AF' : '#FDE68A',
                      }}
                    >
                      {c.faceVeto ? 'Face Veto · Rejected' : accepted ? 'Accepted Match' : 'Review'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{c.note}</p>
                  <p className="font-mono text-[11px] text-slate-400">
                    App {c.appearance.toFixed(2)} · Spa {c.spatial.toFixed(2)} · Tem {c.temporal.toFixed(2)}
                  </p>
                </div>
                <div className="text-left sm:text-right flex-none">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Fused Score</p>
                  <p className="font-display font-bold text-2xl text-white">
                    <Sparkles className="inline w-4 h-4 mr-1 text-cyan-300" />
                    {total.toFixed(2)}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
