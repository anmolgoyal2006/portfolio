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
      className="page-section py-24 md:py-32 px-6 md:px-8 border-y border-ink/10"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="skills-heading" variant="gradient" delay={0}>
          Skills
        </SectionHeading>

        <p className="text-center text-[#ECEAF4]/40 text-sm mt-4 mb-16 sm:mb-20 md:mb-24 font-light tracking-wide">
          Technologies I&apos;ve worked with
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SKILL_GROUPS.map((group, i) => (
            <FadeIn key={group.label} delay={i * 0.07} y={24}>
              <div
                className="ix-card p-6 sm:p-8 h-full flex flex-col gap-4"
              >
                {/* Group label */}
                <p className="text-xs uppercase tracking-widest text-[#ECEAF4]/35 font-semibold">
                  {group.label}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium
                                 text-[#ECEAF4]/70 hover:text-[#ECEAF4]
                                 border transition-all duration-200
                                 hover:border-[rgba(236,234,244,0.25)]
                                 hover:bg-[rgba(236,234,244,0.07)]"
                      style={{
                        borderColor: 'rgba(236,234,244,0.10)',
                        background: 'rgba(236,234,244,0.03)',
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
          <p className="text-center text-[#ECEAF4]/25 text-xs mt-10 sm:mt-14 font-light tracking-wide">
            Applied across StudentAI, TRACE, Cricket Clash and Sahara
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
