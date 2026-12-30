import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/menuData';
import {
  applyPaymentMode,
  calculateCustomPizza,
  calculateTrayTotals,
  filterMenuItems,
  normalizeCrustForSize,
  validateCateringForm,
} from './pricing';

test('applyPaymentMode preserves cash price and adds 4% for card', () => {
  assert.equal(applyPaymentMode(19.75, 'cash'), 19.75);
  assert.equal(applyPaymentMode(19.75, 'card'), 20.54);
  assert.equal(applyPaymentMode(8.99, 'card'), 9.35);
});

test('calculateCustomPizza matches printed menu tiers for 12" Medium and 14" Large', () => {
  const med1 = calculateCustomPizza({
    size: 'medium',
    crust: 'original',
    regularToppings: ['Pepperoni'],
    specialToppings: [],
    extraCheese: false,
    extraSauce: false,
  });
  assert.equal(med1.cashTotal, 14.75);

  const lg3 = calculateCustomPizza({
    size: 'large',
    crust: 'original',
    regularToppings: ['Sausage', 'Pepperoni', 'Onions'],
    specialToppings: [],
    extraCheese: false,
    extraSauce: false,
  });
  assert.equal(lg3.cashTotal, 19.75);

  // 14" Large, Chicago Style (+$10), 2 regular ($18.75), 1 special (+$4.50), Extra Cheese (+$4.50) = $37.75
  const lgChicago = calculateCustomPizza({
    size: 'large',
    crust: 'chicago',
    regularToppings: ['Sausage', 'Pepperoni'],
    specialToppings: ['Bacon'],
    extraCheese: true,
    extraSauce: false,
  });
  assert.equal(lgChicago.cashTotal, 37.75);
  assert.equal(lgChicago.cardTotal, 39.26);

  // 12" Med, 5 regular toppings ($16.75 + 2*$2.00 = $20.75) + Gluten Friendly (+$4.00) + Extra Sauce (+$0.75) = $25.50
  const medGf = calculateCustomPizza({
    size: 'medium',
    crust: 'gluten-friendly',
    regularToppings: ['Sausage', 'Pepperoni', 'Onions', 'Mushrooms', 'Green Peppers'],
    specialToppings: [],
    extraCheese: false,
    extraSauce: true,
  });
  assert.equal(medGf.cashTotal, 25.5);
});

test('normalizeCrustForSize prevents gluten-friendly on 14" Large', () => {
  assert.equal(normalizeCrustForSize('large', 'gluten-friendly'), 'original');
  assert.equal(normalizeCrustForSize('medium', 'gluten-friendly'), 'gluten-friendly');
  assert.equal(normalizeCrustForSize('large', 'chicago'), 'chicago');
});

test('filterMenuItems searches across all categories when query is non-empty', () => {
  const trainWreck = filterMenuItems(MENU_ITEMS, 'bbq-wings', 'Train Wreck');
  assert.equal(trainWreck.length, 1);
  assert.equal(trainWreck[0]?.id, 'pizza-train-wreck');

  const noResults = filterMenuItems(MENU_ITEMS, 'signature-pizzas', 'sushi');
  assert.equal(noResults.length, 0);
});

test('calculateTrayTotals computes count, cash subtotal, card subtotal, and savings', () => {
  const totals = calculateTrayTotals([
    { key: '1', name: 'Pulled Pork Sandwich', variantLabel: 'Sandwich', cashUnitPrice: 8.99, quantity: 2 },
    { key: '2', name: 'Rib Tips', variantLabel: 'Order', cashUnitPrice: 10.99, quantity: 1 },
  ]);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.cashSubtotal, 28.97);
  assert.equal(totals.cardSubtotal, 30.13);
  assert.equal(totals.cashSavings, 1.16);
});

test('validateCateringForm catches invalid fields and passes valid inquiries', () => {
  const bad = validateCateringForm({
    name: 'A',
    phone: '123',
    email: 'not-an-email',
    eventDate: '',
    guestCount: 5,
    eventType: 'private',
    selections: [],
    notes: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.eventDate);
  assert.ok(bad.errors.guestCount);

  const good = validateCateringForm({
    name: 'Alex Morgan',
    phone: '(260) 555-0199',
    email: 'alex@garrett.org',
    eventDate: '2027-06-15',
    guestCount: 75,
    eventType: 'fundraiser',
    selections: ['Pulled Pork BBQ'],
    notes: 'School team fundraiser',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});
