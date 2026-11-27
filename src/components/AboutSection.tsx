import { useEffect, useRef } from 'react';
import { company } from '../data/company';

const contentBlocks = [
  {
    label: 'О КОМПАНИИ',
    content: company.about,
    isPlaceholder: true,
  },
  {
    label: 'ФИЛОСОФИЯ',
    content: company.philosophy,
    isPlaceholder: true,
  },
  {
    label: 'АРХИТЕКТУРНЫЙ ПОДХОД',
    content: company.approach,
    isPlaceholder: true,
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    const items = sectionRef.current?.querySelectorAll('.reveal-item');
    items?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--ivory)' }}
      aria-label="О компании VILLA CO-OP"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20 lg:mb-28 items-end">
          <div>
            <div className="reveal-item mb-6">
              <span className="section-number">О НАС</span>
            </div>
            <h2
              className="reveal-item font-serif leading-[1.1]"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
                fontWeight: 300,
                color: 'var(--charcoal)',
              }}
            >
              Построено с целью.
              <br />
              <em>Создано для жизни.</em>
            </h2>
          </div>

          <div className="reveal-item">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900&q=80&auto=format&fit=crop"
              alt="Современная вилла с ухоженным садом и панорамным остеклением"
              className="w-full object-cover"
              style={{ aspectRatio: '16/10' }}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Content blocks */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {contentBlocks.map((block, i) => (
            <div
              key={block.label}
              className="reveal-item"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="section-number block mb-5">{block.label}</span>
              {block.isPlaceholder ? (
                <div
                  className="p-4"
                  style={{
                    backgroundColor: 'rgba(165,163,155,0.12)',
                    border: '1px dashed rgba(165,163,155,0.4)',
                  }}
                  role="note"
                  aria-label="Раздел требует заполнения"
                >
                  <p
                    style={{
                      color: 'var(--stone)',
                      fontSize: '0.8125rem',
                      fontWeight: 300,
                      lineHeight: 1.7,
                      fontStyle: 'italic',
                    }}
                  >
                    {block.content}
                  </p>
                </div>
              ) : (
                <p
                  style={{
                    color: 'var(--charcoal)',
                    fontSize: '0.9375rem',
                    fontWeight: 300,
                    lineHeight: 1.75,
                  }}
                >
                  {block.content}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Values */}
        <div
          className="reveal-item pt-12 border-t"
          style={{ borderColor: 'rgba(165,163,155,0.25)' }}
        >
          <span className="section-number block mb-8">НАШИ ПРИНЦИПЫ</span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Надёжность', desc: 'Выполняем обязательства в соответствии с договором.' },
              { label: 'Прозрачность', desc: 'Вы знаете состав работ и стоимость с первого дня.' },
              { label: 'Качество', desc: 'Архитектура и строительство без компромиссов.' },
              { label: 'Индивидуальность', desc: 'Каждый проект — уникальное решение для конкретного клиента.' },
            ].map((v, i) => (
              <div
                key={v.label}
                className="reveal-item"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <h3
                  className="font-serif mb-2"
                  style={{
                    color: 'var(--charcoal)',
                    fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
                    fontWeight: 400,
                  }}
                >
                  {v.label}
                </h3>
                <p
                  style={{
                    color: 'var(--stone)',
                    fontSize: '0.8125rem',
                    fontWeight: 300,
                    lineHeight: 1.65,
                  }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
