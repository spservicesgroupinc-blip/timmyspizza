import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { CateringSection } from './components/CateringSection';
import { Footer } from './components/Footer';
import { FullMenuSection } from './components/FullMenuSection';
import { HeroSection } from './components/HeroSection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { Navbar } from './components/Navbar';
import { OrderTrayDrawer } from './components/OrderTrayDrawer';
import { StoryAndReviewsSection } from './components/StoryAndReviewsSection';
import type { HighlightItem, MenuCategoryId } from './data/menuData';
import { getGarrettKitchenStatus } from './utils/hours';
import { calculateTrayTotals, formatCurrency } from './utils/pricing';
import type { PaymentMode, TrayItem } from './utils/pricing';

const TRACKED_SECTIONS = ['story', 'reviews', 'menu', 'catering', 'visit'] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('signature-pizzas');
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('cash');
  const [trayItems, setTrayItems] = useState<TrayItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const kitchenStatus = useMemo(() => getGarrettKitchenStatus(), []);
  const trayTotals = useMemo(() => calculateTrayTotals(trayItems), [trayItems]);
  const traySubtotalDisplay = formatCurrency(
    paymentMode === 'cash' ? trayTotals.cashSubtotal : trayTotals.cardSubtotal
  );

  const anyDrawerOpen = mobileMenuOpen || trayOpen;

  // Scroll spy for smooth active nav underline matching top-to-bottom section flow
  useEffect(() => {
    const handleScrollSpy = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }
      const triggerY = window.scrollY + 220;
      let current = '';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Lock body scroll cleanly when drawer is open
  useEffect(() => {
    document.body.style.overflow = anyDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyDrawerOpen]);

  const handleAddToTray = (incoming: {
    key: string;
    name: string;
    variantLabel: string;
    cashUnitPrice: number;
    details?: string;
  }) => {
    setTrayItems((prev) => {
      const existing = prev.find((item) => item.key === incoming.key);
      if (existing) {
        return prev.map((item) =>
          item.key === incoming.key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
  };

  const handleQuickAddHighlight = (highlight: HighlightItem) => {
    handleAddToTray({
      key: `${highlight.menuItemId}::${highlight.variantLabel}`,
      name: highlight.name,
      variantLabel: highlight.variantLabel,
      cashUnitPrice: highlight.cashPrice,
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setTrayItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setTrayItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleJumpToCategory = (category: MenuCategoryId) => {
    setActiveCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070606] text-[#FAF6F0]">
        {/* Context-Preserving Parallax Backdrop Wrapper (clears transform to none when idle so sticky navbar works natively) */}
        <motion.div
          animate={
            anyDrawerOpen
              ? { scale: 0.95, y: 14, borderRadius: 20 }
              : { scale: 1, y: 0, borderRadius: 0 }
          }
          transformTemplate={({ scale, y }) => {
            if (!anyDrawerOpen && Number(scale) === 1 && parseFloat(String(y ?? 0)) === 0) {
              return 'none';
            }
            return `translate3d(0, ${y ?? 0}, 0) scale(${scale ?? 1})`;
          }}
          transition={{
            type: 'spring',
            stiffness: 280,
            damping: 32,
          }}
          style={{ transformOrigin: 'top center' }}
          className="min-h-screen bg-[#0E0D0C] shadow-2xl"
        >
          <Navbar
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            activeSection={activeSection}
          />

          <main>
            <HeroSection
              kitchenStatus={kitchenStatus}
              paymentMode={paymentMode}
              onQuickAddHighlight={handleQuickAddHighlight}
              onJumpToCategory={handleJumpToCategory}
            />

            <StoryAndReviewsSection />

            <FullMenuSection
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              paymentMode={paymentMode}
              onChangePaymentMode={setPaymentMode}
              trayCount={trayTotals.itemCount}
              traySubtotalDisplay={traySubtotalDisplay}
              onOpenTray={() => setTrayOpen(true)}
              onAddItem={handleAddToTray}
            />

            <CateringSection />

            <LocationHoursSection kitchenStatus={kitchenStatus} />
          </main>

          <Footer />
        </motion.div>

        {/* Thumb-Zone Floating Order Tray Trigger (Only appears when tray has items; <8% mobile height) */}
        <AnimatePresence>
          {trayTotals.itemCount > 0 && !anyDrawerOpen && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="fixed bottom-5 right-5 z-40"
            >
              <motion.button
                type="button"
                onClick={() => setTrayOpen(true)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`View order tray with ${trayTotals.itemCount} items totaling ${traySubtotalDisplay}`}
                className="flex min-h-[50px] items-center gap-3 rounded-[12px] border border-[#F4A926]/40 bg-[#1A1715]/95 px-4 text-sm font-bold text-[#FAF6F0] shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:border-[#F4A926]"
              >
                <ShoppingBag className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
                <span>
                  Tray ({trayTotals.itemCount})
                </span>
                <span className="border-l border-white/15 pl-3 text-[#F4A926] tabular-price">
                  {traySubtotalDisplay}
                </span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spring Slide-Out Drawers */}
        <MobileNavDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        <OrderTrayDrawer
          open={trayOpen}
          onClose={() => setTrayOpen(false)}
          items={trayItems}
          paymentMode={paymentMode}
          onChangePaymentMode={setPaymentMode}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearTray={() => setTrayItems([])}
        />
      </div>
    </MotionConfig>
  );
}
