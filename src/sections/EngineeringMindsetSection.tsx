import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'

interface Principle {
  label: string
  statement: string
  context: string
}

const PRINCIPLES: Principle[] = [
  {
    label: 'Correctness',
    statement: 'Make sure the right thing happens before making it fast.',
    context:
      'Cricket Clash uses MongoDB replica-set transactions so a single delivery never partially updates Ball, Innings, and PlayerMatchStats. Either all documents change or none do.',
  },
  {
    label: 'Security',
    statement: 'Validate at boundaries. Check ownership, not just identity.',
    context:
      'StudentAI fixes IDOR (verifying resource ownership, not only authentication), mass-assignment (never trusting req.body for privileged fields), and SSRF (allowlisting outbound destinations). Each fix ships with a Jest regression test.',
  },
  {
    label: 'Resilience',
    statement: 'External dependencies will fail. Design for that.',
    context:
      'The LeetCode GraphQL sync in StudentAI uses a circuit breaker: 4 consecutive failures open the circuit, a 30-second cooldown follows, then a single probe request determines whether to recover.',
  },
  {
    label: 'Automation',
    statement: 'Repetitive server-side work should run itself.',
    context:
      'StudentAI runs 10 cron jobs across 5 services: per-minute attendance checks, risk scans, weekly progress digests, and 6-hour Google Classroom sync to keep data fresh without manual steps.',
  },
  {
    label: 'Untrusted Input',
    statement: 'Treat external data as untrusted, including AI-retrieved content.',
    context:
      'The RAG pipeline in StudentAI passes note chunks to Gemini with explicit instructions telling the model not to follow directives embedded inside retrieved documents: note content is data, not instructions.',
  },
  {
    label: 'Separation of Concerns',
    statement: 'Keep deterministic logic separate from probabilistic model output.',
    context:
      'In Sahara, a rule engine determines welfare scheme eligibility based on explicit criteria. Gemini explains the result in plain language and routes intent, while the backend executes the operation.',
  },
]

export default function EngineeringMindsetSection() {
  return (
    <section
      id="mindset"
      className="page-section scroll-mt-20 py-24 md:py-32 px-6 md:px-10 border-t border-white/10"
      aria-labelledby="mindset-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="mindset-heading" eyebrow="Engineering" delay={0}>
          How I Think
        </SectionHeading>

        <FadeIn delay={0.12} y={14}>
          <p className="text-center text-ink-soft max-w-xl mx-auto mt-5 mb-14 sm:mb-16 md:mb-20 text-body">
            Engineering principles shaped while building StudentAI, Cricket Clash, TRACE, and Sahara.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PRINCIPLES.map((p, i) => (
            <FadeIn key={p.label} delay={i * 0.05} y={20}>
              <article
                className="ix-card p-6 sm:p-8 h-full flex flex-col gap-3.5"
                aria-label={`Engineering principle: ${p.label}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent flex-none" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-[0.14em] font-semibold text-accent">
                    {p.label}
                  </span>
                </div>

                <h3 className="font-display font-medium text-ink leading-snug text-lg sm:text-xl">
                  {p.statement}
                </h3>

                <p className="text-sm leading-relaxed text-ink-soft mt-auto">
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
