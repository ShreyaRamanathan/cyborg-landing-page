import { Link, NavLink } from 'react-router-dom'
import { Globe } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Technology', to: '/technology' },
  { label: 'Features', to: '/features' },
  { label: 'Contact', to: '/contact' },
]

function GitHubIcon({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function XIcon({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  )
}

function LinkedInIcon({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'Website', to: '/', icon: Globe },
  { label: 'GitHub', href: 'https://github.com', icon: GitHubIcon },
  { label: 'X / Twitter', href: 'https://x.com', icon: XIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedInIcon },
]

export default function Footer({ onOpenAccess }) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#020408]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
            >
              <span className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="font-orbitron text-lg font-bold tracking-[0.22em] text-white">
                CYBORG<span className="text-[#00F0FF]">.</span>
              </span>
            </Link>
            <p className="font-mono-tech text-xs tracking-wider text-slate-500">
              HUMAN-MACHINE SYMBIOSIS // CYBERNETIC SYSTEMS
            </p>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-md text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                      isActive
                        ? 'text-[#00F0FF]'
                        : 'text-slate-400 hover:text-[#00F0FF]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Social Icons & Quick Contact Trigger */}
          <div className="flex items-center gap-2.5">
            {SOCIALS.map((item) => {
              const Icon = item.icon
              if (item.to) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#00F0FF]/45 hover:bg-[#00F0FF]/10 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </Link>
                )
              }
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#00F0FF]/45 hover:bg-[#00F0FF]/10 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </a>
              )
            })}
            <button
              type="button"
              onClick={onOpenAccess}
              className="ml-2 cursor-pointer rounded-lg border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-3.5 py-2 text-xs font-medium tracking-wider text-[#00F0FF] uppercase transition-colors hover:bg-[#00F0FF] hover:text-[#03050A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
            >
              Connect
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} CYBORG Systems. All rights
            reserved.
          </p>
          <p className="font-mono-tech text-[11px] tracking-widest text-slate-500 uppercase">
            SYS.BUILD // 2026.11 // CORE NODE
          </p>
        </div>
      </div>
    </footer>
  )
}
