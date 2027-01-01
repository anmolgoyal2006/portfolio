import { ArrowUpRight } from 'lucide-react'
import AnimatedText from '../components/AnimatedText'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import PrimaryButton from '../components/PrimaryButton'
import OutlineButton from '../components/OutlineButton'

const ABOUT_TEXT =
  "I'm a third-year Computer Science Engineering student at Punjab Engineering College, Chandigarh. I enjoy understanding what happens behind a user interface: APIs, databases, authentication, background jobs, real-time communication, and the systems that keep applications consistent and correct."

const LANGUAGES = ['C++', 'JavaScript', 'TypeScript', 'Python', 'SQL']
const BACKEND = ['Node.js', 'Express', 'React', 'Next.js', 'MongoDB', 'PostgreSQL', 'MySQL']
const TOOLS = ['JWT', 'OAuth', 'Socket.io', 'Gemini', 'Jest', 'GitHub Actions']

export default function AboutSection() {
  return (
    <section
      id="about"
      className="page-section scroll-mt-20 relative py-24 md:py-32 px-6 md:px-10"
      aria-labelledby="about-heading"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading id="about-heading" eyebrow="Background" delay={0}>
          About Me
        </SectionHeading>

        <div className="mt-14 sm:mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left — bio + education */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <AnimatedText
              text={ABOUT_TEXT}
              className="font-normal leading-relaxed text-ink"
              style={{ fontSize: 'clamp(1.05rem, 1.7vw, 1.25rem)' }}
            />

            {/* Education card */}
            <FadeIn delay={0.18} y={18}>
              <div className="ix-card p-6">
                <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-2.5">
                  Education
                </p>
                <p className="text-ink font-display font-semibold text-lg leading-snug">
                  B.Tech in Computer Science Engineering
                </p>
                <p className="text-ink-soft text-sm mt-1">
                  Punjab Engineering College (PEC), Chandigarh
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  <span className="tech-chip">2024 – 2028</span>
                  <span className="tech-chip">CGPA 8.84 / 10</span>
                </div>
              </div>
            </FadeIn>

            {/* CTAs */}
            <FadeIn delay={0.26} y={14}>
              <div className="flex flex-wrap gap-3">
                <PrimaryButton href="#projects">View Projects</PrimaryButton>
                <OutlineButton
                  href="https://github.com/anmolgoyal2006"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                </OutlineButton>
              </div>
            </FadeIn>
          </div>

          {/* Right — core stack + DSA quick stat */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            <FadeIn delay={0.1} y={18}>
              <StackGroup label="Languages" items={LANGUAGES} />
            </FadeIn>
            <FadeIn delay={0.18} y={18}>
              <StackGroup label="Frameworks & Databases" items={BACKEND} />
            </FadeIn>
            <FadeIn delay={0.24} y={18}>
              <StackGroup label="Tools & Integrations" items={TOOLS} />
            </FadeIn>

            <FadeIn delay={0.32} y={14}>
              <div className="ix-card p-6 flex items-center gap-5">
                <span className="font-display font-semibold text-accent leading-none text-4xl sm:text-[2.75rem] flex-none">
                  600+
                </span>
                <div>
                  <p className="text-ink font-medium text-sm">
                    LeetCode Problems Solved
                  </p>
                  <p className="text-ink-soft text-xs mt-1 leading-relaxed">
                    DP · Graphs · Trees · Heaps · Sliding Window · Union-Find
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

function StackGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-ink-soft font-medium mb-3">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="tech-chip">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
