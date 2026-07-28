import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { GlowBackdrop, GridOverlay } from '../components/UI.jsx'
import { auth } from '../lib/firebase.js'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })
    try {
      const cred = await signInWithEmailAndPassword(auth, form.email, form.password)
      setStatus({ state: 'success', message: `Welcome back, ${cred.user.displayName || cred.user.email}!` })
      setTimeout(() => navigate('/'), 800)
    } catch (err) {
      setStatus({ state: 'error', message: err.message.replace('Firebase: ', '') })
    }
  }

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-20">
      <GlowBackdrop />
      <GridOverlay />
      <div className="container-xl">
        <Reveal className="mx-auto w-full max-w-md">
          <div className="glass-card p-8 sm:p-10">
            <span className="eyebrow">Welcome back</span>
            <h1 className="mt-5 font-display text-3xl font-semibold text-slate-900">Log in to your account</h1>
            <p className="mt-2 text-sm text-slate-500">Access your dashboard and project updates.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="relative">
                <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-blue"
                />
              </div>
              <div className="relative">
                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-blue"
                />
              </div>

              <button type="submit" disabled={status.state === 'loading'} className="btn-primary w-full">
                {status.state === 'loading' ? 'Logging in…' : 'Log In'}
                <ArrowRight size={17} />
              </button>

              {status.state === 'error' && (
                <p className="flex items-center gap-2 text-sm text-state-error">
                  <AlertCircle size={15} /> {status.message}
                </p>
              )}
              {status.state === 'success' && <p className="text-sm text-state-success">{status.message}</p>}
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-brand-blue">
                Register
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
