import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function Header() {
  const { data } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const logoUrl =
    data?.settings.logoUrl ||
    'https://i.postimg.cc/JhF2SHBD/2e5bc967-3bd7-4e12-8cf0-065fc42959f4.jpg';

  const navItems = [
    { to: '/', label: 'HOME' },
    { to: '/about', label: 'ABOUT US' },
    { to: '/services', label: 'SERVICES' },
    { to: '/projects', label: 'PROJECTS' },
    { to: '/contact', label: 'CONTACT US' },
  ];

  return (
    <header className="relative z-30 bg-[#090909] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 md:py-4 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Large Logo ONLY */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#e3262e] rounded"
          aria-label="The Auto Lab Home"
        >
          <img
            src={logoUrl}
            alt="The Auto Lab"
            referrerPolicy="no-referrer"
            className="h-16 sm:h-20 md:h-24 w-auto max-w-[260px] object-contain"
          />
        </Link>

        {/* Zone 2: Capitalized single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs lg:text-sm font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 py-1.5 border-b-2 ${
                  isActive
                    ? 'text-white border-[#e3262e]'
                    : 'text-neutral-300 border-transparent hover:text-white hover:border-[#e3262e]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold tracking-wider uppercase px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>BOOK A VISIT</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 text-white hover:border-[#e3262e] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#101010] border-t border-white/10 px-4 py-5 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-[#e3262e]/15 text-white border border-[#e3262e]/40'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <Link
              to="/quote"
              onClick={() => setMobileOpen(false)}
              className="text-center px-3 py-2.5 rounded-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-white"
            >
              REQUEST QUOTE
            </Link>
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="text-center px-3 py-2.5 rounded-md bg-[#e3262e] text-xs font-semibold uppercase tracking-wider text-white"
            >
              BOOK A VISIT
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
