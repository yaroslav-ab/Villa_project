import { useEffect, useRef } from 'react';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80&auto=format&fit=crop',
    alt: 'Современный фасад виллы с деревянными акцентами и панорамным остеклением',
    size: 'large',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop',
    alt: 'Архитектурная деталь: камень и дерево в облицовке фасада',
    size: 'small-top',
  },
  {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80&auto=format&fit=crop',
    alt: 'Терраса виллы с открытой гостиной зоной и садовым освещением',
    size: 'small-bottom',
  },
];

const details = [
  { label: 'Фасад', value: 'Натуральный камень, дерево, штукатурка' },
  { label: 'Остекление', value: 'Панорамные окна от пола до потолка' },
  { label: 'Терраса', value: 'Открытые и крытые зоны отдыха' },
  { label: 'Ландшафт', value: 'Интегрированное озеленение' },
];

export default function ArchitectureGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll('.reveal-item, .img-reveal-container');
    items?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--ivory)' }}
      aria-label="Архитектурная концепция"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 lg:mb-20 gap-8">
          <div>
            <div className="reveal-item mb-6">
              <span className="section-number">АРХИТЕКТУРА</span>
            </div>
            <h2
              className="reveal-item font-serif leading-[1.1]"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
                fontWeight: 300,
                color: 'var(--charcoal)',
              }}
            >
              Архитектура,
              <br />
              <em>созданная для жизни.</em>
            </h2>
          </div>

          <div className="reveal-item max-w-xs">
            <p
              style={{
                color: 'var(--stone)',
                fontSize: '0.9375rem',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              Каждая деталь — от выбора фасадного материала до пропорций окон —
              продумана для создания пространства, которое не просто выглядит
              красиво, но и живёт вместе с вами.
            </p>
          </div>
        </div>

        {/* Cinematic image layout */}
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 mb-20">
          {/* Large image */}
          <div className="lg:col-span-8 img-reveal-container overflow-hidden">
            <img
              src={images[0].src}
              alt={images[0].alt}
              className="w-full aspect-[4/3] lg:aspect-[16/10] object-cover transition-transform duration-[1.4s]"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Two small images stacked */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-4">
            <div className="flex-1 img-reveal-container overflow-hidden" style={{ transitionDelay: '150ms' }}>
              <img
                src={images[1].src}
                alt={images[1].alt}
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                style={{ minHeight: '200px' }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="flex-1 img-reveal-container overflow-hidden" style={{ transitionDelay: '250ms' }}>
              <img
                src={images[2].src}
                alt={images[2].alt}
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                style={{ minHeight: '200px' }}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Architectural details */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t" style={{ borderColor: 'rgba(165,163,155,0.25)' }}>
          {details.map((detail, i) => (
            <div
              key={detail.label}
              className="reveal-item"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="section-number block mb-2">{detail.label}</span>
              <p
                className="font-serif"
                style={{
                  color: 'var(--charcoal)',
                  fontSize: 'clamp(0.9rem, 1.2vw, 1.0625rem)',
                  fontWeight: 400,
                  lineHeight: 1.5,
                }}
              >
                {detail.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
