import { DishPhoto } from './DishPhoto';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  ASSETS,
  BUSINESS_INFO,
  CRUST_UPGRADES,
  DIPPING_SAUCES,
  MENU_CATEGORIES,
  MENU_ITEMS,
} from '../data/menuData';
import type { MenuCategoryId, MenuItem } from '../data/menuData';
import { applyPaymentMode, filterMenuItems, formatCurrency } from '../utils/pricing';
import type { PaymentMode } from '../utils/pricing';
import { PizzaBuilder } from './PizzaBuilder';

interface FullMenuSectionProps {
  activeCategory: MenuCategoryId;
  onSelectCategory: (cat: MenuCategoryId) => void;
  paymentMode: PaymentMode;
  onChangePaymentMode: (mode: PaymentMode) => void;
  trayCount: number;
  traySubtotalDisplay: string;
  onOpenTray: () => void;
  onAddItem: (item: {
    key: string;
    name: string;
    variantLabel: string;
    cashUnitPrice: number;
    details?: string;
  }) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const CATEGORY_SHOWCASE: Partial<
  Record<
    MenuCategoryId,
    {
      image: string;
      alt: string;
      kicker: string;
      heading: string;
      detail: string;
    }
  >
> = {
  'signature-pizzas': {
    image: ASSETS.chicagoPizza,
    alt: 'Massive Chicago-style double-crust pizza baked golden in a cast iron pan',
    kicker: 'Scratch Dough & Sauce',
    heading: 'Upgrade Any Pie to Chicago Style or Original Pan',
    detail:
      'Add Timmy’s Original Pan (+$3 Med / +$6 Lg), massive double-crust Chicago Style (+$9 Med / +$10 Lg), or Gluten Friendly 12" Thin (+$4).',
  },
  'bbq-wings': {
    image: ASSETS.bbqPlatter,
    alt: 'Hickory-smoked pulled pork sandwich, caramelized rib tips, and smoked jumbo wings',
    kicker: 'Real Hickory Hardwood',
    heading: 'Competition-Tested Smoke, Served Daily',
    detail: BUSINESS_INFO.smokeNotice,
  },
  'italian-subs': {
    image: ASSETS.grinderSub,
    alt: 'Twelve-inch Italian Grinder submarine sandwich on freshly baked Old World French bread',
    kicker: 'Baked From Scratch',
    heading: 'House-Baked French Bread — The Old World Way',
    detail:
      'Every whole sub measures roughly 12 inches. Extra vegetables +$0.75 half / +$1.00 whole · Extra meat or cheese +$2.00 half / +$3.00 whole.',
  },
  'rolls-sides': {
    image: ASSETS.sausageRoll,
    alt: 'Golden baked homemade pizza-dough sausage roll cut diagonally to show sausage, onions and melted mozzarella',
    kicker: 'Baked Fresh To Order',
    heading: 'Scratch Pizza-Dough Rolls & 75¢ House Dips',
    detail:
      'Rolled to order in our homemade pizza dough and baked golden — pair with BBQ sauce, Garlic Butter, Nacho Cheese, Ranch, or Bleu Cheese.',
  },
};

export function FullMenuSection({
  activeCategory,
  onSelectCategory,
  paymentMode,
  onChangePaymentMode,
  trayCount,
  traySubtotalDisplay,
  onOpenTray,
  onAddItem,
}: FullMenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const isSearching = searchQuery.trim().length > 0;
  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const currentCategoryObj =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0];
  const showcase = !isSearching ? CATEGORY_SHOWCASE[activeCategory] : undefined;

  const handleAddVariant = (item: MenuItem, variantLabel: string, cashPrice: number) => {
    const key = `${item.id}::${variantLabel}`;
    onAddItem({
      key,
      name: item.name,
      variantLabel,
      cashUnitPrice: cashPrice,
    });
    setAddedKey(key);
    window.setTimeout(() => {
      setAddedKey((curr) => (curr === key ? null : curr));
    }, 1050);
  };

  return (
    <section id="menu" className="scroll-mt-20 border-t border-white/[0.06] bg-[#0E0D0C] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4A926]">
              Full Kitchen Menu
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FAF6F0]">
              Scratch Pizza, Pit BBQ &amp; Subs
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#A8A096]">
              Every price below reflects Timmy&apos;s printed menu. Switch between Cash (4% discount)
              and Card pricing anytime, or add dishes to your order tray to plan carryout.
            </p>
          </div>

