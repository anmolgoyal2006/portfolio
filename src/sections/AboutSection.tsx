import AnimatedText from '../components/AnimatedText'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import PrimaryButton from '../components/PrimaryButton'
import OutlineButton from '../components/OutlineButton'

const ABOUT_TEXT =
  "I'm a third-year Computer Science Engineering student at Punjab Engineering College, Chandigarh. I enjoy understanding what happens behind a user interface — APIs, databases, authentication, background jobs, real-time communication, and the systems that keep applications consistent and correct."

const LANGUAGES = ['C++', 'JavaScript', 'TypeScript', 'Python', 'SQL']
const BACKEND   = ['Node.js', 'Express', 'React', 'Next.js', 'MongoDB', 'PostgreSQL', 'MySQL']
const TOOLS     = ['JWT', 'OAuth', 'Socket.io', 'Gemini', 'Jest', 'GitHub Actions']

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 md:py-40 px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: 'rgba(12,12,12,0.5)', backdropFilter: 'blur(6px)' }}
      aria-labelledby="about-heading"
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139,167,184,0.05) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <SectionHeading id="about-heading" delay={0}>
          About me
        </SectionHeading>

        <div className="mt-16 sm:mt-20 md:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — animated bio text */}
          <div className="flex flex-col gap-8">
            <AnimatedText
              text={ABOUT_TEXT}
              className="font-light leading-relaxed text-[#D7E2EA]/75"
              style={{ fontSize: 'clamp(1.05rem, 1.9vw, 1.3rem)' }}
            />

            {/* Education card */}
            <FadeIn delay={0.2} y={20}>
              <div
                className="rounded-2xl p-5 sm:p-6 border"
                style={{
                  background: 'rgba(139,167,184,0.04)',
                  borderColor: 'rgba(215,226,234,0.09)',
                }}
              >
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/35 font-medium mb-3">
                  Education
                </p>
                <p className="text-[#D7E2EA] font-semibold text-base sm:text-lg leading-snug">
                  B.Tech — Computer Science Engineering
                </p>
                <p className="text-[#D7E2EA]/55 text-sm mt-1">
                  Punjab Engineering College (PEC), Chandigarh
                </p>
                <div className="flex gap-4 mt-3">
                  <span className="text-xs text-[#D7E2EA]/40 uppercase tracking-wide">
                    2024–2028
                  </span>
                  <span className="text-xs text-[#D7E2EA]/40 uppercase tracking-wide">
                    CGPA 8.84 / 10
                  </span>
                </div>
              </div>
            </FadeIn>

            {/* CTAs */}
            <FadeIn delay={0.3} y={16}>
              <div className="flex flex-wrap gap-3">
                <PrimaryButton href="#projects">View Projects</PrimaryButton>
                <OutlineButton
                  href="https://github.com/anmolgoyal2006"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </OutlineButton>
              </div>
            </FadeIn>
          </div>

          {/* Right — tech stack */}
          <div className="flex flex-col gap-8">
            <FadeIn delay={0.1} y={20}>
              <StackGroup label="Languages" items={LANGUAGES} />
            </FadeIn>
            <FadeIn delay={0.2} y={20}>
              <StackGroup label="Frameworks & Databases" items={BACKEND} />
            </FadeIn>
            <FadeIn delay={0.3} y={20}>
              <StackGroup label="Tools & Integrations" items={TOOLS} />
            </FadeIn>

            {/* DSA quick-stat */}
            <FadeIn delay={0.4} y={16}>
              <div
                className="rounded-2xl p-5 sm:p-6 border flex items-center gap-5"
                style={{
                  background: 'rgba(139,167,184,0.04)',
                  borderColor: 'rgba(215,226,234,0.09)',
                }}
              >
                <span
                  className="font-black text-[#D7E2EA] leading-none flex-none"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                >
                  600+
                </span>
                <div>
                  <p className="text-[#D7E2EA] font-medium text-sm">
                    LeetCode Problems Solved
                  </p>
                  <p className="text-[#D7E2EA]/40 text-xs mt-0.5">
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

/* ── Inline sub-component ─────────────────────────────────────── */
function StackGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/35 font-medium mb-3">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-3 py-1 rounded-full text-xs font-medium border
                       text-[#D7E2EA]/65 hover:text-[#D7E2EA] transition-colors duration-200"
            style={{
              borderColor: 'rgba(215,226,234,0.13)',
              background: 'rgba(215,226,234,0.04)',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
