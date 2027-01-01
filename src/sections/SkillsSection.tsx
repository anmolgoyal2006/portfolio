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
      className="page-section scroll-mt-20 py-24 md:py-32 px-6 md:px-10 border-y border-white/10"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="skills-heading" eyebrow="Technical Stack" delay={0}>
          Skills
        </SectionHeading>

        <p className="text-center text-ink-soft text-body mt-4 mb-14 sm:mb-16 md:mb-20">
          Technologies I use to design, build, test, and ship software.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SKILL_GROUPS.map((group, i) => (
            <FadeIn key={group.label} delay={i * 0.05} y={20}>
              <div className="ix-card p-6 sm:p-7 h-full flex flex-col gap-4">
                <p className="text-xs uppercase tracking-[0.14em] text-accent font-semibold">
                  {group.label}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3} y={12}>
          <p className="text-center text-ink-mute text-xs mt-10 sm:mt-12 tracking-wide">
            Applied across StudentAI, TRACE, Cricket Clash, and Sahara
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
