import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft, ChevronRight, Users, Briefcase, UserCheck, Star,
  Palette, Code2, Smartphone, TrendingUp, ArrowRight, ShieldCheck,
  Rocket, HeartHandshake, Search, Send,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { SectionHeader } from '../components/UI.jsx'
import AnimatedCounter from '../components/AnimatedCounter.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { ProcessStep } from '../components/Cards.jsx'
import ContactSection from '../components/ContactSection.jsx'

const slides = ['/images/hero-1.jpg', '/images/hero-2.jpg', '/images/hero-3.jpg', '/images/hero-4.jpg', '/images/hero-5.jpg']

const stats = [
  { target: 99, suffix: '+', label: 'Happy Customers', icon: UserCheck },
  { target: 25, suffix: '+', label: 'Successful Businesses', icon: Briefcase },
  { target: 120, suffix: '+', label: 'Total Clients', icon: Users },
  { target: 5, suffix: '', label: 'Star Reviews', icon: Star, isRating: true },
]

const services = [
  {
    icon: Palette,
    title: 'Web Design',
    description: 'Clean, modern interfaces designed around your users, your brand, and your goals.',
    points: ['UI/UX Design', 'Graphic Design', 'Logo Design'],
  },
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Fast, secure, scalable websites and web apps built on modern frameworks.',
    points: ['React & Node.js', 'Laravel & PHP', 'Java Development'],
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Native-feeling mobile apps for iOS and Android that your users love.',
    points: ['iOS & Android', 'React Native', 'Hybrid Apps'],
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Performance-driven campaigns across SEO, social and paid — built for ROI.',
    points: ['SEO & SEM', 'Social Media', 'Paid Ads'],
  },
]

const whyChooseUs = [
  { icon: Rocket, title: 'Innovative Solutions', text: 'Tailored strategy for every client, engineered for real, measurable growth.' },
  { icon: Users, title: 'Expert Team', text: 'Passionate designers, developers and marketers behind every project.' },
  { icon: HeartHandshake, title: 'Client First', text: 'Transparent communication and honest timelines, from kickoff to launch.' },
  { icon: ShieldCheck, title: 'Reliable Delivery', text: 'Secure, tested, production-ready work — every single time.' },
]

function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [])

  const next = () => setCurrent((c) => (c + 1) % slides.length)
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)

  return (
    <section id="home" className="relative h-[560px] w-full overflow-hidden sm:h-[640px]">
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[current]})` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-brand-indigo/60" />

      <div className="relative flex h-full items-center justify-center px-6 text-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
              Digital Marketing &amp; Technology Agency
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-4xl font-bold text-white drop-shadow sm:text-5xl lg:text-6xl">
              DigitalAddWorld
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 text-lg font-medium text-white/95 sm:text-xl">
              Your Powerhouse of Digital Marketing Solutions
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              We help businesses grow with smart digital marketing solutions — design, development
              and growth, all under one roof.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="btn-primary">
                Get In Touch <ArrowRight size={18} />
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
              >
                Our Services
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/30"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/30"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div>
      <HeroSlider />

      {/* STATISTICS */}
      <section className="relative -mt-12 pb-8">
        <div className="container-xl">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient">
                    <s.icon size={20} className="text-white" />
                  </div>
                  {s.isRating ? (
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-display text-4xl font-bold text-brand-blue sm:text-5xl">5.0</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, star) => (
                          <Star key={star} size={13} className="fill-brand-blue text-brand-blue" />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <AnimatedCounter target={s.target} suffix={s.suffix} />
                  )}
                  <p className="mt-2 text-sm text-slate-600">{s.label}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WE GROW YOUR BUSINESS */}
      <section className="py-20">
        <div className="container-xl grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Why DigitalAddWorld</span>
            <h2 className="section-heading mt-5">
              We don&rsquo;t just build websites —<br />
              <span className="gradient-text">we grow your business.</span>
            </h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              Every project starts with one question: what will actually move your business forward?
              From the first wireframe to the final line of code, our team combines design,
              engineering and marketing so your website becomes a growth engine — not just a
              brochure.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Strategy-first approach, not just pretty pixels',
                'Dedicated team from discovery to launch',
                'Built to convert visitors into real customers',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary mt-8 inline-flex">
              More About Us <ArrowRight size={17} />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
            <img src="/images/about-hero.jpg" alt="DigitalAddWorld team at work" className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="bg-slate-50 py-20">
        <div className="container-xl">
          <SectionHeader
            eyebrow="What we do"
            title="Everything your business needs to grow online"
            description="From first sketch to a fully-grown digital presence — explore what we can build for you."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 0.06} />
            ))}
          </div>
          <Reveal delay={0.2} className="mt-12 text-center">
            <Link to="/services" className="btn-secondary inline-flex">
              Explore All Services <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="container-xl">
          <SectionHeader eyebrow="Why choose us" title="What sets DigitalAddWorld apart" />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition-colors hover:border-brand-blue/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient">
                    <w.icon size={20} className="text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-slate-900">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-50 py-20">
        <div className="container-xl grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="How we work"
              title="A simple, transparent process"
              description="No surprises — just a clear path from your idea to a live, working product."
              center={false}
            />
          </div>
          <div>
            <ProcessStep icon={Search} number="01" title="Discover" description="We learn your business, your audience, and your goals before touching a single pixel." />
            <ProcessStep number="02" title="Design" description="Wireframes and visual design you review and approve at every step." delay={0.06} />
            <ProcessStep number="03" title="Develop" description="Clean, tested code built on modern, scalable technology." delay={0.12} />
            <ProcessStep number="04" title="Deliver" description="Launch, support, and a partner who sticks around after go-live." delay={0.18} />
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20">
        <div className="container-xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-16 text-center shadow-glow sm:px-16">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/20 blur-3xl"
              />
              <h2 className="relative font-display text-2xl font-bold text-white sm:text-4xl">
                Ready to grow your business with us?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-white/85">
                Tell us about your project — our team usually replies within one business day.
              </p>
              <a
                href="#contact"
                className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-brand-indigo transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Let&rsquo;s Talk <Send size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
