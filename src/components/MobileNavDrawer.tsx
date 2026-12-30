import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Phone, Truck, X } from 'lucide-react';
import { ASSETS, BUSINESS_INFO } from '../data/menuData';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
}

const LINKS = [
  { label: 'Our 1999 Story', href: '#story' },
  { label: 'Guest Reviews', href: '#reviews' },
  { label: 'Full Menu & Pizza Builder', href: '#menu' },
  { label: 'Catering & Fundraising', href: '#catering' },
  { label: 'Hours & Location', href: '#visit' },
] as const;

export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-[3px]"
          />

          {/* Smooth Spring Slide-Out Drawer */}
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
            className="relative z-10 flex h-full w-full max-w-[320px] sm:max-w-[340px] flex-col justify-between overflow-y-auto border-l border-white/[0.1] bg-[#141210] p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={ASSETS.mascotLogo}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="h-10 w-auto object-contain logo-blend-icon"
                  />
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-xl font-bold tracking-[0.04em] text-[#FAF6F0] uppercase leading-none">
                      TIMMY&apos;S
                    </span>
                    <span className="mt-1 text-[9px] font-semibold tracking-[0.14em] text-[#F4A926] uppercase leading-none">
                      PIZZA AND BBQ
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#1D1A17] text-[#FAF6F0] hover:border-[#F4A926]/50"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile menu links" className="mt-6 flex flex-col gap-1">
                {LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.04,
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex min-h-[48px] items-center rounded-[10px] px-3 font-display text-xl font-bold uppercase tracking-wide text-[#FAF6F0] transition-colors hover:bg-white/[0.05] hover:text-[#F4A926]"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-5">
              <a
                href={BUSINESS_INFO.toastOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#E23421] px-4 text-sm font-bold text-[#FAF6F0]"
              >
                <span>Order Online (Toast)</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS_INFO.doorDashUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-white/12 bg-[#1A1715] text-xs font-semibold text-[#FAF6F0]"
                >
                  <Truck className="h-3.5 w-3.5 text-[#E23421]" aria-hidden="true" />
                  <span>DoorDash</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-white/12 bg-[#1A1715] text-xs font-semibold text-[#FAF6F0] tabular-price"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F4A926]" aria-hidden="true" />
                  <span>Call Shop</span>
                </a>
              </div>

              <p className="pt-1 text-center text-xs text-[#857D74]">
                {BUSINESS_INFO.fullAddress}
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
