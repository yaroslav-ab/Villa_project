import { useEffect, useRef } from 'react';
import { processStages } from '../data/process';

export default function ConstructionTimeline() {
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
      id="process"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--warm-white)' }}
      aria-label="Этапы строительного процесса"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="mb-16 lg:mb-20">
          <div className="reveal-item mb-6">
            <span className="section-number">ПРОЦЕСС</span>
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
              От первой встречи
              <br />
              <em>до передачи ключей.</em>
            </h2>
            <p
              className="reveal-item max-w-sm"
              style={{ color: 'var(--stone)', fontSize: '0.9375rem', fontWeight: 300, lineHeight: 1.75 }}
            >
              Мы ведём каждый проект прозрачно и последовательно. Вы понимаете,
              что происходит на каждом этапе.
            </p>
          </div>
        </div>

        {/* Timeline grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0">
          {processStages.map((stage, i) => (
            <div
              key={stage.number}
              className="reveal-item relative"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Connector line (desktop) */}
              {i < processStages.length - 1 && (
                <div
                  className="hidden lg:block absolute top-5 right-0 w-px h-full"
                  style={{ backgroundColor: 'rgba(165,163,155,0.2)' }}
                  aria-hidden="true"
                />
              )}

              <div
                className="p-5 lg:p-6 border-b lg:border-b-0 lg:border-r"
                style={{ borderColor: 'rgba(165,163,155,0.2)' }}
              >
                {/* Number dot */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center"
                    style={{
                      border: '1px solid rgba(165,163,155,0.4)',
                    }}
                  >
                    <span
                      className="label-text"
                      style={{ color: 'var(--bronze)', fontSize: '0.55rem' }}
                    >
                      {stage.number}
                    </span>
                  </div>
                </div>

                <h3
                  className="font-serif mb-2"
                  style={{
                    color: 'var(--charcoal)',
                    fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)',
                    fontWeight: 400,
                    lineHeight: 1.3,
                  }}
                >
                  {stage.title}
                </h3>
                <p
                  style={{
                    color: 'var(--stone)',
                    fontSize: '0.8125rem',
                    fontWeight: 300,
                    lineHeight: 1.65,
                  }}
                >
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div
          className="reveal-item mt-12 p-5"
          style={{ backgroundColor: 'var(--ivory)', borderLeft: '2px solid rgba(165,163,155,0.4)' }}
          role="note"
        >
          <p style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300, lineHeight: 1.7 }}>
            Состав и последовательность этапов, а также сроки выполнения работ 
            согласовываются индивидуально и фиксируются в договоре. 
            Мы не гарантируем фиксированные сроки строительства без подтверждённых 
            данных по конкретному проекту.
          </p>
        </div>
      </div>
    </section>
  );
}
