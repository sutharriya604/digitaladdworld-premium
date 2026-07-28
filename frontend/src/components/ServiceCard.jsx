import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function ServiceCard({ icon: Icon, title, description, points = [], delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-card transition-colors duration-300 hover:border-brand-blue/40"
      >
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-gradient shadow-glow transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          <Icon size={26} className="text-white" />
        </div>

        <h3 className="font-display text-xl font-semibold text-slate-900">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>

        {points.length > 0 && (
          <ul className="mt-5 space-y-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm text-slate-500">
                <span className="h-1 w-1 rounded-full bg-brand-blue" />
                {p}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-brand-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Learn more <ArrowUpRight size={15} />
        </div>
      </motion.div>
    </Reveal>
  )
}
