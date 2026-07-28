import Reveal from './Reveal.jsx'

export function SectionHeader({ eyebrow, title, description, center = true }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 className="section-heading mt-4">{title}</h2>
      {description && <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>}
    </Reveal>
  )
}

export function GlowBackdrop({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="absolute left-1/4 top-0 h-[420px] w-[420px] rounded-full bg-brand-purple/10 blur-[120px] animate-float" />
      <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-brand-blue/10 blur-[120px] animate-float-delay" />
      <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-brand-green/10 blur-[110px] animate-float" />
    </div>
  )
}

export function GridOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
      style={{
        backgroundImage:
          'linear-gradient(to right, #29145c 1px, transparent 1px), linear-gradient(to bottom, #29145c 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    />
  )
}
