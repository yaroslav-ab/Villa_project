import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Архитектура', href: '#architecture' },
  { label: 'Строительство', href: '#construction' },
  { label: 'Интерьеры', href: '#interiors' },
  { label: 'Цены', href: '#pricing' },
  { label: 'О нас', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMobileOpen(false);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#171918]/95 backdrop-blur-md border-b border-white/5'
            : 'bg-transparent'
        }`}
        style={{ height: '72px' }}
        aria-label="Основная навигация"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-full flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col leading-none group"
            aria-label="VILLA CO-OP — На главную"
          >
            <span
              className="font-serif text-xl tracking-[0.18em] text-warm-white transition-colors duration-300"
              style={{ color: 'var(--warm-white)', fontWeight: 400 }}
            >
              VILLA CO-OP
            </span>
            
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="label-text transition-colors duration-300 hover:text-white"
                style={{ color: 'var(--stone)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('#contact')}
              className="label-text transition-colors duration-300"
              style={{ color: 'var(--stone)', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Контакты
            </button>
            <button
              onClick={() => scrollToSection('#packages')}
              className="btn-ghost text-xs py-2.5 px-5"
            >
              Выбрать виллу
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 transition-colors duration-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            style={{ color: 'var(--warm-white)' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu ${mobileOpen ? 'open' : ''}`}
        aria-hidden={!mobileOpen}
        role="dialog"
        aria-label="Мобильное меню навигации"
      >
        <div className="flex flex-col h-full px-8 pt-24 pb-12 justify-between">
          <div className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-left py-4 border-b font-serif text-3xl transition-all duration-300 hover:pl-2"
                style={{
                  color: 'var(--warm-white)',
                  borderColor: 'rgba(165,163,155,0.2)',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(165,163,155,0.2)',
                  cursor: 'pointer',
                  fontWeight: 300,
                  transitionDelay: mobileOpen ? `${i * 60}ms` : '0ms',
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? 'translateX(0)' : 'translateX(20px)',
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('#contact')}
              className="text-left py-4 font-serif text-3xl transition-all duration-300"
              style={{
                color: 'var(--stone)',
                background: 'none',
                border: 'none',
                borderTop: 'none',
                cursor: 'pointer',
                fontWeight: 300,
                transitionDelay: mobileOpen ? `${navLinks.length * 60}ms` : '0ms',
                opacity: mobileOpen ? 1 : 0,
              }}
            >
              Контакты
            </button>
          </div>

          <button
            onClick={() => scrollToSection('#packages')}
            className="btn-primary w-full justify-center mt-8"
          >
            Выбрать виллу
          </button>
        </div>

        {/* Close button */}
        <button
          className="absolute top-6 right-6 p-2"
          onClick={() => setMobileOpen(false)}
          aria-label="Закрыть меню"
          style={{ color: 'var(--warm-white)' }}
        >
          <X size={22} />
        </button>
      </div>
    </>
  );
}
