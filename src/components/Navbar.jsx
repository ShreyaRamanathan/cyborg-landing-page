import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Technology', to: '/technology' },
  { label: 'Features', to: '/features' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar({ onOpenAccess }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`relative flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
            scrolled
              ? 'glass-panel border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)]'
              : 'border border-white/[0.06] bg-[#070B14]/45 backdrop-blur-md'
          }`}
        >
          {/* Futuristic Logo */}
          <Link
            to="/"
            aria-label="CYBORG Home"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#00F0FF]/35 bg-[#00F0FF]/10 transition-colors group-hover:border-[#00F0FF]/70 group-hover:bg-[#00F0FF]/15">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#00F0FF]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7 12 2" />
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v7M12 15v7M3.5 7l6 3.5M14.5 13.5l6 3.5" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
            </div>
            <span className="font-orbitron text-lg leading-none font-bold tracking-[0.22em] text-white">
              CYBORG<span className="text-[#00F0FF]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative block rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                      isActive
                        ? 'text-[#00F0FF]'
                        : 'text-slate-300 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute right-3 bottom-1 left-3 h-[2px] rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Glowing CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenAccess}
              className="btn-cyber-glow group hidden cursor-pointer items-center gap-2 rounded-xl border border-[#00F0FF]/50 bg-[#00F0FF]/12 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#00F0FF] uppercase transition-all duration-300 hover:bg-[#00F0FF] hover:text-[#03050A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] sm:inline-flex"
            >
              <span>Explore Future</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] md:hidden"
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Responsive Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="glass-panel mt-2 rounded-2xl border border-white/10 p-4 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                          isActive
                            ? 'bg-[#00F0FF]/10 text-[#00F0FF]'
                            : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono-tech text-[10px] text-slate-500"
                      >
                        //
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenAccess()
                  }}
                  className="btn-cyber-glow flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#00F0FF]/50 bg-[#00F0FF]/15 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-[#00F0FF] uppercase transition-all hover:bg-[#00F0FF] hover:text-[#03050A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                >
                  <span>Explore Future</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
