import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Facebook, Instagram, Linkedin, Twitter, Mail, MapPin, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/career', label: 'Careers' },
]

const services = [
  'Web Design',
  'Web Development',
  'App Development',
  'Digital Marketing',
  'Web Security',
]

const socials = [
  { icon: Facebook, href: 'https://www.facebook.com/digitaladdworld.in', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/digitaladdworld_/', label: 'Instagram' },
  { icon: Twitter, href: 'https://www.twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://www.linkedin.com/digitaladdworld_/', label: 'LinkedIn' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative bg-brand-purple pt-16 text-white">
      <div className="container-xl">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">DigitaladdworldTech</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-white/80">
          We at <strong>Digitaladdworld Tech</strong> are proud to say that we are a top-notch digital
          marketing agency fully committed to providing innovative IT solutions. Since January 16,
          2023, we have quickly become a trusted partner for businesses aiming to elevate their
          online presence.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <div className="min-w-[260px] flex-1 rounded-lg bg-brand-greenDark p-6 text-center">
            <h3 className="mb-2 font-semibold text-[#98FB98]">🏢 Delhi Office</h3>
            <p className="text-sm text-white/90">Shankar Garden, Vikaspuri,<br />Delhi, India. 110018</p>
          </div>
          <div className="min-w-[260px] flex-1 rounded-lg bg-[#53984d] p-6 text-center">
            <h3 className="mb-2 font-semibold text-[#98FB98]">🏢 Jaipur Office</h3>
            <p className="text-sm text-white/90">
              P NO 8, near VPM Classes, B Yojna, Radha Kunj,<br />Mansarovar, Jaipur, Rajasthan 302020
            </p>
          </div>
        </div>

        <div className="glass-card mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 p-6 text-slate-800 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-slate-900">Stay ahead of the curve</h3>
            <p className="text-sm text-slate-500">Monthly insights on growth, design and technology.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full max-w-xs gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-full border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-blue"
            />
            <button type="submit" className="btn-primary shrink-0 !px-4 !py-2.5">
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
        {subscribed && <p className="mt-3 text-center text-sm text-brand-green">Thanks for subscribing! 🎉</p>}

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/20 py-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              DigitalAddWorld Technology Pvt. Ltd. is your trusted gateway to innovation, growth and
              digital transformation — helping businesses and individuals go green, go digital.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all hover:bg-white/10 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</p>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-white/70 transition-colors hover:text-white">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Connected On</p>
            <a
              href="mailto:hrteam@digitaladdworld.in?subject=Inquiry%20from%20Website&body=Hi%20Team,%0A%0AI%20am%20interested%20in%20your%20services.%20Please%20contact%20me%20back.%0A%0AThanks!"
              className="flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white"
            >
              <Mail size={16} />
              hrteam@digitaladdworld.in
            </a>
            <button
              onClick={() =>
                window.open(
                  'https://mail.google.com/mail/?view=cm&fs=1&to=hrteam@digitaladdworld.in&su=Inquiry%20from%20Website&body=Hi%20Team,%0A%0AI%20am%20interested%20in%20your%20services.%20Please%20contact%20me%20back.%0A%0AThanks!',
                  '_blank'
                )
              }
              className="mt-4 rounded-md bg-black px-4 py-2 text-xs font-semibold text-white"
            >
              Send Email via Gmail
            </button>
            <div className="mt-6 flex items-start gap-2 text-sm text-white/70">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              Delhi &amp; Jaipur, India
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 py-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Digitaladdworld, All rights reserved.
        </div>
      </div>
    </footer>
  )
}
