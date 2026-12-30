import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, RotateCcw } from 'lucide-react';
import { CRUST_UPGRADES, REGULAR_TOPPINGS, SPECIAL_TOPPINGS } from '../data/menuData';
import {
  applyPaymentMode,
  calculateCustomPizza,
  formatCurrency,
  normalizeCrustForSize,
} from '../utils/pricing';
import type { CrustId, PaymentMode, PizzaSize } from '../utils/pricing';

interface PizzaBuilderProps {
  paymentMode: PaymentMode;
  onAddCustomPizza: (item: {
    name: string;
    variantLabel: string;
    cashUnitPrice: number;
    details: string;
  }) => void;
}

export function PizzaBuilder({ paymentMode, onAddCustomPizza }: PizzaBuilderProps) {
  const [size, setSize] = useState<PizzaSize>('medium');
  const [crust, setCrust] = useState<CrustId>('original');
  const [regularToppings, setRegularToppings] = useState<string[]>(['Pepperoni']);
  const [specialToppings, setSpecialToppings] = useState<string[]>([]);
  const [extraCheese, setExtraCheese] = useState(false);
  const [extraSauce, setExtraSauce] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleSizeChange = (nextSize: PizzaSize) => {
    setSize(nextSize);
    setCrust((prev) => normalizeCrustForSize(nextSize, prev));
  };

  const toggleRegular = (topping: string) => {
    setRegularToppings((prev) =>
      prev.includes(topping) ? prev.filter((t) => t !== topping) : [...prev, topping]
    );
  };

  const toggleSpecial = (topping: string) => {
    setSpecialToppings((prev) =>
      prev.includes(topping) ? prev.filter((t) => t !== topping) : [...prev, topping]
    );
  };

  const handleReset = () => {
    setSize('medium');
    setCrust('original');
    setRegularToppings(['Pepperoni']);
    setSpecialToppings([]);
    setExtraCheese(false);
    setExtraSauce(false);
  };

  const breakdown = useMemo(
    () =>
      calculateCustomPizza({
        size,
        crust,
        regularToppings,
        specialToppings,
        extraCheese,
        extraSauce,
      }),
    [size, crust, regularToppings, specialToppings, extraCheese, extraSauce]
  );

  const selectedCrustObj = CRUST_UPGRADES.find((c) => c.id === crust) ?? CRUST_UPGRADES[0];
  const activeTotal = paymentMode === 'cash' ? breakdown.cashTotal : breakdown.cardTotal;

  const handleAddToTray = () => {
    const allToppings = [...regularToppings, ...specialToppings];
    const extras: string[] = [];
    if (extraCheese) extras.push('Extra Cheese');
    if (extraSauce) extras.push('Extra Sauce');

    const detailsParts = [
      selectedCrustObj.name,
      allToppings.length > 0 ? allToppings.join(', ') : 'Cheese Only',
      ...extras,
    ];

    onAddCustomPizza({
      name: 'Pizza Your Way',
      variantLabel: size === 'medium' ? '12" Medium' : '14" Large',
      cashUnitPrice: breakdown.cashTotal,
      details: detailsParts.join(' · '),
    });

    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px] items-start">
      {/* Left: Configuration Controls */}
      <div className="space-y-8">
        {/* Step 1: Size */}
        <div>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-1.5">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#FAF6F0]">
              01. Choose Size
            </h3>
            <span className="text-xs text-[#9E958B] tabular-price">
              1-Topping Base · {formatCurrency(applyPaymentMode(14.75, paymentMode))} /{' '}
              {formatCurrency(applyPaymentMode(17.75, paymentMode))}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { id: 'medium', title: '12" Medium', baseCash: 14.75, note: 'Serves 2–3' },
                { id: 'large', title: '14" Large', baseCash: 17.75, note: 'Serves 3–4' },
              ] as const
            ).map((opt) => {
              const selected = size === opt.id;
              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSizeChange(opt.id)}
                  aria-pressed={selected}
                  className={`flex min-h-[76px] flex-col justify-between gap-1.5 sm:flex-row sm:items-center rounded-[10px] border p-3.5 sm:p-4 text-left transition-colors ${
                    selected
                      ? 'border-[#F4A926] bg-[#211B13] text-[#FAF6F0]'
                      : 'border-white/[0.09] bg-[#161412] text-[#C6BEB4] hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="text-[15px] font-bold text-[#FAF6F0] whitespace-nowrap">
                      {opt.title}
                    </div>
                    <div className="text-xs text-[#9E958B]">{opt.note}</div>
                  </div>
                  <span className="text-sm font-bold text-[#F4A926] tabular-price">
                    {formatCurrency(applyPaymentMode(opt.baseCash, paymentMode))}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Crust Style */}
        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#FAF6F0]">
              02. Choose Crust Style
            </h3>
            <span className="text-xs text-[#9E958B]">Scratch-made dough</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {CRUST_UPGRADES.map((item) => {
              const disabled = item.mediumOnly && size === 'large';
              const selected = crust === item.id;
              const addCash = size === 'medium' ? item.medAdd : item.lgAdd;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  disabled={disabled}
                  whileTap={disabled ? undefined : { scale: 0.98 }}
                  onClick={() => setCrust(item.id)}
                  aria-pressed={selected}
                  className={`flex min-h-[76px] items-start justify-between gap-3 rounded-[10px] border p-4 text-left transition-colors ${
                    disabled
                      ? 'cursor-not-allowed border-white/[0.05] bg-[#12100F] opacity-45'
                      : selected
                        ? 'border-[#F4A926] bg-[#211B13]'
                        : 'border-white/[0.09] bg-[#161412] hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-[#FAF6F0]">{item.name}</div>
                    <div className="mt-1 text-xs leading-snug text-[#9E958B]">
                      {disabled ? 'Available on 12" Medium only' : item.detail}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#F4A926] tabular-price">
                    {disabled
                      ? '12" Only'
                      : addCash === 0
                        ? 'Included'
                        : `+${formatCurrency(applyPaymentMode(addCash, paymentMode))}`}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Regular Toppings */}
        <div>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#FAF6F0]">
              03. Regular Toppings ({regularToppings.length} selected)
            </h3>
            <span className="text-xs text-[#9E958B] tabular-price">
              2nd &amp; 3rd +$1.00 · 4th+ +{size === 'medium' ? '$2.00' : '$4.00'} each
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {REGULAR_TOPPINGS.map((topping) => {
              const selected = regularToppings.includes(topping);
              return (
                <motion.button
                  key={topping}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toggleRegular(topping)}
                  aria-pressed={selected}
                  className={`flex min-h-[44px] items-center justify-between rounded-[10px] border px-3.5 text-left text-sm font-medium transition-colors ${
                    selected
                      ? 'border-[#F4A926] bg-[#211B13] text-[#FAF6F0]'
                      : 'border-white/[0.08] bg-[#161412] text-[#C6BEB4] hover:border-white/20 hover:text-[#FAF6F0]'
                  }`}
                >
                  <span className="truncate">{topping}</span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#F4A926]" aria-hidden="true" />}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Special Toppings & Extras */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#FAF6F0]">
                04. Special Toppings
              </h3>
              <span className="text-xs text-[#F4A926] tabular-price">
                +{formatCurrency(applyPaymentMode(size === 'medium' ? 3.5 : 4.5, paymentMode))} each
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {SPECIAL_TOPPINGS.map((topping) => {
                const selected = specialToppings.includes(topping);
                return (
                  <motion.button
                    key={topping}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggleSpecial(topping)}
                    aria-pressed={selected}
                    className={`flex min-h-[44px] items-center justify-between rounded-[10px] border px-3.5 text-sm font-medium transition-colors ${
                      selected
                        ? 'border-[#F4A926] bg-[#211B13] text-[#FAF6F0]'
                        : 'border-white/[0.08] bg-[#161412] text-[#C6BEB4] hover:border-white/20'
                    }`}
                  >
                    <span>{topping}</span>
                    {selected && <Check className="h-3.5 w-3.5 text-[#F4A926]" aria-hidden="true" />}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#FAF6F0]">
                05. Extra Cheese &amp; Sauce
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setExtraCheese((v) => !v)}
                aria-pressed={extraCheese}
                className={`flex min-h-[46px] items-center justify-between rounded-[10px] border px-3.5 text-sm font-medium transition-colors ${
                  extraCheese
                    ? 'border-[#F4A926] bg-[#211B13] text-[#FAF6F0]'
                    : 'border-white/[0.08] bg-[#161412] text-[#C6BEB4] hover:border-white/20'
                }`}
              >
                <span>Extra Cheese</span>
                <span className="text-xs font-bold text-[#F4A926] tabular-price">
                  +{formatCurrency(applyPaymentMode(size === 'medium' ? 3.5 : 4.5, paymentMode))}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setExtraSauce((v) => !v)}
                aria-pressed={extraSauce}
                className={`flex min-h-[46px] items-center justify-between rounded-[10px] border px-3.5 text-sm font-medium transition-colors ${
                  extraSauce
                    ? 'border-[#F4A926] bg-[#211B13] text-[#FAF6F0]'
                    : 'border-white/[0.08] bg-[#161412] text-[#C6BEB4] hover:border-white/20'
                }`}
              >
                <span>Extra Sauce</span>
                <span className="text-xs font-bold text-[#F4A926] tabular-price">
                  +{formatCurrency(applyPaymentMode(size === 'medium' ? 0.75 : 1.0, paymentMode))}
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Live Receipt Summary */}
      <aside className="rounded-[14px] border border-white/[0.1] bg-[#161412] p-6 lg:sticky lg:top-24">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div>
            <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#FAF6F0]">
              Your Custom Pie
            </h3>
            <p className="text-xs text-[#9E958B]">
              {size === 'medium' ? '12" Medium' : '14" Large'} · {selectedCrustObj.name}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset custom pizza selections"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/10 text-[#9E958B] transition-colors hover:border-white/25 hover:text-[#FAF6F0]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Receipt Rule Itemized Breakdown */}
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[#C6BEB4]">
              {size === 'medium' ? '12" Medium' : '14" Large'} ({Math.min(3, Math.max(1, regularToppings.length))}{' '}
              Reg. Topping{regularToppings.length > 1 ? 's' : ''})
            </dt>
            <dd className="font-medium text-[#FAF6F0] tabular-price">
              {formatCurrency(applyPaymentMode(breakdown.basePrice, paymentMode))}
            </dd>
          </div>

          {breakdown.extraRegularPrice > 0 && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[#C6BEB4]">
                Extra Regular Toppings ({regularToppings.length - 3})
              </dt>
              <dd className="font-medium text-[#FAF6F0] tabular-price">
                +{formatCurrency(applyPaymentMode(breakdown.extraRegularPrice, paymentMode))}
              </dd>
            </div>
          )}

          {breakdown.crustPrice > 0 && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[#C6BEB4]">{selectedCrustObj.name}</dt>
              <dd className="font-medium text-[#FAF6F0] tabular-price">
                +{formatCurrency(applyPaymentMode(breakdown.crustPrice, paymentMode))}
              </dd>
            </div>
          )}

          {breakdown.specialToppingsPrice > 0 && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[#C6BEB4]">Special ({specialToppings.join(', ')})</dt>
              <dd className="font-medium text-[#FAF6F0] tabular-price">
                +{formatCurrency(applyPaymentMode(breakdown.specialToppingsPrice, paymentMode))}
              </dd>
            </div>
          )}

          {breakdown.extraCheesePrice > 0 && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[#C6BEB4]">Extra Cheese</dt>
              <dd className="font-medium text-[#FAF6F0] tabular-price">
                +{formatCurrency(applyPaymentMode(breakdown.extraCheesePrice, paymentMode))}
              </dd>
            </div>
          )}

          {breakdown.extraSaucePrice > 0 && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[#C6BEB4]">Extra Sauce</dt>
              <dd className="font-medium text-[#FAF6F0] tabular-price">
                +{formatCurrency(applyPaymentMode(breakdown.extraSaucePrice, paymentMode))}
              </dd>
            </div>
          )}
        </dl>

        {/* Selected Toppings List */}
        <div className="mt-4 border-t border-white/[0.07] pt-3.5 text-xs text-[#9E958B] leading-relaxed">
          <span className="font-semibold text-[#C6BEB4]">Toppings: </span>
          {regularToppings.length + specialToppings.length > 0
            ? [...regularToppings, ...specialToppings].join(', ')
            : 'Cheese Only'}
        </div>

        {/* Total */}
        <div className="mt-5 flex items-baseline justify-between border-t border-white/[0.1] pt-4">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-[#9E958B]">
              {paymentMode === 'cash' ? 'Cash Total (4% Off)' : 'Card Total'}
            </div>
            <div className="text-xs text-[#787068] tabular-price">
              {paymentMode === 'cash'
                ? `Card: ${formatCurrency(breakdown.cardTotal)}`
                : `Cash: ${formatCurrency(breakdown.cashTotal)}`}
            </div>
          </div>
          <div
            data-testid="custom-pizza-total"
            className="font-display text-3xl font-bold text-[#F4A926] tabular-price"
          >
            {formatCurrency(activeTotal)}
          </div>
        </div>

        <motion.button
          type="button"
          onClick={handleAddToTray}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className={`mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] px-4 text-sm font-bold transition-colors ${
            addedFeedback
              ? 'bg-emerald-600 text-white'
              : 'bg-[#E23421] text-[#FAF6F0] hover:bg-[#EE4230]'
          }`}
        >
          {addedFeedback ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added Custom Pizza to Tray</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Custom Pizza to Tray</span>
            </>
          )}
        </motion.button>
      </aside>
    </div>
  );
}
