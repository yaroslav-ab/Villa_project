import { useState, useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { constructionPackages } from '../data/packages';

export default function InteriorSelector() {
  const [activePackage, setActivePackage] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    const items = sectionRef.current?.querySelectorAll('.reveal-item');
    items?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePackageChange = (idx: number) => {
    if (idx === activePackage) return;
    setTransitioning(true);
    setTimeout(() => {
      setActivePackage(idx);
      setTransitioning(false);
    }, 280);
  };

  const pkg = constructionPackages[activePackage];

  return (
    <section
      id="interiors"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--warm-white)' }}
      aria-label="Варианты комплектации"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="reveal-item mb-6">
            <span className="section-number">КОМПЛЕКТАЦИЯ</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="reveal-item font-serif leading-[1.1]"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
                fontWeight: 300,
                color: 'var(--charcoal)',
              }}
            >
              Выберите свой
              <br />
              <em>уровень готовности.</em>
            </h2>
            <p
              className="reveal-item max-w-xs"
              style={{
                color: 'var(--stone)',
                fontSize: '0.9375rem',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              Мы строим виллы на любой стадии готовности — от конструктива до
              полного обустройства. Точный состав фиксируется в договоре.
            </p>
          </div>
        </div>

        {/* Package tabs */}
        <div
          className="reveal-item grid grid-cols-3 mb-12 border-b"
          style={{ borderColor: 'rgba(165,163,155,0.3)' }}
          role="tablist"
          aria-label="Пакеты строительства"
        >
          {constructionPackages.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={activePackage === i}
              aria-controls={`package-panel-${p.id}`}
              onClick={() => handlePackageChange(i)}
              className="package-tab text-left pr-6 pb-4"
              style={{
                color:
                  activePackage === i ? 'var(--charcoal)' : 'var(--stone)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <span className="section-number block mb-1">{p.number}</span>
              <span
                className="font-serif block"
                style={{
                  fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
                  fontWeight: activePackage === i ? 400 : 300,
                  transition: 'font-weight 0.3s',
                }}
              >
                {p.title}
              </span>
            </button>
          ))}
        </div>

        {/* Package content */}
        <div
          id={`package-panel-${pkg.id}`}
          role="tabpanel"
          className="grid lg:grid-cols-2 gap-12 lg:gap-20"
          style={{
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? 'translateY(10px)' : 'translateY(0)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}
        >
          {/* Image */}
          <div className="overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <img
              src={pkg.image}
              alt={pkg.imageAlt}
              className="w-full h-full object-cover"
              style={{
                transform: transitioning ? 'scale(1.04)' : 'scale(1)',
                transition: 'transform 0.6s ease',
              }}
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="mb-2">
                <span className="label-text" style={{ color: 'var(--bronze)' }}>
                  {pkg.number} / {pkg.subtitle}
                </span>
              </div>
              <h3
                className="font-serif mb-4"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  fontWeight: 300,
                  color: 'var(--charcoal)',
                  lineHeight: 1.2,
                }}
              >
                {pkg.title}
              </h3>
              <p
                className="mb-8"
                style={{
                  color: 'var(--stone)',
                  fontSize: '0.9375rem',
                  fontWeight: 300,
                  lineHeight: 1.75,
                }}
              >
                {pkg.description}
              </p>

              {/* Included */}
              <div className="mb-6">
                <span className="section-number block mb-4">ВКЛЮЧЕНО</span>
                <ul className="flex flex-col gap-2.5" role="list">
                  {pkg.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        size={14}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: 'var(--olive)' }}
                        aria-hidden="true"
                      />
                      <span
                        style={{
                          color: 'var(--charcoal)',
                          fontSize: '0.875rem',
                          fontWeight: 300,
                          lineHeight: 1.5,
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Excluded */}
              {pkg.excluded.length > 0 && (
                <div>
                  <span className="section-number block mb-4">НЕ ВКЛЮЧЕНО / ПО ДОГОВОРУ</span>
                  <ul className="flex flex-col gap-2" role="list">
                    {pkg.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <X
                          size={12}
                          className="flex-shrink-0 mt-1"
                          style={{ color: 'var(--stone)' }}
                          aria-hidden="true"
                        />
                        <span
                          style={{
                            color: 'var(--stone)',
                            fontSize: '0.8125rem',
                            fontWeight: 300,
                            lineHeight: 1.5,
                          }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Pricing note + CTA */}
            <div
              className="mt-8 pt-6 border-t"
              style={{ borderColor: 'rgba(165,163,155,0.25)' }}
            >
              <p
                className="mb-4 font-serif italic"
                style={{
                  color: 'var(--stone)',
                  fontSize: '0.9375rem',
                  fontWeight: 300,
                }}
              >
                Стоимость — по запросу. Индивидуальная смета по вашему проекту.
              </p>
              <button
                className="btn-primary"
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 72;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }}
              >
                Запросить смету
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
