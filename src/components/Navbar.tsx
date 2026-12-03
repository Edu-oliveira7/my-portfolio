import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header data-navbar className="sticky top-0 z-50 w-full bg-cobalt text-on-cobalt border-b border-cobalt-tint/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          className="font-display text-[22px] lg:text-[24px] font-bold tracking-tight text-on-cobalt whitespace-nowrap shrink-0 rounded-[8px] px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
        >
          <span>Dev</span><span className="text-lime">Edu.</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-on-cobalt/90 hover:text-lime transition-colors duration-150 whitespace-nowrap shrink-0 rounded-[8px] px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contato"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-lime text-on-lime text-[15px] font-display font-bold border border-transparent hover:bg-cobalt hover:text-on-cobalt hover:border-lime transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] bg-lime text-on-lime border border-transparent hover:bg-cobalt hover:text-on-cobalt hover:border-lime transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="md:hidden bg-cobalt border-t border-cobalt-tint/20 px-5 py-5"
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center min-h-[44px] px-3 rounded-[8px] text-[16px] font-medium text-on-cobalt hover:text-lime transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contato"
                onClick={handleLinkClick}
                className="flex items-center justify-center min-h-[44px] px-5 py-3 rounded-[8px] bg-lime text-on-lime text-[16px] font-display font-bold border border-transparent hover:bg-cobalt hover:text-on-cobalt hover:border-lime transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>
      )}
      <span
        data-reading-progress
        aria-hidden="true"
        className="absolute bottom-0 left-0 z-10 h-[2px] w-full origin-left scale-x-0 bg-lime"
      />
    </header>
  );
}
