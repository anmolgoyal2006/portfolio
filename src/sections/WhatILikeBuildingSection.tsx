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
      'APIs, authentication, authorization, background jobs and server-side logic. I care about clean route→middleware→controller→service layering, input validation at boundaries, and making the server the source of truth.',
    tags: ['REST APIs', 'Express', 'JWT', 'OAuth', 'node-cron', 'RBAC'],
  },
  {
    number: '02',
    title: 'Real-Time Applications',
    description:
      'Matchmaking, live state synchronization, multiplayer systems and real-time updates. Server-authoritative design, Socket.io namespaces, reconnect handling and keeping shared state consistent under concurrent writes.',
    tags: ['Socket.io', 'Matchmaking', 'ELO', 'MongoDB Transactions', 'State Sync'],
  },
  {
    number: '03',
    title: 'Reliable Systems',
    description:
      'Correctness, transactions, validation, security hardening and fault handling. Fixing IDOR, mass-assignment and SSRF. Writing regression tests for every security fix. Building circuit breakers for resilient external integrations.',
    tags: ['Jest', 'GitHub Actions', 'Circuit Breaker', 'IDOR', 'Transactions'],
  },
  {
    number: '04',
    title: 'Applied AI',
    description:
      'Practical AI features — RAG over notes, natural-language action routing, medical document analysis and personalized recommendations. Treating retrieved content as untrusted. Keeping deterministic logic separate from model output.',
    tags: ['Gemini', 'RAG', 'Embeddings', 'Cosine Similarity', 'FCM'],
  },
]

export default function WhatILikeBuildingSection() {
  return (
    <section
      id="building"
      className="py-24 sm:py-32 md:py-40 px-6 md:px-10"
      style={{ backgroundColor: 'rgba(12,12,12,0.5)', backdropFilter: 'blur(6px)' }}
      aria-labelledby="building-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="building-heading" delay={0}>
          What I Like Building
        </SectionHeading>

        <ul className="mt-16 sm:mt-20 md:mt-24">
          {ITEMS.map((item, i) => (
            <FadeIn key={item.number} delay={i * 0.08} y={24}>
              <li
                className="group py-8 sm:py-10 md:py-12 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-12
                           border-b transition-colors duration-200"
                style={{ borderColor: 'rgba(215,226,234,0.09)' }}
              >
                {/* Number */}
                <span
                  className="font-black leading-none text-[#D7E2EA]/12
                             group-hover:text-[#D7E2EA]/20 transition-colors duration-300
                             hidden md:block"
                  style={{ fontSize: 'clamp(3rem, 7vw, 100px)', minWidth: '1.2em' }}
                >
                  {item.number}
                </span>

                {/* Content */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    {/* Mobile number */}
                    <span
                      className="font-black leading-none text-[#D7E2EA]/20 md:hidden"
                      style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)' }}
                    >
                      {item.number}
                    </span>
                    <h3
                      className="font-bold uppercase tracking-tight text-[#D7E2EA]
                                 group-hover:text-white transition-colors duration-200"
                      style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.75rem)' }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    className="font-light leading-relaxed text-[#D7E2EA]/55
                               group-hover:text-[#D7E2EA]/70 transition-colors duration-200 max-w-2xl"
                    style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1.05rem)' }}
                  >
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium
                                   uppercase tracking-wide border"
                        style={{
                          borderColor: 'rgba(139,167,184,0.2)',
                          color: 'rgba(139,167,184,0.65)',
                          background: 'rgba(139,167,184,0.05)',
                        }}
                      >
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
