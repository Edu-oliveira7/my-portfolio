import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
      const currentY = window.scrollY;
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      setScrolled(currentY > 120);

      if (currentY <= 40) {
        setVisible(true);
      } else if (delta > 6 && currentY > 80) {
        setVisible(false);
        setMenuOpen(false);
      } else if (delta < -6) {
        setVisible(true);
      }

      lastScrollYRef.current = currentY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      data-navbar
      aria-hidden={!visible}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-out ${
        visible ? 'translate-y-0 pointer-events-auto' : '-translate-y-full pointer-events-none'
      } ${
        scrolled
          ? 'bg-cobalt/90 backdrop-blur-md border-b border-white/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="hero-enter-nav max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-16 lg:h-[76px] relative flex items-center justify-between">
        <a
          href="#inicio"
          tabIndex={visible ? 0 : -1}
          className="font-display text-[20px] lg:text-[22px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 rounded-[8px] px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F24A]"
        >
          <span>Dev</span>
          <span className="text-[#D9F24A]">Edu</span>
        </a>

        {/* Links centralizados no topo */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-9 absolute left-1/2 -translate-x-1/2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={visible ? 0 : -1}
              className="font-body text-[13.5px] lg:text-[14px] font-medium text-white/90 hover:text-[#D9F24A] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-[6px] px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F24A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contato"
            tabIndex={visible ? 0 : -1}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 rounded-full border border-white/45 text-white font-body text-[13px] font-medium hover:bg-[#D9F24A] hover:text-[#0F172A] hover:border-[#D9F24A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F24A]"
          >
            Contato
          </a>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#D9F24A] text-[#0F172A] border border-transparent hover:brightness-105 transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F24A]"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && visible && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="md:hidden bg-cobalt/95 backdrop-blur-md border-t border-white/15 px-6 py-5"
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-center min-h-[44px] px-3 rounded-[8px] text-[15px] font-medium text-white/90 hover:text-[#D9F24A] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F24A]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contato"
                onClick={handleLinkClick}
                className="flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#D9F24A] text-[#0F172A] font-display text-[15px] font-bold"
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
