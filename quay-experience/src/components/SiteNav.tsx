import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Our Matcha', href: '#showcase' },
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
];

export const SiteNav: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  return (
    <header className={`site-nav ${open ? 'menu-open' : ''}`}>
      <a className="nav-brand" href="#top" aria-label="QUẨY Matcha home">
        <img src="/images/logo/quay-logo-original.png" alt="" width={893} height={567} />
        <small>Matcha Canada</small>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>

      <a className="nav-cta" href="#collection">Explore the menu</a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div className={`mobile-nav ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
        ))}
        <a href="#collection" onClick={() => setOpen(false)}>Explore the menu</a>
      </div>
    </header>
  );
};
