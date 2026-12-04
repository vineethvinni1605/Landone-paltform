import { useState } from 'react'
import {
  LandPlot,
  MapPin,
  Menu,
  X,
  Languages,
  UserRound,
} from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Buy Land', href: '#search' },
  { label: 'Sell Land', href: '#search' },
  { label: 'Invest', href: '#search' },
  { label: 'About Us', href: '#about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      <div className="bg-brand-forest px-4 py-2 text-xs text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-brand-gold" />
            <span>Mahabubnagar, Telangana, India</span>
          </div>

          <span className="hidden text-brand-gold sm:block">
            Your local land marketplace
          </span>

        </div>
      </div>

      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4"
      >

        <a href="#home" className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-forest p-2.5 text-brand-gold">
            <LandPlot size={28} />
          </div>

          <div>
            <div className="text-2xl font-bold tracking-tight text-brand-forest">
              LandOne
            </div>
            <div className="text-[9px] font-semibold tracking-[0.18em] text-brand-emerald">
              ONE STOP SOLUTION
            </div>
          </div>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-brand-dark transition-colors hover:text-brand-emerald"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => setNotice(
              'Telugu language support is coming in Step 5F.'
            )}
            className="hidden items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm sm:flex"
          >
            <Languages size={17} />
            EN | తెలుగు
          </button>

          <button
            type="button"
            onClick={() => setNotice(
              'Account registration and sign-in are coming soon.'
            )}
            className="hidden items-center gap-2 rounded-lg bg-brand-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-emerald sm:flex"
          >
            <UserRound size={17} />
            Sign In
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-brand-forest lg:hidden"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-gray-100 bg-white px-6 py-5 lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-gray-100 py-3 font-medium"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => setNotice(
              'Telugu language support is coming soon.'
            )}
            className="mt-4 w-full rounded-lg border p-3"
          >
            English | తెలుగు
          </button>

          <button
            type="button"
            onClick={() => setNotice(
              'Account registration and sign-in are coming soon.'
            )}
            className="mt-3 w-full rounded-lg bg-brand-forest p-3 font-semibold text-white"
          >
            Sign In
          </button>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-4 border-t border-green-200 bg-green-50 px-6 py-3 text-sm text-brand-forest"
        >
          <span>{notice}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice('')}
          >
            <X size={18} />
          </button>
        </div>
      )}

    </header>
  )
}
