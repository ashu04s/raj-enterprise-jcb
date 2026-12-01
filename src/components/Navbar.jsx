import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, HardHat } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Clients', href: '#clients' },
  { label: 'Process', href: '#process' },
  { label: 'Get Estimate', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            current = link.href;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/15 bg-asphalt-950/92 shadow-2xl shadow-black/50 backdrop-blur-xl'
          : 'border-white/10 bg-asphalt-950/75 backdrop-blur-lg'
      }`}
    >
      <div className="caution-stripe h-1 w-full" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-jcb-400 text-asphalt-950 shadow-lg shadow-jcb-500/20 transition-transform duration-300 group-hover:scale-105">
            <HardHat className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-extrabold uppercase tracking-wider text-white transition-colors group-hover:text-jcb-400">
              {businessConfig.shortBrand}
            </span>
            <span className="block text-[11px] font-medium text-slate-400">
              {businessConfig.serviceSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-jcb-400' : 'text-slate-300 hover:text-jcb-400'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-jcb-400 transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:+${businessConfig.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition duration-200 hover:border-jcb-400/60 hover:text-jcb-400 active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-jcb-400" />
            <span>{businessConfig.phoneDisplay}</span>
          </a>
          <a
            href="#booking"
            className="rounded-xl bg-jcb-400 px-4 py-2 text-sm font-bold text-asphalt-950 shadow-lg shadow-jcb-500/20 transition duration-200 hover:bg-jcb-500 active:scale-[0.98]"
          >
            Book JCB
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:border-jcb-400/40 lg:hidden"
          aria-label="Toggle Navigation Menu"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-jcb-400 via-amber-400 to-jcb-500 transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-asphalt-900/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-base font-medium transition ${
                  activeSection === link.href
                    ? 'bg-jcb-400/10 text-jcb-400'
                    : 'text-slate-200 hover:bg-white/5 hover:text-jcb-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:+${businessConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-jcb-400" />
              Call Now
            </a>
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-xl bg-jcb-400 px-3 py-2.5 text-sm font-bold text-asphalt-950"
            >
              Book JCB
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
