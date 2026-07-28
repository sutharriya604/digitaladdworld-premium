import { Target, Eye, Heart, Award, Rocket, Globe2 } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { SectionHeader, GlowBackdrop, GridOverlay } from '../components/UI.jsx'
import AnimatedCounter from '../components/AnimatedCounter.jsx'
import { TeamCard } from '../components/Cards.jsx'

const team = [
  { image: '/images/sandeep.jpg', name: 'Sandeep Sharma', role: 'Project Head' },
  { image: '/images/megha.jpg', name: 'Megha Pandya', role: 'Java Developer' },
  { image: '/images/kritika.jpg', name: 'Kritika Gupta', role: 'HR' },
  { image: '/images/akshya.jpg', name: 'Akshya Jain', role: 'Python Developer' },
  { image: '/images/shrishti.jpg', name: 'Shrishti Kumari', role: 'Backend Developer' },
  { image: '/images/ankit.jpg', name: 'Ankit Jaiswal', role: 'Full Stack Developer' },
]

const values = [
  {
    icon: Target,
    title: 'Our Commitment',
    text: 'We are dedicated to delivering excellence in everything we do. From concept to execution, we make sure our clients get solutions that truly reflect their vision, executed with precision, quality and creativity.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To become a global leader in digital transformation by combining innovation, sustainability and empowerment — helping businesses and individuals thrive through digital excellence.',
  },
  {
    icon: Heart,
    title: 'Our Promise',
    text: 'We don\u2019t just deliver technology. We deliver solutions that meet your needs, achieve your goals, and inspire progress — with transparency, reliability and dedication in every project.',
  },
]

const achievements = [
  { target: 1000, suffix: '+', label: 'Clients Served', icon: Award },
  { target: 1500, suffix: '+', label: 'Projects Completed', icon: Rocket },
  { target: 100, suffix: '%', label: 'Global Recognition', icon: Globe2 },
]

const whyUs = [
  { title: 'Innovative Solutions', text: 'We offer tailored solutions that meet the unique needs of our clients, ensuring measurable impact.' },
  { title: 'Expert Team', text: 'Our team of digital experts is passionate about delivering high-quality solutions with creativity and precision.' },
  { title: 'Global Reach', text: 'We\u2019ve worked with clients across the globe, showcasing our ability to adapt to diverse business needs.' },
]

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden pb-20 pt-20">
        <GlowBackdrop />
        <GridOverlay />
        <div className="container-xl text-center">
          <Reveal>
            <span className="eyebrow">About Us</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="section-heading mx-auto mt-6 max-w-3xl">
              Welcome to <span className="gradient-text">Digital AddWorld Tech</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Your trusted gateway to the world of innovation, growth and transformation. We are not
              just a service provider — we are your digital transformation partner, empowering
              businesses and individuals with smarter, greener, more impactful digital solutions.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <a href="/#contact" className="btn-primary mt-8 inline-flex">
              Let&rsquo;s Talk
            </a>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container-xl grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2 className="section-heading mt-5">
              Go Green, <span className="gradient-text">Go Digital</span>
            </h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              At Digital AddWorld Tech, we believe in delivering holistic digital solutions that
              combine creativity, technology and strategy. Our goal is to create experiences that
              don&rsquo;t just solve problems but open doors to new opportunities.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We help you implement your digital dreams, turning imagination into reality. Our work
              isn&rsquo;t limited to businesses — we also create value for individuals, pairing digital
              aspirations with comprehension, creativity and growth.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
            <img src="/images/about-hero.jpg" alt="Digital AddWorld Tech" className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-xl">
          <SectionHeader eyebrow="What drives us" title="Our Commitment, Vision & Promise" />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient">
                    <v.icon size={22} className="text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-slate-900">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-xl">
          <SectionHeader
            eyebrow="Our Achievements"
            title="Milestones we're proud of"
            description="Through our unique and innovative digital solutions, we've achieved remarkable milestones."
          />
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.08}>
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-card">
                  <a.icon size={24} className="mx-auto text-brand-blue" />
                  <div className="mt-4">
                    <AnimatedCounter target={a.target} suffix={a.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{a.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-xl">
          <SectionHeader eyebrow="The people" title="Meet Our Employees" description="The talented team behind every project we deliver." />
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {team.map((member, i) => (
              <TeamCard key={member.name} {...member} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-xl">
          <SectionHeader eyebrow="Why choose us" title="What sets DigitalAddWorld apart" />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-card transition-colors hover:border-brand-blue/40">
                  <h3 className="font-display text-lg font-semibold text-slate-900">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
