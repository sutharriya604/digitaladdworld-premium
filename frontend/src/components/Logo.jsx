export default function Logo({ className = '', light = true }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img src="/logo.png" alt="DigitalAddWorld logo" className="h-10 w-auto sm:h-11" />
      <span className={`font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        DigitalAddWorld
      </span>
    </div>
  )
}
