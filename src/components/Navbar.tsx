import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#programs', label: 'Programs' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#plans', label: 'Plans' },
  { href: '#location', label: 'Location' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#0A0B0D]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0A0B0D]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-extrabold tracking-wide text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] rounded-sm"
        >
          V FITNESS
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#B0B6C2]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#trial"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C4F82A] px-4 py-2 text-sm font-semibold text-[#0A0B0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D4FF52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0D]"
          >
            Free Trial
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-white md:hidden hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0A0B0D] px-4 pb-6 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center text-base font-medium text-[#E5E7EB] hover:text-[#C4F82A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#trial"
            onClick={handleLinkClick}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C4F82A] px-5 py-3 text-sm font-semibold text-[#0A0B0D] hover:bg-[#D4FF52] transition-colors"
          >
            Book a Free Trial
          </a>
        </nav>
      )}
    </header>
  );
}
