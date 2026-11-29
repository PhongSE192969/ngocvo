import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Signatures', href: '#signatures' },
  { label: 'Olong Matcha', href: '#matcha-collection' },
  { label: 'Milk Tea', href: '#milk-tea-collection' },
  { label: 'Film', href: '#product-film' },
  { label: 'Food', href: '#food-collection' },
  { label: 'Menu', href: '#interactive-menu' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] lg:h-[88px] bg-[#FFFFFF]/98 backdrop-blur-md border-b transition-all duration-300 flex items-center ${
          scrolled ? 'border-black/15 shadow-[0_4px_24px_rgba(0,0,0,0.06)]' : 'border-black/10'
        }`}
      >
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-6">
          {/* ORIGINAL BLUE QUẬY LOGO DIRECTLY ON PURE WHITE HEADER */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            aria-label="QUẬY — Official Brand Home"
            data-official-logo-slot="empty-reserved"
            className="official-logo-empty-slot"
          >
            <img
              src="/images/logo/quay-logo-original.png"
              alt="QUẬY Official Blue Brand Logo"
              width={893}
              height={567}
              fetchPriority="high"
              decoding="async"
              className="quay-header-logo-img"
            />
          </a>

          {/* Black Typography Central Desktop Navigation on White Header */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-8 xl:gap-10"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative py-1 font-sans-vn text-[13px] font-bold tracking-[0.07em] uppercase text-[#000000] hover:text-[#0000FF] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#0000FF] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right-Side Primary CTA & Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#interactive-menu"
              onClick={(e) => handleNavClick(e, '#interactive-menu')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0000FF] text-white border border-[#0000FF] px-5 py-2.5 font-sans-vn text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#000000] hover:text-white hover:border-[#000000] transition-colors duration-200"
            >
              EXPLORE MENU
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/20 bg-black/5 text-black hover:bg-[#0000FF] hover:text-white hover:border-[#0000FF] transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Navigation Drawer (White Background, Black & Blue Text) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#FFFFFF] text-[#000000] flex flex-col justify-between pt-24 pb-10 px-6 sm:px-12 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <nav className="max-w-md w-full mx-auto flex flex-col divide-y divide-black/10 my-auto">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="py-4 font-wide font-bold text-2xl sm:text-3xl text-black hover:text-[#0000FF] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="max-w-md w-full mx-auto pt-6 border-t border-black/15 flex flex-col gap-4">
            <a
              href="#interactive-menu"
              onClick={(e) => handleNavClick(e, '#interactive-menu')}
              className="btn-editorial btn-blue-on-black w-full text-center"
            >
              <span>EXPLORE MENU</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
