import { useState, useEffect, useRef } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { contactMethods, villaTypes } from '../data/company';

interface FormData {
  name: string;
  phone: string;
  email: string;
  contactMethod: string;
  villaType: string;
  package: string;
  budget: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

const DEMO_MODE = true; // Set to false and implement real backend when ready

export default function ContactForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    contactMethod: '',
    villaType: '',
    package: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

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

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Введите ваше имя';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите номер телефона';
    } else if (!/^[\d\s\+\-\(\)]{7,20}$/.test(formData.phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState('loading');

    if (DEMO_MODE) {
      // Demo mode: simulate successful submission
      await new Promise((res) => setTimeout(res, 1500));
      setSubmitState('success');
      return;
    }

    // TODO: Replace with actual form submission endpoint
    // Example: POST to /api/contact or a form service like Formspree/EmailJS
    try {
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      // if (!response.ok) throw new Error('Submission failed');
      setSubmitState('success');
    } catch {
      setSubmitState('error');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    backgroundColor: 'transparent',
    borderBottom: '1px solid rgba(165,163,155,0.4)',
    borderTop: 'none',
    borderLeft: 'none',
    borderRight: 'none',
    padding: '12px 0',
    color: 'var(--warm-white)',
    fontSize: '0.9375rem',
    fontFamily: 'Manrope, sans-serif',
    fontWeight: 300,
    outline: 'none',
    transition: 'border-color 0.3s ease',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'Manrope, sans-serif',
    fontSize: '0.5625rem',
    fontWeight: 600,
    letterSpacing: '0.2em',
    textTransform: 'uppercase' as const,
    color: 'var(--stone)',
    marginBottom: '6px',
  };

  const errorStyle: React.CSSProperties = {
    color: '#E88A6A',
    fontSize: '0.75rem',
    fontWeight: 300,
    marginTop: '4px',
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 lg:py-40 relative"
      style={{ backgroundColor: 'var(--charcoal)' }}
      aria-label="Форма обратной связи"
    >
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=70&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Header */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="reveal-item mb-6">
                <span className="section-number" style={{ color: 'rgba(165,163,155,0.5)' }}>
                  КОНТАКТ
                </span>
              </div>
              <h2
                className="reveal-item font-serif leading-[1.1] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                  fontWeight: 300,
                  color: 'var(--warm-white)',
                }}
              >
                Ваш будущий дом
                <br />
                <em>начинается с разговора.</em>
              </h2>
              <p
                className="reveal-item mb-12"
                style={{
                  color: 'var(--stone)',
                  fontSize: '0.9375rem',
                  fontWeight: 300,
                  lineHeight: 1.75,
                  maxWidth: '420px',
                }}
              >
                Расскажите, что вы задумали. Мы поможем разобраться в
                возможностях, вариантах строительства и следующих шагах.
              </p>

              {DEMO_MODE && (
                <div
                  className="reveal-item p-4 mb-8"
                  style={{ backgroundColor: 'rgba(166,139,101,0.1)', border: '1px solid rgba(166,139,101,0.2)' }}
                  role="note"
                >
                  <p style={{ color: 'rgba(247,246,242,0.6)', fontSize: '0.75rem', fontWeight: 300, lineHeight: 1.65 }}>
                    <strong style={{ fontWeight: 500 }}>DEMO MODE:</strong> Форма настроена для демонстрации.
                    Подключите реальный backend для отправки заявок.
                  </p>
                </div>
              )}
            </div>

            {/* Contact links (placeholders) */}
            <div
              className="reveal-item pt-8 border-t"
              style={{ borderColor: 'rgba(165,163,155,0.15)' }}
            >
              <span className="section-number block mb-4" style={{ color: 'rgba(165,163,155,0.5)' }}>
                ПРЯМЫЕ КОНТАКТЫ
              </span>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Телефон', value: '[Номер телефона]' },
                  { label: 'Telegram', value: '[Ник в Telegram]' },
                  { label: 'WhatsApp', value: '[Номер WhatsApp]' },
                  { label: 'Email', value: '[Email адрес]' },
                ].map((contact) => (
                  <div key={contact.label} className="flex items-baseline gap-3">
                    <span
                      className="label-text flex-shrink-0"
                      style={{ color: 'rgba(165,163,155,0.5)', fontSize: '0.5rem', minWidth: '64px' }}
                    >
                      {contact.label}
                    </span>
                    <span
                      style={{
                        color: 'rgba(247,246,242,0.4)',
                        fontSize: '0.875rem',
                        fontStyle: 'italic',
                        fontWeight: 300,
                      }}
                    >
                      {contact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-item">
            {submitState === 'success' ? (
              <div
                className="flex flex-col items-center justify-center text-center h-full py-20"
                aria-live="polite"
              >
                <CheckCircle2
                  size={48}
                  style={{ color: 'var(--olive)' }}
                  className="mb-6"
                  aria-hidden="true"
                />
                <h3
                  className="font-serif mb-4"
                  style={{
                    color: 'var(--warm-white)',
                    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                    fontWeight: 300,
                  }}
                >
                  Заявка отправлена.
                </h3>
                <p
                  style={{
                    color: 'var(--stone)',
                    fontSize: '0.9375rem',
                    fontWeight: 300,
                    lineHeight: 1.75,
                    maxWidth: '340px',
                  }}
                >
                  Мы свяжемся с вами в ближайшее время для обсуждения
                  вашего проекта.
                </p>
                {DEMO_MODE && (
                  <p
                    style={{ color: 'rgba(165,163,155,0.5)', fontSize: '0.75rem', marginTop: '16px' }}
                  >
                    (Демо-режим: реальная отправка не выполнена)
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Форма консультации">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                  {/* Name */}
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-name" style={labelStyle}>
                      Имя *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Как вас зовут?"
                      autoComplete="name"
                      style={{
                        ...inputStyle,
                        borderColor: errors.name ? '#E88A6A' : 'rgba(165,163,155,0.4)',
                      }}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" style={errorStyle} role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" style={labelStyle}>
                      Телефон *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 (___) __-___-____"
                      autoComplete="tel"
                      style={{
                        ...inputStyle,
                        borderColor: errors.phone ? '#E88A6A' : 'rgba(165,163,155,0.4)',
                      }}
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" style={errorStyle} role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>
                      Email (необязательно)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@mail.com"
                      autoComplete="email"
                      style={{
                        ...inputStyle,
                        borderColor: errors.email ? '#E88A6A' : 'rgba(165,163,155,0.4)',
                      }}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" style={errorStyle} role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Preferred contact */}
                  <div>
                    <label htmlFor="contact-method" style={labelStyle}>
                      Предпочтительный способ связи
                    </label>
                    <select
                      id="contact-method"
                      name="contactMethod"
                      value={formData.contactMethod}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        cursor: 'pointer',
                      }}
                    >
                      <option value="" style={{ backgroundColor: 'var(--charcoal)' }}>Выберите...</option>
                      {contactMethods.map((m) => (
                        <option key={m.value} value={m.value} style={{ backgroundColor: 'var(--charcoal)' }}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Villa type */}
                  <div>
                    <label htmlFor="villa-type" style={labelStyle}>
                      Желаемый тип виллы
                    </label>
                    <select
                      id="villa-type"
                      name="villaType"
                      value={formData.villaType}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        cursor: 'pointer',
                      }}
                    >
                      <option value="" style={{ backgroundColor: 'var(--charcoal)' }}>Выберите...</option>
                      {villaTypes.map((t) => (
                        <option key={t.value} value={t.value} style={{ backgroundColor: 'var(--charcoal)' }}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Package */}
                  <div>
                    <label htmlFor="package-select" style={labelStyle}>
                      Пакет строительства
                    </label>
                    <select
                      id="package-select"
                      name="package"
                      value={formData.package}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        cursor: 'pointer',
                      }}
                    >
                      <option value="" style={{ backgroundColor: 'var(--charcoal)' }}>Выберите...</option>
                      <option value="custom" style={{ backgroundColor: 'var(--charcoal)' }}>Строительство по проекту</option>
                      <option value="plastered" style={{ backgroundColor: 'var(--charcoal)' }}>Готово под отделку</option>
                      <option value="turnkey" style={{ backgroundColor: 'var(--charcoal)' }}>Вилла под ключ</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div>
                    <label htmlFor="budget" style={labelStyle}>
                      Ориентировочный бюджет (необязательно)
                    </label>
                    <input
                      id="budget"
                      type="text"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="Укажите ориентировочную сумму"
                      style={inputStyle}
                    />
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" style={labelStyle}>
                      Сообщение
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Расскажите о своём видении дома, пожеланиях по площади, планировке или любых других деталях..."
                      rows={4}
                      style={{
                        ...inputStyle,
                        resize: 'vertical',
                        minHeight: '100px',
                      }}
                    />
                  </div>
                </div>

                {submitState === 'error' && (
                  <div
                    className="flex items-center gap-2 mb-6 p-4"
                    style={{ backgroundColor: 'rgba(232,138,106,0.1)', border: '1px solid rgba(232,138,106,0.3)' }}
                    role="alert"
                  >
                    <AlertCircle size={16} style={{ color: '#E88A6A', flexShrink: 0 }} aria-hidden="true" />
                    <p style={{ color: '#E88A6A', fontSize: '0.8125rem', fontWeight: 300 }}>
                      Произошла ошибка. Попробуйте ещё раз или свяжитесь с нами напрямую.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary w-full justify-center"
                  disabled={submitState === 'loading'}
                  aria-busy={submitState === 'loading'}
                >
                  {submitState === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      Отправка...
                    </>
                  ) : (
                    <>
                      Запросить консультацию
                      <Send size={14} aria-hidden="true" />
                    </>
                  )}
                </button>

                <p
                  style={{
                    color: 'rgba(165,163,155,0.5)',
                    fontSize: '0.6875rem',
                    fontWeight: 300,
                    marginTop: '12px',
                    lineHeight: 1.6,
                  }}
                >
                  Нажимая кнопку, вы соглашаетесь с тем, что мы можем связаться
                  с вами для обсуждения вашего запроса.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
