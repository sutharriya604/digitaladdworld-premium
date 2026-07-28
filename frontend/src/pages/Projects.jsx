import Reveal from '../components/Reveal.jsx'
import { SectionHeader, GlowBackdrop, GridOverlay } from '../components/UI.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ContactSection from '../components/ContactSection.jsx'

const projects = [
  {
    image: '/images/project-ewallet.png',
    tag: 'FinTech',
    title: 'E-Wallet',
    summary: 'A secure, fast digital payment platform enabling cashless transactions at scale.',
    details:
      'Wallet-to-wallet transfers, bill payments and instant recharges sit alongside biometric login, encryption and two-factor authentication. AI-driven expense analytics and loyalty rewards keep users engaged, while the web portal and mobile app let people schedule recurring payments effortlessly.',
  },
  {
    image: '/images/project-estore.png',
    tag: 'E-Commerce',
    title: 'E-Store',
    summary: 'Hyperlocal delivery for electronics, groceries and daily essentials within a 3 km radius.',
    details:
      'A smart recommendation engine surfaces trending products and relevant deals, backed by flash sales, bundled offers and inventory alerts. Customers can save favourites, track orders in real time, and earn loyalty points on every purchase.',
  },
  {
    image: '/images/project-eskillgame.png',
    tag: 'Gaming',
    title: 'E-Skill Game',
    summary: 'A skill-based gaming platform with tournaments, leaderboards and real rewards.',
    details:
      'Real-time multiplayer lets users compete with friends and players worldwide, across puzzle, quiz, strategy and multiplayer categories. Achievements, badges and seasonal events keep the community engaged, with secure in-game purchases and daily challenges built in.',
  },
]

export default function Projects() {
  return (
    <div>
      <section className="relative overflow-hidden pb-16 pt-20">
        <GlowBackdrop />
        <GridOverlay />
        <div className="container-xl text-center">
          <Reveal>
            <span className="eyebrow">Our Work</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="section-heading mx-auto mt-6 max-w-3xl">
              Products we've helped bring to <span className="gradient-text">life</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              A selection of platforms we've designed, built and scaled alongside our clients.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} {...p} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-xl">
          <SectionHeader
            eyebrow="Have an idea?"
            title="Let's design your next product together"
            description="Every project on this page started as a single conversation. Yours can too."
          />
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
