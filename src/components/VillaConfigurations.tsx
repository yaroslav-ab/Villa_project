import { useEffect, useRef } from 'react';
import { villaModels } from '../data/villas';
import { ChevronRight, Maximize2, Layers, BedDouble, Bath } from 'lucide-react';

export default function VillaConfigurations() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.08 }
    );
    const items = sectionRef.current?.querySelectorAll('.reveal-item');
    items?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--ivory)' }}
      aria-label="Конфигурации вилл"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="reveal-item mb-6">
            <span className="section-number">КОНФИГУРАЦИИ</span>
          </div>
          <h2
            className="reveal-item font-serif leading-[1.1]"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
              fontWeight: 300,
              color: 'var(--charcoal)',
            }}
          >
            Выберите свою
            <br />
            <em>архитектурную модель.</em>
          </h2>
        </div>

        {/* Notice */}
        <div
          className="reveal-item mb-12 p-5 border-l-2"
          style={{
            borderColor: 'var(--bronze)',
            backgroundColor: 'rgba(166,139,101,0.06)',
          }}
          role="note"
        >
          <p
            style={{
              color: 'var(--charcoal)',
              fontSize: '0.875rem',
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            <strong style={{ fontWeight: 500 }}>Модели уточняются.</strong>{' '}
            Представленные конфигурации являются примерами. Точные площади, планировки
            и характеристики будут подтверждены компанией. Вы также можете заказать
            индивидуальный проект.
          </p>
        </div>

        {/* Villa cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {villaModels.map((villa, i) => (
            <article
              key={villa.id}
              className="reveal-item group"
              style={{
                transitionDelay: `${i * 100}ms`,
                backgroundColor: 'var(--warm-white)',
              }}
            >
              {/* Image */}
              <div
                className="overflow-hidden"
                style={{ aspectRatio: '16/10' }}
              >
                <img
                  src={villa.image}
                  alt={villa.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Card content */}
              <div className="p-6 lg:p-7">
                {/* Status badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="section-number">{villa.name}</span>
                  <span
                    className="label-text px-2.5 py-1"
                    style={{
                      backgroundColor:
                        villa.status === 'available'
                          ? 'rgba(102,111,89,0.12)'
                          : 'rgba(165,163,155,0.15)',
                      color:
                        villa.status === 'available'
                          ? 'var(--olive)'
                          : 'var(--stone)',
                      fontSize: '0.5rem',
                    }}
                  >
                    {villa.status === 'available'
                      ? 'ДОСТУПНА'
                      : villa.status === 'limited'
                      ? 'ОГРАНИЧЕНО'
                      : 'СКОРО'}
                  </span>
                </div>

                {/* Specs */}
                <div
                  className="grid grid-cols-2 gap-3 mb-5 pb-5 border-b"
                  style={{ borderColor: 'rgba(165,163,155,0.2)' }}
                >
                  <div className="flex items-center gap-2">
                    <Maximize2 size={12} style={{ color: 'var(--stone)' }} aria-hidden="true" />
                    <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300 }}>
                      {villa.totalArea}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers size={12} style={{ color: 'var(--stone)' }} aria-hidden="true" />
                    <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300 }}>
                      {villa.floors} {typeof villa.floors === 'number' ? 'этажа' : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble size={12} style={{ color: 'var(--stone)' }} aria-hidden="true" />
                    <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300 }}>
                      {villa.bedrooms} {typeof villa.bedrooms === 'number' ? 'сп.' : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath size={12} style={{ color: 'var(--stone)' }} aria-hidden="true" />
                    <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300 }}>
                      {villa.bathrooms} {typeof villa.bathrooms === 'number' ? 'санузла' : ''}
                    </span>
                  </div>
                </div>

                <p
                  className="mb-5"
                  style={{
                    color: 'var(--stone)',
                    fontSize: '0.8125rem',
                    fontWeight: 300,
                    lineHeight: 1.7,
                  }}
                >
                  {villa.description}
                </p>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="section-number block mb-1">СТОИМОСТЬ</span>
                    <span
                      className="font-serif"
                      style={{
                        color: 'var(--charcoal)',
                        fontSize: '1rem',
                        fontWeight: 400,
                      }}
                    >
                      {villa.price === 'price_on_request' ? 'По запросу' : villa.price}
                    </span>
                  </div>
                  <button
                    className="flex items-center gap-1 label-text transition-colors duration-300 hover:text-bronze"
                    onClick={() => {
                      const el = document.getElementById('contact');
                      if (el) {
                        const top = el.getBoundingClientRect().top + window.scrollY - 72;
                        window.scrollTo({ top, behavior: 'smooth' });
                      }
                    }}
                    style={{
                      color: 'var(--charcoal)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.6rem',
                    }}
                  >
                    УЗНАТЬ БОЛЬШЕ <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Custom project note */}
        <div
          className="reveal-item mt-12 text-center py-12 border-t"
          style={{ borderColor: 'rgba(165,163,155,0.25)' }}
        >
          <p
            className="font-serif italic mb-4"
            style={{
              color: 'var(--stone)',
              fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
              fontWeight: 300,
            }}
          >
            Не нашли подходящую конфигурацию?
          </p>
          <p
            className="mb-6"
            style={{ color: 'var(--stone)', fontSize: '0.875rem', fontWeight: 300 }}
          >
            Мы разрабатываем индивидуальные архитектурные проекты под ваши
            требования и участок.
          </p>
          <button
            className="btn-secondary"
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 72;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}
          >
            Обсудить индивидуальный проект
          </button>
        </div>
      </div>
    </section>
  );
}
