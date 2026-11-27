import { useEffect, useRef } from 'react';

interface Principle {
  number: string;
  title: string;
  description: string;
}

const principles: Principle[] = [
  {
    number: '01',
    title: 'Продуманная архитектура',
    description:
      'Каждое пространство создаётся с пониманием того, как в нём живут. Свет, пропорции, связь с природой — это не детали, а основа архитектурного решения.',
  },
  {
    number: '02',
    title: 'Прозрачное строительство',
    description:
      'Вы понимаете, что происходит на каждом этапе. Фиксированные обязательства, чёткая смета, регулярные отчёты о ходе работ.',
  },
  {
    number: '03',
    title: 'Свобода выбора',
    description:
      'От фундамента до финальных деталей интерьера — вы определяете уровень готовности и состав работ. Ваш дом строится вокруг вашего образа жизни.',
  },
];

export default function PhilosophySection() {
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
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    const items = sectionRef.current?.querySelectorAll('.reveal-item');
    items?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--warm-white)' }}
      aria-label="Философия VILLA CO-OP"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Top asymmetric layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-24 lg:mb-32 items-end">
          {/* Left: Headline */}
          <div>
            <div className="reveal-item mb-8">
              <span className="section-number">ФИЛОСОФИЯ</span>
            </div>
            <h2
              className="reveal-item font-serif leading-[1.1]"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
                fontWeight: 300,
                color: 'var(--charcoal)',
              }}
            >
              Больше, чем
              <br />
              <em>квадратные метры.</em>
            </h2>
          </div>

          {/* Right: Text */}
          <div className="reveal-item lg:pb-4">
            <p
              className="leading-relaxed mb-8"
              style={{
                color: 'var(--stone)',
                fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
                fontWeight: 300,
                maxWidth: '480px',
              }}
            >
              Дом определяется не только стенами и крышей. Его создаёт свет,
              пространство, приватность, материалы и то, как в нём разворачивается
              каждодневная жизнь.
            </p>
            <div className="divider" style={{ maxWidth: '320px' }} />
          </div>
        </div>

        {/* Editorial image + principles */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Large architectural image */}
          <div className="lg:col-span-7 img-reveal-container reveal-item rounded-none overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop"
              alt="Просторная терраса современной виллы с видом на природный ландшафт"
              className="w-full aspect-[4/3] lg:aspect-[16/11] object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Principles list */}
          <div className="lg:col-span-5 lg:pt-12 flex flex-col gap-10">
            {principles.map((principle, i) => (
              <div
                key={principle.number}
                className="reveal-item"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex items-start gap-6">
                  <span
                    className="label-text mt-1 flex-shrink-0"
                    style={{ color: 'var(--bronze)', fontSize: '0.6rem' }}
                  >
                    {principle.number}
                  </span>
                  <div>
                    <h3
                      className="font-serif mb-3"
                      style={{
                        fontSize: 'clamp(1.25rem, 2vw, 1.625rem)',
                        fontWeight: 400,
                        color: 'var(--charcoal)',
                      }}
                    >
                      {principle.title}
                    </h3>
                    <p
                      style={{
                        color: 'var(--stone)',
                        fontSize: '0.9375rem',
                        fontWeight: 300,
                        lineHeight: 1.75,
                      }}
                    >
                      {principle.description}
                    </p>
                  </div>
                </div>
                {i < principles.length - 1 && (
                  <div
                    className="mt-10 divider"
                    style={{ opacity: 0.3 }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
