import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/catalog';

interface NavbarProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Graphic Design', href: '#graphic-design' },
  { label: 'Printing', href: '#printing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onRequestQuote }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#080B12]/88 backdrop-blur-xl border-[#087BFF]/20 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#080B12]/65 backdrop-blur-md border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Official Nexvaro Digital Logo (transparent, exact colors & proportions) */}
        <a
          href="#home"
          className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded-sm"
          aria-label="Nexvaro Digital Home"
        >
          <img
            src={BRAND.logoSrc}
            alt="Nexvaro Digital Logo"
            className="h-9 sm:h-10 w-auto object-contain select-none logo-halo"
          />
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#AAB4C5]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1.5 hover:text-white transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-gradient-to-r after:from-[#087BFF] after:to-[#00D9FF] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + hamburger toggle (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white btn-glow rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12]"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white bg-[#0D1424]/80 border border-white/10 hover:border-[#00D9FF]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5 text-[#00D9FF]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Modern Dark Glass Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#087BFF]/20 bg-[#080B12]/96 backdrop-blur-2xl animate-fade-in-up">
          <nav
            aria-label="Mobile Navigation"
            className="px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3.5 py-3 text-base font-medium text-[#AAB4C5] hover:text-white hover:bg-[#0D1424] rounded-lg transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full py-3 px-5 text-sm font-semibold text-white btn-glow rounded-lg min-h-[46px] cursor-pointer"
              >
                Request Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
