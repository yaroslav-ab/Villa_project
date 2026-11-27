import { useState, useEffect, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqItems } from '../data/faq';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLElement | null)[]>([]);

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

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--warm-white)' }}
      aria-label="Часто задаваемые вопросы"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Header */}
          <div className="lg:col-span-4">
            <div className="reveal-item mb-6">
              <span className="section-number">FAQ</span>
            </div>
            <h2
              className="reveal-item font-serif leading-[1.1] mb-6"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 300,
                color: 'var(--charcoal)',
              }}
            >
              Ответы на
              <br />
              <em>частые вопросы.</em>
            </h2>
            <p
              className="reveal-item"
              style={{
                color: 'var(--stone)',
                fontSize: '0.9375rem',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              Не нашли ответ? Свяжитесь с нами — мы ответим на любой вопрос
              о проекте, строительстве и условиях.
            </p>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-8">
            <dl>
              {faqItems.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={i}
                    className="reveal-item border-b"
                    style={{
                      borderColor: 'rgba(165,163,155,0.25)',
                      transitionDelay: `${i * 40}ms`,
                    }}
                  >
                    <dt>
                      <button
                        onClick={() => toggle(i)}
                        className="w-full flex items-center justify-between py-5 text-left gap-4"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${i}`}
                        id={`faq-question-${i}`}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          className="font-serif"
                          style={{
                            color: isOpen ? 'var(--charcoal)' : 'var(--charcoal)',
                            fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
                            fontWeight: 400,
                            lineHeight: 1.4,
                            flex: 1,
                          }}
                        >
                          {item.question}
                        </span>
                        <div
                          className="flex-shrink-0 transition-transform duration-300"
                          style={{
                            transform: isOpen ? 'rotate(0deg)' : 'rotate(0deg)',
                          }}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus size={16} style={{ color: 'var(--bronze)' }} />
                          ) : (
                            <Plus size={16} style={{ color: 'var(--stone)' }} />
                          )}
                        </div>
                      </button>
                    </dt>
                    <dd
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      ref={(el) => { contentRefs.current[i] = el; }}
                      style={{
                        maxHeight: isOpen ? '600px' : '0',
                        overflow: 'hidden',
                        transition: 'max-height 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease',
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <p
                        style={{
                          color: 'var(--stone)',
                          fontSize: '0.9375rem',
                          fontWeight: 300,
                          lineHeight: 1.75,
                          paddingBottom: '20px',
                          paddingRight: '32px',
                        }}
                      >
                        {item.answer}
                      </p>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
