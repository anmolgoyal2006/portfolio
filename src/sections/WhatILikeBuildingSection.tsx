import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'

interface BuildItem {
  number: string
  title: string
  description: string
  tags: string[]
}

const ITEMS: BuildItem[] = [
  {
    number: '01',
    title: 'Backend Systems',
    description:
      'APIs, authentication, authorization, background jobs, and server-side logic. I care about clean route -> middleware -> controller -> service layering, input validation at boundaries, and keeping the server the source of truth.',
    tags: ['REST APIs', 'Express', 'JWT', 'OAuth', 'node-cron', 'RBAC'],
  },
  {
    number: '02',
    title: 'Real-Time Applications',
    description:
      'Matchmaking, live state synchronization, multiplayer systems, and real-time updates. Server-authoritative design, Socket.io namespaces, reconnect handling, and consistent shared state under concurrent writes.',
    tags: ['Socket.io', 'Matchmaking', 'ELO', 'MongoDB Transactions', 'State Sync'],
  },
  {
    number: '03',
    title: 'Reliable Systems',
    description:
      'Correctness, transactions, validation, security hardening, and fault handling. Fixing IDOR, mass-assignment, and SSRF with regression tests and building circuit breakers for resilient external integrations.',
    tags: ['Jest', 'GitHub Actions', 'Circuit Breaker', 'IDOR', 'Transactions'],
  },
  {
    number: '04',
    title: 'Applied AI',
    description:
      'Practical AI features including RAG over notes, natural-language action routing, medical document analysis, and personalized recommendations. Treating retrieved content as untrusted and separating deterministic logic from model output.',
    tags: ['Gemini', 'RAG', 'Embeddings', 'Cosine Similarity', 'FCM'],
  },
]

export default function WhatILikeBuildingSection() {
  return (
    <section
      id="building"
      className="page-section scroll-mt-20 py-24 md:py-32 px-6 md:px-10"
      aria-labelledby="building-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="building-heading" eyebrow="Focus Areas" delay={0}>
          What I Like Building
        </SectionHeading>

        <ul className="mt-14 sm:mt-16 md:mt-20 border-t border-white/10">
          {ITEMS.map((item, i) => (
            <FadeIn key={item.number} delay={i * 0.06} y={20}>
              <li className="group py-8 sm:py-10 md:py-11 grid grid-cols-1 md:grid-cols-[88px_1fr] gap-4 md:gap-10 border-b border-white/10 hover:border-accent/35 transition-colors duration-200">
                <span className="font-display font-semibold leading-none text-accent/65 group-hover:text-accent transition-colors duration-200 text-3xl md:text-5xl">
                  {item.number}
                </span>

                <div className="flex flex-col gap-3.5">
                  <h3 className="font-display font-semibold tracking-tight text-ink text-xl sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-ink-soft max-w-[65ch]">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  )
}
