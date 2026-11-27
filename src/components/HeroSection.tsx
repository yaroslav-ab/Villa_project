import { useEffect, useRef } from 'react';
import { ArrowDown, ChevronRight } from 'lucide-react';

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Stagger entrance animation
    const items = contentRef.current?.querySelectorAll('.hero-anim');
    if (!items) return;

    items.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(28px)';
      setTimeout(() => {
        htmlEl.style.transition = `opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)`;
        htmlEl.style.opacity = '1';
        htmlEl.style.transform = 'translateY(0)';
      }, 300 + i * 160);
    });

    // Parallax on scroll
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const img = heroRef.current.querySelector('.hero-bg') as HTMLElement;
      if (img) img.style.transform = `translateY(${scrollY * 0.3}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative h-screen min-h-[600px] flex flex-col justify-end overflow-hidden"
      aria-label="Главный экран"
    >
      {/* Hero Background Image */}
      <div className="hero-bg absolute inset-0 will-change-transform">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=85&auto=format&fit=crop"
          alt="Современная архитектурная вилла с панорамным остеклением и ухоженным ландшафтом"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          onError={(e) => {
            // Fallback gradient if image fails to load
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Gradient overlay — bottom to top for text legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(23,25,24,0.88) 0%, rgba(23,25,24,0.45) 45%, rgba(23,25,24,0.15) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top subtle gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(23,25,24,0.4) 0%, transparent 25%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-16 pb-20 lg:pb-24 w-full"
      >

        {/* Headline */}
        <h1 className="hero-anim font-serif text-white leading-[1.05] mb-6 max-w-3xl">
          <span
            className="block"
            style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)', fontWeight: 300 }}
          >
            Ваш дом.
          </span>
          <span
            className="block italic"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7.5rem)',
              fontWeight: 300,
              color: 'rgba(247,246,242,0.85)',
            }}
          >
            Ваше видение.
          </span>
          <span
            className="block"
            style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)', fontWeight: 300 }}
          >
            Ваше будущее.
          </span>
        </h1>

        {/* Supporting text + CTAs */}
        <div className="hero-anim flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 max-w-5xl">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              className="btn-primary whitespace-nowrap"
              onClick={() => scrollToSection('packages')}
            >
              Выбрать виллу
              <ChevronRight size={15} />
            </button>
            <button
              className="btn-ghost whitespace-nowrap"
              onClick={() => scrollToSection('construction')}
            >
              Узнать о процессе
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 hero-anim">
        <span
          className="label-text"
          style={{ color: 'rgba(165,163,155,0.6)', fontSize: '0.5rem' }}
        >
          ПРОКРУТИТЕ
        </span>
        <div
          className="flex flex-col items-center gap-1"
          style={{
            animation: 'bounce 2s infinite',
          }}
        >
          <ArrowDown size={14} style={{ color: 'rgba(165,163,155,0.6)' }} />
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(6px); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
