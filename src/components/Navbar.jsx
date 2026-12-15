import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Head Coach', href: '#coach' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facility', href: '#facility' },
  { label: 'Visit', href: '#contact' },
];

export default function Navbar({ visible, onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer automatically if navbar hides again on scroll-up
  useEffect(() => {
    if (!visible && mobileOpen) {
      setMobileOpen(false);
    }
  }, [visible, mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto bg-black/85 backdrop-blur-xl border-b border-white/10'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#showcase"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 shrink-0"
          tabIndex={visible ? 0 : -1}
        >
          <div className="w-9 h-9 rounded-full bg-black border border-white/15 p-1 flex items-center justify-center overflow-hidden">
            <img
              src="/images/dna-logo-clean.png"
              alt="DNA ProFitness Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl tracking-wider text-white block">
              DNA <span className="text-[#9EC40A]">PROFITNESS</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 hidden sm:block">
              Tiruchirappalli
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={visible ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="text-xs uppercase tracking-[0.16em] font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => {
              setMobileOpen(false);
              onBookClick?.();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#9EC40A] text-black font-semibold text-xs uppercase tracking-[0.14em] hover:bg-[#b2da16] transition-colors cursor-pointer"
          >
            Book Trial
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/15 bg-black text-zinc-200 hover:border-[#9EC40A] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && visible && (
        <div className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-2 pb-6 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="block py-3 px-2 border-b border-white/5 text-sm uppercase tracking-[0.14em] text-zinc-300 hover:text-[#9EC40A] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick?.();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#9EC40A] text-black font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#b2da16] transition-colors cursor-pointer"
            >
              Book Free Trial
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
