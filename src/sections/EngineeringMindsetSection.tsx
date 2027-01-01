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
    accentColor: '#3b82ff',
  },
  {
    label: 'Security',
    statement: 'Validate at boundaries. Check ownership, not just identity.',
    context:
      'StudentAI fixes IDOR (authentication alone is insufficient — verify the user owns the resource), mass-assignment (never trust req.body for privileged fields), and SSRF (allowlist outbound destinations). Each fix ships with a Jest regression test.',
    accentColor: '#6c4dff',
  },
  {
    label: 'Resilience',
    statement: 'External dependencies will fail. Design for that.',
    context:
      'The LeetCode GraphQL sync in StudentAI uses a circuit breaker — 4 consecutive failures open the circuit, a 30-second cooldown follows, then a single probe request determines whether to recover.',
    accentColor: '#ff7a3d',
  },
  {
    label: 'Automation',
    statement: 'Repetitive server-side work should run itself.',
    context:
      'StudentAI runs 10 cron jobs across 5 services: per-minute attendance checks, risk scans, weekly progress digests, and 6-hour Google Classroom sync. Background automation keeps data fresh without manual intervention.',
    accentColor: '#3b82ff',
  },
  {
    label: 'Untrusted Input',
    statement: 'Treat external data as untrusted — including AI-retrieved content.',
    context:
      'The RAG pipeline in StudentAI passes note chunks to Gemini with instructions telling the model not to follow directives embedded inside retrieved documents — note content is data, not instructions.',
    accentColor: '#6c4dff',
  },
  {
    label: 'Separation of Concerns',
    statement: 'Keep deterministic logic separate from probabilistic model output.',
    context:
      'In Sahara, a rule engine determines welfare scheme eligibility based on explicit criteria. Gemini explains the result — it does not make the decision. In the natural-language flow, Gemini routes intent; the backend executes the operation.',
    accentColor: '#ff7a3d',
  },
]

export default function EngineeringMindsetSection() {
  return (
    <section
      id="mindset"
      className="page-section py-24 md:py-32 px-6 md:px-8 border-t border-ink/10"
      aria-labelledby="mindset-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="mindset-heading" variant="gradient" delay={0}>
          How I Think
        </SectionHeading>

        <FadeIn delay={0.15} y={16}>
          <p
            className="text-center text-[#ECEAF4]/40 font-light max-w-xl mx-auto mt-5 mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}
          >
            Engineering principles that shaped how I built StudentAI, Cricket Clash and Sahara.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PRINCIPLES.map((p, i) => (
            <FadeIn key={p.label} delay={i * 0.08} y={24}>
              <article
                className="ix-card group p-6 sm:p-8 h-full flex flex-col gap-4"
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
                  className="font-medium text-[#ECEAF4]/85 leading-snug
                             group-hover:text-[#ECEAF4] transition-colors duration-200"
                  style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)' }}
                >
                  {p.statement}
                </p>

                {/* Context — project tie-in */}
                <p
                  className="font-light text-[#ECEAF4]/40 leading-relaxed mt-auto
                             group-hover:text-[#ECEAF4]/55 transition-colors duration-200"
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
