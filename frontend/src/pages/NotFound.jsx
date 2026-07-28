import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { GlowBackdrop } from '../components/UI.jsx'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-20 text-center">
      <GlowBackdrop />
      <Reveal>
        <p className="font-display text-8xl font-bold gradient-text">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-2 text-slate-500">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          <ArrowLeft size={17} /> Back to Home
        </Link>
      </Reveal>
    </section>
  )
}
