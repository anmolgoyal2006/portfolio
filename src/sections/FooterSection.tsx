import ContactButton from '../components/ContactButton'
import FadeIn from '../components/FadeIn'

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
                 -mt-10 sm:-mt-12 md:-mt-14 relative z-20
                 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32
                 flex flex-col items-center text-center gap-10"
    >
      {/* Heading */}
      <FadeIn y={40}>
        <h2
          className="font-black uppercase leading-none tracking-tight text-[#0c0c0c]"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
        >
          Let&apos;s work
          <br />
          together
        </h2>
      </FadeIn>

      {/* Sub-line */}
      <FadeIn delay={0.15} y={20}>
        <p
          className="text-[#0c0c0c] font-light uppercase tracking-wide max-w-md"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1.15rem)', opacity: 0.6 }}
        >
          Have a project in mind? Reach out and let&apos;s create something
          incredible together.
        </p>
      </FadeIn>

      {/* CTA */}
      <FadeIn delay={0.3} y={20}>
        <a href="mailto:hello@anmolgoyal.com">
          <ContactButton />
        </a>
      </FadeIn>

      {/* Bottom rule */}
      <div className="w-full mt-10 pt-8 border-t border-[#0c0c0c]/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span
          className="font-medium uppercase tracking-widest text-[#0c0c0c]"
          style={{ fontSize: 'clamp(0.75rem, 1.2vw, 0.95rem)' }}
        >
          © {new Date().getFullYear()} Anmol Goyal
        </span>
        <span
          className="font-light text-[#0c0c0c]"
          style={{ fontSize: 'clamp(0.7rem, 1vw, 0.85rem)', opacity: 0.5 }}
        >
          3D Creator &amp; Designer
        </span>
      </div>
    </footer>
  )
}
