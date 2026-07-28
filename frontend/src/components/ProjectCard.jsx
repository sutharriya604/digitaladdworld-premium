import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function ProjectCard({ image, tag, title, summary, details, delay = 0 }) {
  const [open, setOpen] = useState(false)

  return (
    <Reveal delay={delay}>
      <div className="glass-card group h-full overflow-hidden transition-all duration-300 hover:border-brand-blue/40">
        <div className="flex h-44 items-center justify-center bg-slate-50 p-8">
          <img src={image} alt={title} className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" />
        </div>
        <div className="p-7">
          <span className="eyebrow !py-1">{tag}</span>
          <h3 className="mt-4 font-display text-xl font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{summary}</p>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{details}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setOpen((v) => !v)}
            className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue"
          >
            {open ? 'Show less' : 'Read more'}
            <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </Reveal>
  )
}
