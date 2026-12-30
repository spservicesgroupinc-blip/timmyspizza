import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import {
  applyPaymentMode,
  calculateTrayTotals,
  formatCurrency,
} from '../utils/pricing';
import type { PaymentMode, TrayItem } from '../utils/pricing';

interface OrderTrayDrawerProps {
  open: boolean;
  onClose: () => void;
  items: TrayItem[];
  paymentMode: PaymentMode;
  onChangePaymentMode: (mode: PaymentMode) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearTray: () => void;
}

export function OrderTrayDrawer({
  open,
  onClose,
  items,
  paymentMode,
  onChangePaymentMode,
  onUpdateQty,
  onRemoveItem,
  onClearTray,
}: OrderTrayDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const totals = calculateTrayTotals(items);
  const displaySubtotal = paymentMode === 'cash' ? totals.cashSubtotal : totals.cardSubtotal;

  const handleCopyList = async () => {
    const lines = [
      "Timmy's Pizza & BBQ Order List (Garrett, IN):",
      ...items.map(
        (item) =>
          `- ${item.quantity}x ${item.name} (${item.variantLabel})${item.details ? ` [${item.details}]` : ''} — ${formatCurrency(applyPaymentMode(item.cashUnitPrice * item.quantity, paymentMode))}`
      ),
      `Estimated ${paymentMode === 'cash' ? 'Cash (4% Discount)' : 'Card'} Subtotal: ${formatCurrency(displaySubtotal)}`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
    } catch {
      // Ignore clipboard denial in restricted iframe contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order planner tray"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'spring',
              stiffness: 290,
              damping: 32,
              mass: 0.9,
            }}
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col border-l border-white/[0.1] bg-[#141210]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#FAF6F0]">
                  Order Planner Tray
                </h2>
                <p className="text-xs text-[#9E958B]">
                  {totals.itemCount} item{totals.itemCount === 1 ? '' : 's'} · Estimate totals for
                  call-in or Toast pickup
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order tray"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#1D1A17] text-[#FAF6F0] hover:border-[#F4A926]/50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Cash / Card Mode Switcher */}
            <div className="border-b border-white/[0.08] px-6 py-3.5">
              <div className="grid grid-cols-2 gap-1.5 rounded-[10px] border border-white/[0.09] bg-[#0E0D0C] p-1">
                <button
                  type="button"
                  onClick={() => onChangePaymentMode('cash')}
                  aria-pressed={paymentMode === 'cash'}
                  className={`min-h-[38px] rounded-[8px] text-xs font-semibold transition-colors ${
                    paymentMode === 'cash'
                      ? 'bg-[#F4A926] text-[#120F0C]'
                      : 'text-[#9E958B] hover:text-[#FAF6F0]'
                  }`}
                >
                  Cash Price (4% Off)
                </button>
                <button
                  type="button"
                  onClick={() => onChangePaymentMode('card')}
                  aria-pressed={paymentMode === 'card'}
                  className={`min-h-[38px] rounded-[8px] text-xs font-semibold transition-colors ${
                    paymentMode === 'card'
                      ? 'bg-[#F4A926] text-[#120F0C]'
                      : 'text-[#9E958B] hover:text-[#FAF6F0]'
                  }`}
                >
                  Card Price (+4%)
                </button>
              </div>
            </div>

            {/* Scrollable Line Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#524B44]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-bold uppercase text-[#FAF6F0]">
                    Your Order Tray Is Empty
                  </p>
                  <p className="mt-1.5 max-w-[260px] text-sm text-[#9E958B]">
                    Tap any pizza, smoked BBQ sandwich, wing order, or custom pie on the menu to
                    build your family estimate.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F4A926] px-5 text-sm font-bold text-[#120F0C]"
                  >
                    Browse Full Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const linePrice = applyPaymentMode(
                      item.cashUnitPrice * item.quantity,
                      paymentMode
                    );

                    return (
                      <div
                        key={item.key}
                        className="rounded-[12px] border border-white/[0.08] bg-[#191614] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-sm font-bold text-[#FAF6F0]">{item.name}</h3>
                            <p className="text-xs text-[#9E958B]">{item.variantLabel}</p>
                            {item.details && (
                              <p className="mt-1 text-xs leading-snug text-[#857D74]">
                                {item.details}
                              </p>
                            )}
                          </div>
                          <span className="text-sm font-bold text-[#F4A926] tabular-price">
                            {formatCurrency(linePrice)}
                          </span>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.06] pt-3">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#12100E] text-[#FAF6F0] hover:border-[#F4A926]/50"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-[#FAF6F0] tabular-price">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#12100E] text-[#FAF6F0] hover:border-[#F4A926]/50"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name} from tray`}
                            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] px-2.5 text-xs text-[#9E958B] hover:text-[#F05240]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={onClearTray}
                      className="text-xs font-medium text-[#857D74] hover:text-[#F05240]"
                    >
                      Clear All Items
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & Actions */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.1] bg-[#110F0E] px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#9E958B]">
                      Est. {paymentMode === 'cash' ? 'Cash Subtotal' : 'Card Subtotal'}
                    </div>
                    <div className="text-xs text-[#787068] tabular-price">
                      {paymentMode === 'cash'
                        ? `Saves ${formatCurrency(totals.cashSavings)} vs. card`
                        : `Cash saves ${formatCurrency(totals.cashSavings)}`}
                    </div>
                  </div>
                  <div
                    data-testid="tray-subtotal"
                    className="font-display text-3xl font-bold text-[#F4A926] tabular-price"
                  >
                    {formatCurrency(displaySubtotal)}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  <a
                    href={BUSINESS_INFO.toastOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#E23421] px-4 text-sm font-bold text-[#FAF6F0] transition-colors hover:bg-[#EE4230]"
                  >
                    <span>Place Order on Toast</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyList}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-white/14 bg-[#191614] px-3 text-xs font-semibold text-[#FAF6F0] hover:border-[#F4A926]/50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied List</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#F4A926]" aria-hidden="true" />
                          <span>Copy List</span>
                        </>
                      )}
                    </button>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-white/14 bg-[#191614] px-3 text-xs font-semibold text-[#FAF6F0] tabular-price hover:border-[#F4A926]/50"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F4A926]" aria-hidden="true" />
                      <span>Call to Order</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
