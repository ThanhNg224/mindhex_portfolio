import React, { useRef, useState } from 'react';
import { close, logo, menu } from '../assets';
import { useLanguage } from '../contexts/LanguageContext';
import { getNavigationLinks } from '../navigation';
import { translations } from '../translations';
import LanguageToggle from './LanguageToggle';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const trigger = useRef(null);
  const { language } = useLanguage();
  const copy = translations[language].nav;
  const navLinks = getNavigationLinks(copy);

  const handleNavigation = (event, section) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    document.getElementById(section)?.focus({ preventScroll: true });
  };

  const renderLinks = () => navLinks.map(({ section, href, title }) => (
    <li key={section}>
      <a
        className="rounded-sm px-1 py-2 text-white hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
        href={href}
        onClick={(event) => handleNavigation(event, section)}
      >
        {title}
      </a>
    </li>
  ));

  return (
    <nav
      aria-label={copy.navigation}
      className="navbar relative flex w-full items-center justify-between gap-4 py-6"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          event.preventDefault();
          setMenuOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <img src={logo} alt="MINDHEX" className="h-[130px] w-auto object-contain" />
      <ul className="hidden flex-1 list-none items-center justify-end gap-6 font-poppins sm:flex">
        {renderLinks()}
      </ul>
      <div className="flex items-center gap-4">
        <LanguageToggle />
        <button
          ref={trigger}
          type="button"
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <img src={menuOpen ? close : menu} alt="" className="h-7 w-7 object-contain" />
        </button>
      </div>
      <ul
        id="mobile-navigation"
        hidden={!menuOpen}
        className="sidebar absolute right-0 top-full z-20 min-w-[160px] list-none space-y-4 rounded-xl bg-black-gradient p-6 font-poppins sm:hidden"
      >
        {renderLinks()}
      </ul>
    </nav>
  );
}
