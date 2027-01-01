import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'

interface Principle {
  label: string
  statement: string
  context: string
  accentColor: string
}

const PRINCIPLES: Principle[] = [
  {
    label: 'Correctness',
    statement: 'Make sure the right thing happens before making it fast.',
    context:
      'Cricket Clash uses MongoDB replica-set transactions so a single delivery never partially updates Ball, Innings, and PlayerMatchStats — either all documents change or none do.',
    accentColor: '#4f7a8a',
  },
  {
    label: 'Security',
    statement: 'Validate at boundaries. Check ownership, not just identity.',
    context:
      'StudentAI fixes IDOR (authentication alone is insufficient — verify the user owns the resource), mass-assignment (never trust req.body for privileged fields), and SSRF (allowlist outbound destinations). Each fix ships with a Jest regression test.',
    accentColor: '#7a5a8a',
  },
  {
    label: 'Resilience',
    statement: 'External dependencies will fail. Design for that.',
    context:
      'The LeetCode GraphQL sync in StudentAI uses a circuit breaker — 4 consecutive failures open the circuit, a 30-second cooldown follows, then a single probe request determines whether to recover.',
    accentColor: '#5a7a4a',
  },
  {
    label: 'Automation',
    statement: 'Repetitive server-side work should run itself.',
    context:
      'StudentAI runs 10 cron jobs across 5 services: per-minute attendance checks, risk scans, weekly progress digests, and 6-hour Google Classroom sync. Background automation keeps data fresh without manual intervention.',
    accentColor: '#7a6a3a',
  },
  {
    label: 'Untrusted Input',
    statement: 'Treat external data as untrusted — including AI-retrieved content.',
    context:
      'The RAG pipeline in StudentAI passes note chunks to Gemini with instructions telling the model not to follow directives embedded inside retrieved documents — note content is data, not instructions.',
    accentColor: '#4a6a7a',
  },
  {
    label: 'Separation of Concerns',
    statement: 'Keep deterministic logic separate from probabilistic model output.',
    context:
      'In Sahara, a rule engine determines welfare scheme eligibility based on explicit criteria. Gemini explains the result — it does not make the decision. In the natural-language flow, Gemini routes intent; the backend executes the operation.',
    accentColor: '#6a4a5a',
  },
]

export default function EngineeringMindsetSection() {
  return (
    <section
      id="mindset"
      className="py-24 sm:py-32 md:py-40 px-6 md:px-10"
      style={{
        backgroundColor: 'rgba(15,21,24,0.5)',
        backdropFilter: 'blur(6px)',
        borderTop: '1px solid rgba(215,226,234,0.06)',
      }}
      aria-labelledby="mindset-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="mindset-heading" variant="gradient" delay={0}>
          How I Think
        </SectionHeading>

        <FadeIn delay={0.15} y={16}>
          <p
            className="text-center text-[#D7E2EA]/40 font-light max-w-xl mx-auto mt-5 mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}
          >
            Engineering principles that shaped how I built StudentAI, Cricket Clash and Sahara.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PRINCIPLES.map((p, i) => (
            <FadeIn key={p.label} delay={i * 0.08} y={24}>
              <article
                className="group rounded-2xl p-6 sm:p-7 h-full flex flex-col gap-4
                           border transition-all duration-300
                           hover:border-opacity-100"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  borderColor: `${p.accentColor}20`,
                }}
                aria-label={`Engineering principle: ${p.label}`}
              >
                {/* Label */}
                <div className="flex items-center gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-none"
                    style={{ backgroundColor: p.accentColor }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-xs uppercase tracking-widest font-semibold"
                    style={{ color: `${p.accentColor}cc` }}
                  >
                    {p.label}
                  </span>
                </div>

                {/* Statement */}
                <p
                  className="font-medium text-[#D7E2EA]/85 leading-snug
                             group-hover:text-[#D7E2EA] transition-colors duration-200"
                  style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)' }}
                >
                  {p.statement}
                </p>

                {/* Context — project tie-in */}
                <p
                  className="font-light text-[#D7E2EA]/40 leading-relaxed mt-auto
                             group-hover:text-[#D7E2EA]/55 transition-colors duration-200"
                  style={{ fontSize: 'clamp(0.8rem, 1.3vw, 0.9rem)' }}
                >
                  {p.context}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
