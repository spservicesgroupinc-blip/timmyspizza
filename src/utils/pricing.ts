import type { MenuCategoryId, MenuItem } from '../data/menuData';

export type PaymentMode = 'cash' | 'card';
export type PizzaSize = 'medium' | 'large';
export type CrustId = 'original' | 'pan' | 'chicago' | 'gluten-friendly';

export interface CustomPizzaConfig {
  size: PizzaSize;
  crust: CrustId;
  regularToppings: string[];
  specialToppings: string[];
  extraCheese: boolean;
  extraSauce: boolean;
}

export interface CustomPizzaBreakdown {
  basePrice: number;
  extraRegularPrice: number;
  specialToppingsPrice: number;
  crustPrice: number;
  extraCheesePrice: number;
  extraSaucePrice: number;
  cashTotal: number;
  cardTotal: number;
}

export interface TrayItem {
  key: string;
  name: string;
  variantLabel: string;
  cashUnitPrice: number;
  quantity: number;
  details?: string;
}

export interface CateringFormData {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  guestCount: number;
  eventType: 'private' | 'corporate' | 'fundraiser' | 'wedding';
  selections: string[];
  notes: string;
}

export interface CateringValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CateringFormData, string>>;
}

/**
 * Printed menu prices reflect a 4% cash discount.
 * Card prices add 4% rounded cleanly to nearest cent.
 */
export function applyPaymentMode(cashPrice: number, mode: PaymentMode): number {
  if (mode === 'cash') {
    return Math.round(cashPrice * 100) / 100;
  }
  return Math.round(cashPrice * 1.04 * 100) / 100;
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/**
 * Calculates exact "Pizza Your Way" pricing from the Timmy's printed menu:
 * - 1 Regular Topping (or Cheese base): Med $14.75 / Lg $17.75
 * - 2 Regular Toppings: Med $15.75 / Lg $18.75
 * - 3 Regular Toppings: Med $16.75 / Lg $19.75
 * - 4th+ Regular Topping: +$2.00 Med / +$4.00 Lg each
 * - Special Toppings (Bacon, Chicken): +$3.50 Med / +$4.50 Lg each
 * - Extra Cheese: +$3.50 Med / +$4.50 Lg
 * - Extra Sauce: +$0.75 Med / +$1.00 Lg
 * - Crusts: Original $0, Pan +$3/$6, Chicago +$9/$10, Gluten Friendly (Med only) +$4
 */
export function calculateCustomPizza(config: CustomPizzaConfig): CustomPizzaBreakdown {
  const isMed = config.size === 'medium';
  const regCount = config.regularToppings.length;

  let basePrice = isMed ? 14.75 : 17.75;
  let extraRegularPrice = 0;

  if (regCount === 2) {
    basePrice = isMed ? 15.75 : 18.75;
  } else if (regCount >= 3) {
    basePrice = isMed ? 16.75 : 19.75;
    const extraCount = regCount - 3;
    extraRegularPrice = extraCount * (isMed ? 2.0 : 4.0);
  }

  const specialToppingsPrice = config.specialToppings.length * (isMed ? 3.5 : 4.5);

  let crustPrice = 0;
  if (config.crust === 'pan') {
    crustPrice = isMed ? 3.0 : 6.0;
  } else if (config.crust === 'chicago') {
    crustPrice = isMed ? 9.0 : 10.0;
  } else if (config.crust === 'gluten-friendly') {
    crustPrice = isMed ? 4.0 : 0;
  }

  const extraCheesePrice = config.extraCheese ? (isMed ? 3.5 : 4.5) : 0;
  const extraSaucePrice = config.extraSauce ? (isMed ? 0.75 : 1.0) : 0;

  const cashTotal =
    Math.round(
      (basePrice +
        extraRegularPrice +
        specialToppingsPrice +
        crustPrice +
        extraCheesePrice +
        extraSaucePrice) *
        100
    ) / 100;

  return {
    basePrice,
    extraRegularPrice,
    specialToppingsPrice,
    crustPrice,
    extraCheesePrice,
    extraSaucePrice,
    cashTotal,
    cardTotal: applyPaymentMode(cashTotal, 'card'),
  };
}

export function normalizeCrustForSize(size: PizzaSize, crust: CrustId): CrustId {
  if (size === 'large' && crust === 'gluten-friendly') {
    return 'original';
  }
  return crust;
}

export function filterMenuItems(
  items: MenuItem[],
  activeCategory: MenuCategoryId,
  query: string
): MenuItem[] {
  const trimmed = query.trim().toLowerCase();
  if (trimmed.length > 0) {
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        (item.kicker && item.kicker.toLowerCase().includes(trimmed))
    );
  }
  return items.filter((item) => item.category === activeCategory);
}

export function calculateTrayTotals(items: TrayItem[]) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cashSubtotal =
    Math.round(items.reduce((sum, item) => sum + item.cashUnitPrice * item.quantity, 0) * 100) / 100;
  const cardSubtotal = applyPaymentMode(cashSubtotal, 'card');
  const cashSavings = Math.round((cardSubtotal - cashSubtotal) * 100) / 100;

  return { itemCount, cashSubtotal, cardSubtotal, cashSavings };
}

export function validateCateringForm(data: CateringFormData): CateringValidationResult {
  const errors: Partial<Record<keyof CateringFormData, string>> = {};

  if (data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.eventDate.trim()) {
    errors.eventDate = 'Choose a target event date.';
  }

  if (!Number.isFinite(data.guestCount) || data.guestCount < 10 || data.guestCount > 1000) {
    errors.guestCount = 'Guest count must be between 10 and 1,000.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateInquiryReference(name: string, eventDate: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? 'T')
    .join('')
    .slice(0, 2)
    .padEnd(2, 'T');
  const dateDigits = eventDate.replace(/\D/g, '').slice(-4).padStart(4, '2026');
  return `TPB-${initials}-${dateDigits}`;
}
