export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{ backgroundColor: 'var(--charcoal)', borderTop: '1px solid rgba(165,163,155,0.12)' }}
      role="contentinfo"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex flex-col leading-none mb-4"
              style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
            >
              <span
                className="font-serif"
                style={{ color: 'var(--warm-white)', fontSize: '1.375rem', fontWeight: 400, letterSpacing: '0.15em' }}
              >
                VILLA CO-OP
              </span>

            </button>
            <p
              style={{
                color: 'var(--stone)',
                fontSize: '0.8125rem',
                fontWeight: 300,
                lineHeight: 1.65,
                maxWidth: '220px',
              }}
            >
              Строительство современных вилл от фундамента до полной готовности.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span className="section-number block mb-4" style={{ color: 'rgba(165,163,155,0.5)' }}>
              РАЗДЕЛЫ
            </span>
            <nav aria-label="Нижняя навигация">
              <ul className="flex flex-col gap-2.5" role="list">
                {[
                  { label: 'Архитектура', id: 'architecture' },
                  { label: 'Строительство', id: 'construction' },
                  { label: 'Интерьеры', id: 'interiors' },
                  { label: 'Конфигурации', id: 'packages' },
                  { label: 'Цены', id: 'pricing' },
                  { label: 'О нас', id: 'about' },
                  { label: 'FAQ', id: 'faq' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      style={{
                        color: 'var(--stone)',
                        fontSize: '0.8125rem',
                        fontWeight: 300,
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--warm-white)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--stone)')}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <span className="section-number block mb-4" style={{ color: 'rgba(165,163,155,0.5)' }}>
              КОНТАКТЫ
            </span>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Телефон', value: '[Номер телефона]' },
                { label: 'Email', value: '[Email]' },
                { label: 'Telegram', value: '[Telegram]' },
              ].map((c) => (
                <div key={c.label}>
                  <span className="label-text block mb-0.5" style={{ color: 'rgba(165,163,155,0.45)', fontSize: '0.5rem' }}>
                    {c.label}
                  </span>
                  <span style={{ color: 'rgba(165,163,155,0.5)', fontSize: '0.8125rem', fontWeight: 300, fontStyle: 'italic' }}>
                    {c.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div>
            <span className="section-number block mb-4" style={{ color: 'rgba(165,163,155,0.5)' }}>
              НАЧАТЬ ПРОЕКТ
            </span>
            <p
              style={{
                color: 'var(--stone)',
                fontSize: '0.8125rem',
                fontWeight: 300,
                lineHeight: 1.65,
                marginBottom: '16px',
              }}
            >
              Готовы обсудить ваш проект? Запишитесь на первую консультацию.
            </p>
            <button
              className="btn-ghost text-xs py-2.5 px-4"
              onClick={() => scrollToSection('contact')}
            >
              Записаться на консультацию
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: 'rgba(165,163,155,0.12)' }}
        >
          <p
            style={{
              color: 'rgba(165,163,155,0.4)',
              fontSize: '0.6875rem',
              fontWeight: 300,
            }}
          >
            © {new Date().getFullYear()} VILLA CO-OP. Все права защищены.
          </p>
          <p
            style={{
              color: 'rgba(165,163,155,0.3)',
              fontSize: '0.6875rem',
              fontWeight: 300,
              fontStyle: 'italic',
            }}
          >
            Вся информация о ценах, сроках и условиях носит ориентировочный характер
            и подтверждается в договоре.
          </p>
        </div>
      </div>
    </footer>
  );
}
