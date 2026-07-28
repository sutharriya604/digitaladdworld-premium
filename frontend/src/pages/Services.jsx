import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Code2, Smartphone, TrendingUp, Check } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { SectionHeader, GlowBackdrop, GridOverlay } from '../components/UI.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ContactSection from '../components/ContactSection.jsx'

const tabs = [
  {
    id: 'design',
    label: 'Web Design',
    icon: Palette,
    items: [
      'HTML5', 'CSS3 (Flexbox & Grid)', 'JavaScript (ES6+)', 'Responsive UI',
      'Tailwind CSS', 'SASS / SCSS', 'Material UI', 'Adobe XD', 'Figma',
      'Wireframing', 'UI/UX Principles', 'Cross-browser Compatibility',
      'Accessibility Standards', 'SEO-friendly Design',
    ],
  },
  {
    id: 'development',
    label: 'Web Development',
    icon: Code2,
    items: [
      'React', 'Next.js', 'Vue.js', 'Node.js', 'Express.js', 'MongoDB',
      'PostgreSQL', 'GraphQL', 'REST APIs', 'TypeScript', 'Laravel',
      'Django', 'JWT Auth', 'Socket.IO', 'Microservices', 'CI/CD Pipelines',
    ],
  },
  {
    id: 'app',
    label: 'App Development',
    icon: Smartphone,
    items: [
      'Android (Kotlin)', 'iOS (Swift)', 'Flutter', 'React Native',
      'Firebase Integration', 'Push Notifications', 'App Store Deployment',
      'Play Store Deployment', 'MVVM Architecture', 'AR/VR Apps',
      'Payment Gateway Integration', 'Background Services',
    ],
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    icon: TrendingUp,
    items: [
      'SEO (On-page / Off-page)', 'Technical SEO', 'Keyword Research',
      'Google Analytics', 'Social Media Marketing', 'Google & Meta Ads',
      'Email Marketing', 'Content Marketing', 'Video Marketing',
      'Influencer Marketing', 'Conversion Optimization', 'PPC Campaigns',
    ],
  },
]

const packages = [
  {
    icon: Palette,
    title: 'Brand & Web Design',
    description: 'A complete visual identity and interface system that gives your brand a strong first impression.',
    points: ['Design systems & UI kits', 'High-fidelity prototypes', 'Design QA & handoff'],
  },
  {
    icon: Code2,
    title: 'Product Engineering',
    description: 'Production-grade builds on modern stacks, engineered to scale with your business.',
    points: ['React / Next.js apps', 'API & backend architecture', 'Performance optimization'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Experiences',
    description: 'Cross-platform apps that feel native, ship fast, and stay easy to maintain.',
    points: ['iOS & Android', 'React Native / Flutter', 'App store optimization'],
  },
  {
    icon: TrendingUp,
    title: 'Growth & Marketing',
    description: 'Full-funnel performance marketing designed around a single metric: revenue.',
    points: ['SEO & content strategy', 'Paid acquisition', 'Analytics & reporting'],
  },
]

export default function Services() {
  const [active, setActive] = useState(tabs[0].id)
  const current = tabs.find((t) => t.id === active)

  return (
    <div>
      <section className="relative overflow-hidden pb-16 pt-20">
        <GlowBackdrop />
        <GridOverlay />
        <div className="container-xl text-center">
          <Reveal>
            <span className="eyebrow">Our Services</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="section-heading mx-auto mt-6 max-w-3xl">
              Every capability your brand needs to <span className="gradient-text">compete and grow</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Design, engineering and growth — delivered by one team that owns the outcome end to end.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-xl grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p, i) => (
            <ServiceCard key={p.title} {...p} delay={i * 0.06} />
          ))}
        </div>
      </section>

      {/* Interactive tech explorer */}
      <section className="py-20">
        <div className="container-xl">
          <SectionHeader
            eyebrow="Our toolkit"
            title="A closer look at what we work with"
            description="Explore the technologies and disciplines behind each service line."
          />

          <Reveal delay={0.1} className="mt-14">
            <div className="glass-card overflow-hidden p-3 sm:p-4">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 p-2 pb-4 sm:p-3">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActive(tab.id)}
                    className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                      active === tab.id ? 'text-white' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {active === tab.id && (
                      <motion.span
                        layoutId="tab-pill"
                        className="absolute inset-0 rounded-full bg-brand-gradient"
                        transition={{ type: 'spring', duration: 0.5 }}
                      />
                    )}
                    <tab.icon size={16} className="relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {current.items.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Check size={15} className="shrink-0 text-brand-blue" />
                        {item}
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
