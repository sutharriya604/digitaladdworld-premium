import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { User, Mail, Lock, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { GlowBackdrop, GridOverlay } from '../components/UI.jsx'
import { auth, db } from '../lib/firebase.js'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })

    const name = form.name.trim()
    const email = form.email.trim().toLowerCase()

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, form.password)
      await setDoc(doc(db, 'users', cred.user.uid), {
        name,
        email,
        createdAt: new Date().toISOString(),
      })
      setStatus({ state: 'success', message: 'Registration successful! Redirecting to login…' })
      setTimeout(() => navigate('/login'), 1000)
    } catch (err) {
      let message = err.message
      if (err.code === 'auth/email-already-in-use') message = 'This email is already registered!'
      else if (err.code === 'auth/invalid-email') message = 'Invalid email!'
      else if (err.code === 'auth/weak-password') message = 'Password must be at least 6 characters!'
      setStatus({ state: 'error', message })
    }
  }

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-20">
      <GlowBackdrop />
      <GridOverlay />
      <div className="container-xl">
        <Reveal className="mx-auto w-full max-w-md">
          <div className="glass-card p-8 sm:p-10">
            <span className="eyebrow">Join us</span>
            <h1 className="mt-5 font-display text-3xl font-semibold text-slate-900">Create your account</h1>
            <p className="mt-2 text-sm text-slate-500">Start your project with DigitalAddWorld.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="relative">
                <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-blue"
                />
              </div>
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
                  placeholder="Password (min. 6 characters)"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-blue"
                />
              </div>

              <button type="submit" disabled={status.state === 'loading'} className="btn-primary w-full">
                {status.state === 'loading' ? 'Creating account…' : 'Register'}
                <ArrowRight size={17} />
              </button>

              {status.state === 'error' && (
                <p className="flex items-center gap-2 text-sm text-state-error">
                  <AlertCircle size={15} /> {status.message}
                </p>
              )}
              {status.state === 'success' && (
                <p className="flex items-center gap-2 text-sm text-state-success">
                  <CheckCircle2 size={15} /> {status.message}
                </p>
              )}
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-brand-blue">
                Login
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
