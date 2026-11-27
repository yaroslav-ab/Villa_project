// PRICING CONFIGURATION

// Replace null values with actual prices when provided by the company
// All prices should be in the agreed currency

export interface PricingConfig {
  currency: string;
  currencySymbol: string;
  // Set to true only when actual prices are confirmed by the company
  pricesConfirmed: boolean;
  // Base price per m² for each package — set to null until confirmed
  pricePerSqm: {
    custom: number | null;
    plastered: number | null;
    turnkey: number | null;
  };
  // Fixed villa prices if applicable — set to null until confirmed
  basePrice: {
    custom: number | null;
    plastered: number | null;
    turnkey: number | null;
  };
}

export const pricing: PricingConfig = {
  currency: 'KGS', // PLACEHOLDER — confirm actual currency
  currencySymbol: '₸', // PLACEHOLDER — confirm currency symbol
  pricesConfirmed: false,
  pricePerSqm: {
    custom: null,   // PLACEHOLDER — price per m² for custom construction
    plastered: null, // PLACEHOLDER — price per m² for plastered walls stage
    turnkey: null,   // PLACEHOLDER — price per m² for turnkey villa
  },
  basePrice: {
    custom: null,   // PLACEHOLDER — base price for custom villa
    plastered: null, // PLACEHOLDER — base price for plastered stage villa
    turnkey: null,   // PLACEHOLDER — base price for turnkey villa
  },
};

// PAYMENT TERMS — Actual business terms from the company
export const paymentTerms = {
  // Standard payment plan
  standard: {
    initial: 0.50,        // 50% at the start of construction
    during: 0.30,         // 30% during construction
    final: 0.20,          // 20% after receiving keys
  },
  // Monthly installment option
  monthly: {
    initial: 0.50,        // 50% at the start of construction
    during: 0.30,         // 30% during construction
    // Remaining 20% in monthly installments of 3% each
    monthlyInstallmentRate: 0.03, // 3% of original contract price per month
    // 6 installments × 3% = 18%; outstanding balance = 2%
    // IMPORTANT: This creates an outstanding 2% balance
    // The exact payment schedule must be confirmed in the contract
    calculatedInstallments: 6,    // 6 × 3% = 18%
    outstandingBalance: 0.02,     // 2% remaining after installments
  },
  // Full payment discount during construction
  fullPaymentDiscount: {
    discountRate: 0.20,   // 20% discount
    // Effective price multiplier = 0.80
    // This is subject to company's confirmed contractual terms
  },
};

export const DEMO_PRICE = 15_000_000; // Demonstration amount — NOT a real villa price
