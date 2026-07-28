import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const serviceGroups = [
  {
    title: 'Web Design',
    items: ['UI/UX Design', 'Graphic Design', 'Logo Design'],
  },
  {
    title: 'Website Development',
    items: ['PHP Development', 'Laravel Development', 'Node.js Development', 'React.js Development', 'Java Development'],
  },
  {
    title: 'E-Commerce Development',
    items: ['Magento', 'Shopify', 'WooCommerce', 'BigCommerce'],
  },
  {
    title: 'Mobile App Development',
    items: ['iOS App', 'Android App', 'Hybrid App', 'React Native'],
  },
]

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services', mega: true },
  { to: '/projects', label: 'Projects' },
  { to: '/career', label: 'Career' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-brand-gradient transition-all duration-300 ${
        scrolled ? 'shadow-xl shadow-brand-indigo/20 ring-1 ring-white/10' : 'shadow-md'
      }`}
    >
      <div
        className={`container-xl flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.mega ? (
              <div
                key={link.to}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                  <ChevronDown size={15} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                </NavLink>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-4"
                    >
                      <div className="glass-card grid grid-cols-4 gap-6 p-7">
                        {serviceGroups.map((group) => (
                          <div key={group.title}>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-violet">
                              {group.title}
                            </p>
                            <ul className="space-y-2.5">
                              {group.items.map((item) => (
                                <li key={item}>
                                  <Link
                                    to="/services"
                                    className="text-sm text-slate-600 transition-colors hover:text-brand-blue"
                                  >
                                    {item}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
          <Link to="/#contact" className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/login" className="text-sm font-medium text-white/80 transition-colors hover:text-white">
            Login
          </Link>
          <Link to="/register" className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-brand-indigo transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            Register
          </Link>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/20 bg-brand-indigo lg:hidden"
          >
            <div className="container-xl flex flex-col gap-1 py-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-white/10 text-white' : 'text-white/80'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/#contact" onClick={() => setMobileOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-white/80">
                Contact
              </Link>
              <div className="mt-3 flex gap-3 px-4">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary flex-1 !border-white/30 !bg-transparent !py-2.5 !text-white text-sm">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 rounded-full bg-white py-2.5 text-center text-sm font-semibold text-brand-indigo">
                  Register
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
