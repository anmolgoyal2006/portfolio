import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'

interface SkillGroup {
  label: string
  items: string[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['C++', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'OAuth', 'Socket.io'],
  },
  {
    label: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    label: 'AI & Computer Vision',
    items: ['Gemini', 'RAG', 'Embeddings', 'YOLOv8', 'OSNet', 'ArcFace', 'KPR'],
  },
  {
    label: 'Testing & DevOps',
    items: ['Jest', 'GitHub Actions', 'CI/CD', 'Vercel', 'Render'],
  },
]

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-32 md:py-40 px-6 md:px-10"
      style={{
        backgroundColor: 'rgba(15,21,24,0.5)',
        backdropFilter: 'blur(6px)',
        borderTop: '1px solid rgba(215,226,234,0.06)',
        borderBottom: '1px solid rgba(215,226,234,0.06)',
      }}
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="skills-heading" variant="gradient" delay={0}>
          Skills
        </SectionHeading>

        <p className="text-center text-[#D7E2EA]/40 text-sm mt-4 mb-16 sm:mb-20 md:mb-24 font-light tracking-wide">
          Technologies I&apos;ve worked with
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SKILL_GROUPS.map((group, i) => (
            <FadeIn key={group.label} delay={i * 0.07} y={24}>
              <div
                className="rounded-2xl p-6 sm:p-7 h-full flex flex-col gap-4
                           border transition-all duration-300
                           hover:border-[rgba(215,226,234,0.18)]"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  borderColor: 'rgba(215,226,234,0.08)',
                }}
              >
                {/* Group label */}
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/35 font-semibold">
                  {group.label}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium
                                 text-[#D7E2EA]/70 hover:text-[#D7E2EA]
                                 border transition-all duration-200
                                 hover:border-[rgba(215,226,234,0.25)]
                                 hover:bg-[rgba(215,226,234,0.07)]"
                      style={{
                        borderColor: 'rgba(215,226,234,0.10)',
                        background: 'rgba(215,226,234,0.03)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Footnote */}
        <FadeIn delay={0.5} y={12}>
          <p className="text-center text-[#D7E2EA]/25 text-xs mt-10 sm:mt-14 font-light tracking-wide">
            Applied across StudentAI, TRACE, Cricket Clash and Sahara
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
