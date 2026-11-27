import { useState, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { pricing, paymentTerms, DEMO_PRICE } from '../data/pricing';
import { constructionPackages } from '../data/packages';

type PaymentMode = 'standard' | 'monthly' | 'full_discount';

function formatPrice(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(amount));
}

function PaymentBar({
  segments,
}: {
  segments: { label: string; pct: number; color: string; amount: number }[];
}) {
  return (
    <div>
      {/* Bar */}
      <div
        className="flex h-2 w-full overflow-hidden mb-3"
        style={{ borderRadius: '1px', backgroundColor: 'rgba(165,163,155,0.2)' }}
        role="img"
        aria-label="Визуализация платёжного плана"
      >
        {segments.map((seg, i) => (
          <div
            key={i}
            style={{
              width: `${seg.pct}%`,
              backgroundColor: seg.color,
              transition: 'width 0.8s cubic-bezier(0.22,1,0.36,1)',
              height: '100%',
            }}
          />
        ))}
      </div>
      {/* Labels */}
      <div className="flex flex-col gap-2 mt-4">
        {segments.map((seg, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: seg.color,
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  color: 'var(--stone)',
                  fontSize: '0.8125rem',
                  fontWeight: 300,
                }}
              >
                {seg.label}
              </span>
            </div>
            <span
              className="font-serif"
              style={{
                color: 'var(--charcoal)',
                fontSize: '0.9375rem',
                fontWeight: 400,
              }}
            >
              {seg.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PricingSection() {
  const [activePackage, setActivePackage] = useState(0);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('standard');
  const [demoPrice, setDemoPrice] = useState(DEMO_PRICE);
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

  const P = pricing.pricesConfirmed ? (pricing.basePrice[constructionPackages[activePackage].id as keyof typeof pricing.basePrice] ?? demoPrice) : demoPrice;
  const isDemo = !pricing.pricesConfirmed;

  // Payment calculations
  const standardPlan = {
    initial: P * paymentTerms.standard.initial,
    during: P * paymentTerms.standard.during,
    final: P * paymentTerms.standard.final,
  };

  const monthlyPlan = {
    initial: P * paymentTerms.monthly.initial,
    during: P * paymentTerms.monthly.during,
    monthlyInstallment: P * paymentTerms.monthly.monthlyInstallmentRate,
    numInstallments: paymentTerms.monthly.calculatedInstallments,
    totalInstallments: P * paymentTerms.monthly.monthlyInstallmentRate * paymentTerms.monthly.calculatedInstallments,
    outstandingBalance: P * paymentTerms.monthly.outstandingBalance,
  };

  const fullPaymentPlan = {
    discountedPrice: P * (1 - paymentTerms.fullPaymentDiscount.discountRate),
    savings: P * paymentTerms.fullPaymentDiscount.discountRate,
    discountRate: paymentTerms.fullPaymentDiscount.discountRate * 100,
  };

  const getPaymentSegments = () => {
    if (paymentMode === 'standard') {
      return [
        { label: 'При старте строительства', pct: 50, color: 'var(--charcoal)', amount: standardPlan.initial },
        { label: 'В процессе строительства', pct: 30, color: 'var(--stone)', amount: standardPlan.during },
        { label: 'После получения ключей', pct: 20, color: 'var(--bronze)', amount: standardPlan.final },
      ];
    }
    if (paymentMode === 'monthly') {
      return [
        { label: 'При старте строительства', pct: 50, color: 'var(--charcoal)', amount: monthlyPlan.initial },
        { label: 'В процессе строительства', pct: 30, color: 'var(--stone)', amount: monthlyPlan.during },
        { label: `${monthlyPlan.numInstallments} ежемесячных платежа по 3%`, pct: 18, color: 'var(--bronze)', amount: monthlyPlan.totalInstallments },
        { label: 'Остаток (уточняется в договоре)', pct: 2, color: 'var(--olive)', amount: monthlyPlan.outstandingBalance },
      ];
    }
    // Full payment discount
    return [
      { label: 'Полная оплата в процессе строительства', pct: 80, color: 'var(--olive)', amount: fullPaymentPlan.discountedPrice },
      { label: 'Скидка 20%', pct: 20, color: 'rgba(102,111,89,0.3)', amount: fullPaymentPlan.savings },
    ];
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-28 lg:py-40"
      style={{ backgroundColor: 'var(--charcoal)' }}
      aria-label="Цены и условия"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="reveal-item mb-6">
            <span className="section-number" style={{ color: 'rgba(165,163,155,0.5)' }}>
              ЦЕНЫ
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="reveal-item font-serif leading-[1.1]"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
                fontWeight: 300,
                color: 'var(--warm-white)',
              }}
            >
              Выберите, как
              <br />
              <em>строится ваш дом.</em>
            </h2>
            <p
              className="reveal-item max-w-sm"
              style={{
                color: 'var(--stone)',
                fontSize: '0.9375rem',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              Гибкие пакеты строительства. Прозрачные этапы оплаты. Дом,
              построенный под ваши планы.
            </p>
          </div>
        </div>

        {/* Package comparison */}
        <div
          className="reveal-item grid lg:grid-cols-3 gap-px mb-16"
          style={{ backgroundColor: 'rgba(165,163,155,0.15)' }}
          role="list"
        >
          {constructionPackages.map((pkg, i) => (
            <button
              key={pkg.id}
              role="listitem"
              onClick={() => setActivePackage(i)}
              className="text-left p-6 lg:p-8 transition-colors duration-300"
              style={{
                backgroundColor:
                  activePackage === i ? 'rgba(247,246,242,0.05)' : 'var(--charcoal)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <span className="section-number block mb-4" style={{ color: 'var(--bronze)' }}>
                {pkg.number}
              </span>
              <h3
                className="font-serif mb-3"
                style={{
                  color: 'var(--warm-white)',
                  fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
                  fontWeight: activePackage === i ? 400 : 300,
                  lineHeight: 1.2,
                }}
              >
                {pkg.title}
              </h3>
              <p
                style={{
                  color: 'var(--stone)',
                  fontSize: '0.8125rem',
                  fontWeight: 300,
                  lineHeight: 1.65,
                }}
              >
                {pkg.description}
              </p>
              {pkg.highlighted && (
                <span
                  className="label-text mt-4 inline-block px-2.5 py-1"
                  style={{
                    backgroundColor: 'rgba(166,139,101,0.15)',
                    color: 'var(--bronze)',
                    fontSize: '0.5rem',
                  }}
                >
                  ПОПУЛЯРНЫЙ ВЫБОР
                </span>
              )}
              <ul className="mt-5 flex flex-col gap-2">
                {pkg.included.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={11} style={{ color: 'var(--olive)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                    <span style={{ color: 'var(--stone)', fontSize: '0.75rem', fontWeight: 300, lineHeight: 1.5 }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div
                className="mt-6 pt-4 border-t"
                style={{ borderColor: 'rgba(165,163,155,0.15)' }}
              >
                <span
                  className="font-serif italic"
                  style={{ color: 'rgba(247,246,242,0.5)', fontSize: '0.875rem' }}
                >
                  Индивидуальная смета
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Payment calculator */}
        <div
          className="reveal-item p-8 lg:p-12"
          style={{ backgroundColor: 'rgba(247,246,242,0.04)', border: '1px solid rgba(165,163,155,0.12)' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div>
              <h3
                className="font-serif mb-1"
                style={{
                  color: 'var(--warm-white)',
                  fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                  fontWeight: 300,
                }}
              >
                Калькулятор оплаты
              </h3>
              {isDemo && (
                <p
                  className="label-text"
                  style={{ color: 'var(--stone)', fontSize: '0.55rem' }}
                >
                  ⚠ ДЕМО-РЕЖИМ — введите реальную сумму проекта для расчёта
                </p>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Inputs */}
            <div>
              {/* Price input */}
              <div className="mb-8">
                <label
                  className="section-number block mb-3"
                  htmlFor="project-price"
                  style={{ color: 'var(--stone)' }}
                >
                  СТОИМОСТЬ ПРОЕКТА
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="project-price"
                    type="number"
                    value={demoPrice}
                    onChange={(e) => setDemoPrice(Number(e.target.value) || DEMO_PRICE)}
                    min={0}
                    step={100000}
                    className="flex-1 bg-transparent border-b py-2 font-serif text-2xl focus:outline-none"
                    style={{
                      color: 'var(--warm-white)',
                      borderColor: 'rgba(165,163,155,0.3)',
                      caretColor: 'var(--bronze)',
                    }}
                    aria-describedby="price-note"
                  />
                  <span style={{ color: 'var(--stone)', fontSize: '0.875rem' }}>
                    {pricing.currencySymbol}
                  </span>
                </div>
                {isDemo && (
                  <p
                    id="price-note"
                    style={{ color: 'var(--stone)', fontSize: '0.75rem', marginTop: '6px', fontWeight: 300 }}
                  >
                    Демонстрационная сумма. Не является реальной ценой виллы.
                  </p>
                )}
              </div>

              {/* Payment mode selector */}
              <div className="mb-8">
                <span className="section-number block mb-4" style={{ color: 'var(--stone)' }}>
                  ПЛАН ОПЛАТЫ
                </span>
                <div className="flex flex-col gap-2" role="radiogroup" aria-label="Выбор плана оплаты">
                  {[
                    { value: 'standard' as PaymentMode, label: 'Стандартный план (50 / 30 / 20)' },
                    { value: 'monthly' as PaymentMode, label: 'Ежемесячная рассрочка (3% в месяц)' },
                    { value: 'full_discount' as PaymentMode, label: 'Полная оплата — скидка 20%' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      role="radio"
                      aria-checked={paymentMode === opt.value}
                      onClick={() => setPaymentMode(opt.value)}
                      className="flex items-center gap-3 text-left py-3 px-4 transition-colors duration-200"
                      style={{
                        backgroundColor:
                          paymentMode === opt.value
                            ? 'rgba(247,246,242,0.07)'
                            : 'transparent',
                        border: `1px solid ${paymentMode === opt.value ? 'rgba(166,139,101,0.4)' : 'rgba(165,163,155,0.15)'}`,
                        cursor: 'pointer',
                      }}
                    >
                      <div
                        style={{
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          border: `2px solid ${paymentMode === opt.value ? 'var(--bronze)' : 'var(--stone)'}`,
                          backgroundColor: paymentMode === opt.value ? 'var(--bronze)' : 'transparent',
                          flexShrink: 0,
                          transition: 'all 0.2s ease',
                        }}
                        aria-hidden="true"
                      />
                      <span
                        style={{
                          color:
                            paymentMode === opt.value ? 'var(--warm-white)' : 'var(--stone)',
                          fontSize: '0.8125rem',
                          fontWeight: 300,
                          lineHeight: 1.4,
                        }}
                      >
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment visualization bar */}
              <PaymentBar segments={getPaymentSegments()} />
            </div>

            {/* Right: Breakdown */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="section-number block mb-4" style={{ color: 'var(--stone)' }}>
                  РАСЧЁТ
                </span>

                {paymentMode === 'standard' && (
                  <div className="flex flex-col gap-4">
                    {[
                      { label: 'При старте строительства (50%)', amount: standardPlan.initial },
                      { label: 'В процессе строительства (30%)', amount: standardPlan.during },
                      { label: 'После получения ключей (20%)', amount: standardPlan.final },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex justify-between items-baseline pb-3 border-b"
                        style={{ borderColor: 'rgba(165,163,155,0.12)' }}
                      >
                        <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300, flex: 1, paddingRight: '12px' }}>
                          {row.label}
                        </span>
                        <span className="font-serif" style={{ color: 'var(--warm-white)', fontSize: '1.0625rem', fontWeight: 400, whiteSpace: 'nowrap' }}>
                          {formatPrice(row.amount)} {pricing.currencySymbol}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between items-baseline pt-2">
                      <span className="label-text" style={{ color: 'var(--stone)' }}>ИТОГО</span>
                      <span className="font-serif" style={{ color: 'var(--warm-white)', fontSize: '1.25rem', fontWeight: 400 }}>
                        {formatPrice(P)} {pricing.currencySymbol}
                      </span>
                    </div>
                  </div>
                )}

                {paymentMode === 'monthly' && (
                  <div className="flex flex-col gap-4">
                    {[
                      { label: 'При старте строительства (50%)', amount: monthlyPlan.initial },
                      { label: 'В процессе строительства (30%)', amount: monthlyPlan.during },
                      { label: `${monthlyPlan.numInstallments} × ежемесячный платёж (3% = ${formatPrice(monthlyPlan.monthlyInstallment)} ${pricing.currencySymbol})`, amount: monthlyPlan.totalInstallments },
                      { label: 'Остаток после 6 месяцев (2%)', amount: monthlyPlan.outstandingBalance },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex justify-between items-baseline pb-3 border-b"
                        style={{ borderColor: 'rgba(165,163,155,0.12)' }}
                      >
                        <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300, flex: 1, paddingRight: '12px' }}>
                          {row.label}
                        </span>
                        <span className="font-serif" style={{ color: 'var(--warm-white)', fontSize: '1.0625rem', fontWeight: 400, whiteSpace: 'nowrap' }}>
                          {formatPrice(row.amount)} {pricing.currencySymbol}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between items-baseline pt-2">
                      <span className="label-text" style={{ color: 'var(--stone)' }}>ИТОГО</span>
                      <span className="font-serif" style={{ color: 'var(--warm-white)', fontSize: '1.25rem', fontWeight: 400 }}>
                        {formatPrice(P)} {pricing.currencySymbol}
                      </span>
                    </div>
                    <div
                      className="p-4 mt-2"
                      style={{ backgroundColor: 'rgba(166,139,101,0.08)', border: '1px solid rgba(166,139,101,0.2)' }}
                      role="note"
                    >
                      <p style={{ color: 'rgba(247,246,242,0.6)', fontSize: '0.75rem', fontWeight: 300, lineHeight: 1.65 }}>
                        ⚠ <strong style={{ fontWeight: 500 }}>Важно:</strong> 6 ежемесячных платежей по 3% = 18%. 
                        Оставшиеся 2% (остаток 20%-го взноса) подлежат оплате по условиям, 
                        зафиксированным в договоре. Точный график платежей должен быть 
                        подтверждён компанией в договоре.
                      </p>
                    </div>
                  </div>
                )}

                {paymentMode === 'full_discount' && (
                  <div className="flex flex-col gap-4">
                    <div
                      className="flex justify-between items-baseline pb-3 border-b"
                      style={{ borderColor: 'rgba(165,163,155,0.12)' }}
                    >
                      <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300 }}>
                        Полная стоимость до скидки
                      </span>
                      <span style={{ color: 'var(--stone)', fontSize: '0.9375rem', textDecoration: 'line-through' }}>
                        {formatPrice(P)} {pricing.currencySymbol}
                      </span>
                    </div>
                    <div
                      className="flex justify-between items-baseline pb-3 border-b"
                      style={{ borderColor: 'rgba(165,163,155,0.12)' }}
                    >
                      <span style={{ color: 'var(--stone)', fontSize: '0.8125rem', fontWeight: 300 }}>
                        Скидка 20% (оплата в процессе строительства)
                      </span>
                      <span className="font-serif" style={{ color: 'var(--olive)', fontSize: '1.0625rem', fontWeight: 400 }}>
                        −{formatPrice(fullPaymentPlan.savings)} {pricing.currencySymbol}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline pt-2">
                      <span className="label-text" style={{ color: 'var(--warm-white)' }}>ИТОГОВАЯ СУММА</span>
                      <span className="font-serif" style={{ color: 'var(--warm-white)', fontSize: '1.5rem', fontWeight: 400 }}>
                        {formatPrice(fullPaymentPlan.discountedPrice)} {pricing.currencySymbol}
                      </span>
                    </div>
                    <div
                      className="p-4 mt-2"
                      style={{ backgroundColor: 'rgba(102,111,89,0.1)', border: '1px solid rgba(102,111,89,0.2)' }}
                      role="note"
                    >
                      <p style={{ color: 'rgba(247,246,242,0.7)', fontSize: '0.75rem', fontWeight: 300, lineHeight: 1.65 }}>
                        Скидка применяется при условии полной оплаты согласованной стоимости 
                        проекта в период строительства. Условия применения скидки подтверждаются 
                        в договоре.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-auto pt-6 border-t" style={{ borderColor: 'rgba(165,163,155,0.15)' }}>
                <p
                  style={{ color: 'var(--stone)', fontSize: '0.75rem', fontWeight: 300, lineHeight: 1.7, marginBottom: '16px' }}
                >
                  Итоговая стоимость определяется на основе выбранной модели виллы, 
                  общей площади, пакета строительства и согласованных материалов. 
                  Расчёт является ориентировочным.
                </p>
                <button
                  className="btn-primary w-full justify-center"
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) {
                      const top = el.getBoundingClientRect().top + window.scrollY - 72;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }}
                >
                  Запросить детальную смету
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