          {/* Interactive Cash / Card Toggle + Tray Trigger */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <div
              role="group"
              aria-label="Pricing mode"
              className="grid grid-cols-2 sm:inline-flex items-center rounded-[10px] border border-white/[0.1] bg-[#161412] p-1"
            >
              {(
                [
                  { id: 'cash', label: 'Cash (4% Off)' },
                  { id: 'card', label: 'Card (+4%)' },
                ] as const
              ).map((mode) => {
                const active = paymentMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onChangePaymentMode(mode.id)}
                    aria-pressed={active}
                    className={`relative min-h-[42px] sm:min-h-[38px] rounded-[8px] px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active ? 'text-[#120F0C]' : 'text-[#B5ADA3] hover:text-[#FAF6F0]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricingModePill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-[8px] bg-[#F4A926]"
                      />
                    )}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              onClick={onOpenTray}
              whileTap={{ scale: 0.97 }}
              aria-label={`Open order tray with ${trayCount} items`}
              className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[10px] border border-white/14 bg-[#161412] px-4 text-sm font-semibold text-[#FAF6F0] whitespace-nowrap transition-colors hover:border-[#F4A926]/55"
            >
              <ShoppingBag className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
              <span>Order Tray</span>
              <span className="text-[#F4A926] tabular-price">
                ({trayCount}
                {trayCount > 0 ? ` · ${traySubtotalDisplay}` : ''})
              </span>
            </motion.button>
          </div>
        </div>

        {/* Search Input + Category Tab Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="swipe-track -mx-5 flex items-center gap-1.5 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 lg:pb-0"
          >
            {MENU_CATEGORIES.map((cat) => {
              const selected = !isSearching && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setSearchQuery('');
                    onSelectCategory(cat.id);
                  }}
                  className={`relative min-h-[44px] shrink-0 rounded-[10px] px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                    selected
                      ? 'text-[#FAF6F0]'
                      : 'text-[#9E958B] hover:text-[#FAF6F0] hover:bg-white/[0.04]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="menuCategoryHighlight"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[10px] border border-[#F4A926]/40 bg-[#1D1916]"
                    />
                  )}
                  <span className="relative z-10">{cat.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Search Field */}
          <div className="relative w-full lg:w-[300px] shrink-0">
            <label htmlFor="menu-search-input" className="sr-only">
              Search menu items
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787068]"
              aria-hidden="true"
            />
            <input
              id="menu-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Train Wreck, wings, subs..."
              className="min-h-[46px] w-full rounded-[10px] border border-white/[0.11] bg-[#161412] pl-10 pr-10 text-base sm:text-sm text-[#FAF6F0] placeholder:text-[#787068] transition-colors focus:border-[#F4A926] focus:outline-none"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear menu search"
                className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#9E958B] hover:text-[#FAF6F0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Subtitle / Search Status */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#FAF6F0]">
              {isSearching
                ? `Search Results for “${searchQuery.trim()}”`
                : currentCategoryObj.label}
            </h3>
            <p className="mt-0.5 text-sm text-[#9E958B]">
              {isSearching
                ? `${filteredItems.length} matching item${filteredItems.length === 1 ? '' : 's'} across the full menu`
                : currentCategoryObj.subtitle}
            </p>
          </div>
        </div>

        {/* Active Panel Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isSearching ? `search-${searchQuery}` : activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="mt-7"
          >
            {/* Optional Culinary Feature Banner */}
            {showcase && (
              <div className="mb-8 grid overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#161412] md:grid-cols-[320px_1fr] items-stretch">
                <div className="relative h-48 md:h-auto overflow-hidden bg-[#1D1A17]">
                  <DishPhoto
                    src={showcase.image}
                    alt={showcase.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#F4A926]">
                    {showcase.kicker}
                  </span>
                  <h4 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-tight text-[#FAF6F0]">
                    {showcase.heading}
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B5ADA3]">
                    {showcase.detail}
                  </p>
                </div>
              </div>
            )}

            {/* Pizza Builder View */}
            {!isSearching && activeCategory === 'build-your-own' ? (
              <PizzaBuilder
                paymentMode={paymentMode}
                onAddCustomPizza={(custom) =>
                  onAddItem({
                    key: `custom-${custom.variantLabel}-${custom.details}`,
                    ...custom,
                  })
                }
              />
            ) : filteredItems.length === 0 ? (
              /* Defensive Zero-Result Search State */
              <div className="rounded-[14px] border border-white/[0.09] bg-[#161412] px-6 py-14 text-center">
                <p className="font-display text-2xl font-bold uppercase text-[#FAF6F0]">
                  No Menu Matches Found
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#9E958B]">
                  We couldn&apos;t find &ldquo;{searchQuery.trim()}&rdquo; on the menu. Try
                  searching for Train Wreck, Railroader, Wings, Grinder, Rib Tips, or Crazy Dough.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F4A926] px-5 text-sm font-bold text-[#120F0C] transition-colors hover:bg-[#F9BD4E]"
                >
                  Clear Search &amp; Show Menu
                </button>
              </div>
            ) : (
              /* Receipt-Rule 2-Column Menu Grid with Commercial Dish Photography */
              <div className="grid gap-4 md:grid-cols-2">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#161412] transition-colors duration-200 hover:border-white/[0.16]"
                  >
                    <div>
                      {item.image && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1D1A17]">
                          <DishPhoto
                            src={item.image}
                            alt={item.imageAlt ?? item.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#161412] via-[#161412]/45 to-transparent"
                          />
                        </div>
                      )}

                      <div className={item.image ? 'px-5 pt-3.5' : 'px-5 pt-5'}>
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="text-[18px] font-bold text-[#FAF6F0]">{item.name}</h4>
                          {item.kicker && (
                            <span className="shrink-0 text-xs font-medium uppercase tracking-[0.05em] text-[#D89A36]">
                              {item.kicker}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#A8A096]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Variant Price & Quick-Add Row (Symmetrical 2-up on phones, inline flex on tablet/desktop) */}
                    <div
                      className={`mx-5 mt-5 border-t border-white/[0.06] py-4 ${
                        item.variants.length >= 2
                          ? 'grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center'
                          : 'flex flex-wrap items-center gap-2.5'
                      }`}
                    >
                      {item.variants.map((variant) => {
                        const key = `${item.id}::${variant.label}`;
                        const isAdded = addedKey === key;
                        const shownPrice = formatCurrency(
                          applyPaymentMode(variant.cashPrice, paymentMode)
                        );

                        return (
                          <motion.button
                            key={variant.label}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() =>
                              handleAddVariant(item, variant.label, variant.cashPrice)
                            }
                            aria-label={`Add ${item.name} ${variant.label} for ${shownPrice}`}
                            className={`inline-flex min-h-[44px] items-center justify-between sm:justify-start gap-2 rounded-[10px] border px-3 sm:px-3.5 text-sm transition-colors ${
                              isAdded
                                ? 'border-emerald-500/45 bg-emerald-600/20 text-emerald-200'
                                : 'border-white/10 bg-[#1D1A17] text-[#FAF6F0] hover:border-[#F4A926]/55'
                            }`}
                          >
                            <span className="text-xs font-medium text-[#C6BEB4] whitespace-nowrap">
                              {variant.label}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="font-bold text-[#F4A926] tabular-price">
                                {shownPrice}
                              </span>
                              {isAdded ? (
                                <Check className="h-3.5 w-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                              ) : (
                                <Plus className="h-3.5 w-3.5 text-[#9E958B] shrink-0" aria-hidden="true" />
                              )}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Category-Specific Supplemental Reference Notes */}
            {!isSearching && activeCategory === 'signature-pizzas' && (
              <div className="mt-6 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
                {CRUST_UPGRADES.filter((c) => c.id !== 'original').map((upgrade) => (
                  <div
                    key={upgrade.id}
                    className="rounded-[10px] border border-white/[0.07] bg-[#141210] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[#FAF6F0]">{upgrade.name}</span>
                      <span className="text-xs font-bold text-[#F4A926] tabular-price whitespace-nowrap">
                        {upgrade.mediumOnly
                          ? `+${formatCurrency(applyPaymentMode(upgrade.medAdd, paymentMode))} Med`
                          : `+${formatCurrency(applyPaymentMode(upgrade.medAdd, paymentMode))} / +${formatCurrency(applyPaymentMode(upgrade.lgAdd, paymentMode))}`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#9E958B]">{upgrade.detail}</p>
                  </div>
                ))}
              </div>
            )}

            {!isSearching && activeCategory === 'rolls-sides' && (
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-5 text-xs text-[#A8A096]">
                <span className="font-semibold uppercase tracking-wider text-[#F4A926]">
                  All 75¢ Dipping Sauces:
                </span>
                {DIPPING_SAUCES.map((sauce, i) => (
                  <span key={sauce}>
                    {sauce}
                    {i < DIPPING_SAUCES.length - 1 ? ' ·' : ''}
                  </span>
                ))}
              </div>
            )}

            {!isSearching && activeCategory === 'bbq-wings' && (
              <div className="mt-6 flex items-start gap-2.5 text-xs text-[#9E958B]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A926]" aria-hidden="true" />
                <p>
                  {BUSINESS_INFO.smokeNotice} Wings available in Hot, Mild, or BBQ with Ranch or
                  Bleu Cheese upon request.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
