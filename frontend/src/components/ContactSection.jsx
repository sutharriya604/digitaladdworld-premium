import { useState } from 'react'
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { SectionHeader } from './UI.jsx'
import { api } from '../lib/api.js'

const initialState = { name: '', email: '', message: '' }

export default function ContactSection() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })
    try {
      const res = await api.sendContact(form)
      setStatus({ state: 'success', message: res.message || 'Message sent — we will be in touch shortly.' })
      setForm(initialState)
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="container-xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something extraordinary"
          description="Tell us about your project — we usually reply within one business day."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="glass-card h-full space-y-8 p-8">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                  <Mail size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Email us</p>
                  <a href="mailto:hrteam@digitaladdworld.in" className="text-sm text-slate-600 hover:text-brand-blue">
                    hrteam@digitaladdworld.in
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                  <Phone size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Call us</p>
                  <p className="text-sm text-slate-600">Mon – Fri, 10am – 7pm IST</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Delhi Office</p>
                  <p className="text-sm text-slate-600">Shankar Garden, Vikaspuri, Delhi — 110018</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Jaipur Office</p>
                  <p className="text-sm text-slate-600">B Yojna, Radha Kunj, Mansarovar, Jaipur — 302020</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card space-y-6 p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <FloatingInput
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <FloatingInput
                  label="Your Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <FloatingInput
                label="Your Message"
                name="message"
                as="textarea"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" disabled={status.state === 'loading'} className="btn-primary w-full sm:w-auto">
                {status.state === 'loading' ? 'Sending…' : 'Send Message'}
                <Send size={16} />
              </button>

              {status.state === 'success' && (
                <p className="flex items-center gap-2 text-sm text-state-success">
                  <CheckCircle2 size={16} /> {status.message}
                </p>
              )}
              {status.state === 'error' && (
                <p className="flex items-center gap-2 text-sm text-state-error">
                  <AlertCircle size={16} /> {status.message}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function FloatingInput({ label, name, type = 'text', as = 'input', rows, value, onChange, required }) {
  const Tag = as
  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={rows}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        className="peer w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-4 pb-2.5 pt-5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-blue"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-4 text-sm text-slate-400 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand-blue peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  )
}
