import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Check, ChevronDown } from 'lucide-react'
import Reveal from './Reveal.jsx'

export function TestimonialCard({ quote, name, role, rating = 5, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="glass-card flex h-full flex-col p-7">
        <div className="mb-4 flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={15} className="fill-brand-blue text-brand-blue" />
          ))}
        </div>
        <p className="flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{quote}&rdquo;</p>
        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient font-display text-sm font-bold text-white">
            {name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{name}</p>
            <p className="text-xs text-slate-500">{role}</p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function PricingCard({ plan, price, period, description, features, featured = false, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div
        className={`relative flex h-full flex-col rounded-2xl border p-8 ${
          featured
            ? 'border-transparent bg-brand-gradient shadow-glow text-white'
            : 'border-slate-200 bg-white shadow-card'
        }`}
      >
        {featured && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-indigo">
            Most Popular
          </span>
        )}
        <h3 className={`font-display text-lg font-semibold ${featured ? 'text-white' : 'text-slate-900'}`}>{plan}</h3>
        <p className={`mt-1 text-sm ${featured ? 'text-white/80' : 'text-slate-500'}`}>{description}</p>
        <div className="mt-6 flex items-baseline gap-1">
          <span className={`font-display text-4xl font-bold ${featured ? 'text-white' : 'text-slate-900'}`}>{price}</span>
          <span className={featured ? 'text-white/70' : 'text-slate-400'}>/{period}</span>
        </div>
        <ul className="mt-7 flex-1 space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm">
              <Check size={16} className={`mt-0.5 shrink-0 ${featured ? 'text-white' : 'text-brand-blue'}`} />
              <span className={featured ? 'text-white/90' : 'text-slate-600'}>{f}</span>
            </li>
          ))}
        </ul>
        <button
          className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-all duration-300 ${
            featured
              ? 'bg-white text-brand-indigo hover:-translate-y-0.5'
              : 'border border-slate-300 text-slate-800 hover:border-brand-blue hover:text-brand-blue hover:-translate-y-0.5'
          }`}
        >
          Choose {plan}
        </button>
      </div>
    </Reveal>
  )
}

export function FAQItem({ question, answer, delay = 0 }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal delay={delay}>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="font-medium text-slate-900">{question}</span>
          <ChevronDown
            size={18}
            className={`shrink-0 text-brand-blue transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export function TeamCard({ image, name, role, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="group text-center">
        <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full border border-slate-200 shadow-card">
          <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        </div>
        <h4 className="mt-4 font-display text-base font-semibold text-slate-900">{name}</h4>
        <p className="text-sm text-slate-500">{role}</p>
      </div>
    </Reveal>
  )
}

export function ProcessStep({ number, title, description, icon: Icon, delay = 0 }) {
  return (
    <Reveal delay={delay} className="relative">
      <div className="flex gap-5">
        <div className="flex flex-col items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-display text-lg font-bold text-white shadow-glow">
            {Icon ? <Icon size={20} /> : number}
          </div>
          <div className="mt-2 h-full w-px flex-1 bg-gradient-to-b from-slate-300 to-transparent" />
        </div>
        <div className="pb-12">
          <h4 className="font-display text-lg font-semibold text-slate-900">{title}</h4>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </Reveal>
  )
}
