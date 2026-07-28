import { Code2, TrendingUp, PenTool, MapPin, Clock, ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { SectionHeader, GlowBackdrop, GridOverlay } from '../components/UI.jsx'

const openings = [
  {
    icon: Code2,
    title: 'Front-End Developer',
    location: 'Remote / Office',
    type: 'Full-Time',
    bullets: [
      'Build responsive, interactive web applications',
      'Partner with designers to implement UI/UX',
      'Optimize performance and cross-browser compatibility',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing Specialist',
    location: 'Remote / Office',
    type: 'Full-Time',
    bullets: [
      'Manage social media campaigns and advertising',
      'Run SEO and SEM optimization',
      'Analyze marketing metrics to improve ROI',
    ],
  },
  {
    icon: PenTool,
    title: 'UI/UX Designer',
    location: 'Remote / Office',
    type: 'Full-Time',
    bullets: [
      'Design user-friendly, visually appealing interfaces',
      'Create wireframes, prototypes and mockups',
      'Collaborate closely with developers on implementation',
    ],
  },
]

const perks = [
  'Remote-first, flexible hours',
  'Senior mentorship on every project',
  'Learning & certification budget',
  'Health coverage',
  'Performance bonuses',
  'Real ownership from day one',
]

export default function Career() {
  return (
    <div>
      <section className="relative overflow-hidden pb-16 pt-20">
        <GlowBackdrop />
        <GridOverlay />
        <div className="container-xl text-center">
          <Reveal>
            <span className="eyebrow">Careers</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="section-heading mx-auto mt-6 max-w-3xl">
              Build your career at <span className="gradient-text">DigitalAddWorld</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              We're always looking for talented, curious people. Explore our current openings below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-xl grid grid-cols-1 gap-6 lg:grid-cols-3">
          {openings.map((job, i) => (
            <Reveal key={job.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-card transition-colors hover:border-brand-blue/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient">
                  <job.icon size={22} className="text-white" />
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-slate-900">{job.title}</h3>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {job.type}
                  </span>
                </div>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a href="mailto:hrteam@digitaladdworld.in" className="btn-secondary mt-7 !py-2.5 text-sm">
                  Apply Now <ArrowRight size={15} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <GlowBackdrop />
        <div className="container-xl">
          <SectionHeader eyebrow="Life here" title="Why people choose to grow with us" />
          <Reveal delay={0.1} className="mx-auto mt-14 max-w-3xl">
            <div className="glass-card grid grid-cols-1 gap-4 p-8 sm:grid-cols-2">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                  {perk}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
