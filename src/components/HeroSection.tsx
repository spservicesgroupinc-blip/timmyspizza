import { DishPhoto } from './DishPhoto';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  Phone,
  Plus,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES, MENU_HIGHLIGHTS } from '../data/menuData';
import type { HighlightItem } from '../data/menuData';
import type { KitchenStatus } from '../utils/hours';
import { applyPaymentMode, formatCurrency } from '../utils/pricing';
import type { PaymentMode } from '../utils/pricing';

interface HeroSectionProps {
  kitchenStatus: KitchenStatus;
  paymentMode: PaymentMode;
  onQuickAddHighlight: (item: HighlightItem) => void;
  onJumpToCategory: (category: HighlightItem['category']) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_ADVANCE_MS = 5000;

const heroSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? '4.5%' : '-4.5%',
    scale: 1.055,
  }),
  center: {
    opacity: 1,
    x: '0%',
    scale: 1,
    transition: {
      opacity: { duration: 0.95, ease: SLIDE_EASE },
      x: { duration: 1.15, ease: SLIDE_EASE },
      scale: { duration: 1.35, ease: SLIDE_EASE },
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? '-3.5%' : '3.5%',
    scale: 0.99,
    transition: {
      opacity: { duration: 0.85, ease: SLIDE_EASE },
      x: { duration: 1.0, ease: SLIDE_EASE },
      scale: { duration: 0.9, ease: SLIDE_EASE },
    },
  }),
};

export function HeroSection({
  kitchenStatus,
  paymentMode,
  onQuickAddHighlight,
  onJumpToCategory,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [loadedSlide, setLoadedSlide] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isSlideshowPaused, setIsSlideshowPaused] = useState(false);

  const [activeHighlightSlide, setActiveHighlightSlide] = useState(0);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const stageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const stageParallaxScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.07]);

  const currentHeroSlide = HERO_SLIDES[heroSlideIndex] ?? HERO_SLIDES[0];

  const stepHeroSlide = useCallback((delta: number) => {
    setSlideDirection(delta >= 0 ? 1 : -1);
    setHeroSlideIndex((prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const jumpHeroSlide = useCallback(
    (targetIdx: number) => {
      if (targetIdx === heroSlideIndex) return;
      setSlideDirection(targetIdx > heroSlideIndex ? 1 : -1);
      setHeroSlideIndex(targetIdx);
    },
    [heroSlideIndex]
  );

  // Give the current photo the connection before fetching the next one.
  useEffect(() => {
    if (prefersReducedMotion || isSlideshowPaused || loadedSlide !== heroSlideIndex) return;
    const next = (heroSlideIndex + 1) % HERO_SLIDES.length;
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = HERO_SLIDES[next].src;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      await image.decode().catch(() => {});
      if (cancelled) return;
      setSlideDirection(1);
      setHeroSlideIndex(next);
    }, AUTO_ADVANCE_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [prefersReducedMotion, isSlideshowPaused, heroSlideIndex, loadedSlide]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 280;
    const idx = Math.round(el.scrollLeft / (cardWidth + 16));
    setActiveHighlightSlide(Math.max(0, Math.min(MENU_HIGHLIGHTS.length - 1, idx)));
  };

  const scrollTrackBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 280;
    el.scrollBy({ left: direction * (cardWidth + 16), behavior: 'smooth' });
  };

  const handleAddClick = (item: HighlightItem) => {
    onQuickAddHighlight(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  const slideNum = String(heroSlideIndex + 1).padStart(2, '0');
  const slideTotal = String(HERO_SLIDES.length).padStart(2, '0');

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden bg-[#0E0D0C]">
      {/* Full-Screen Faded Atmospheric Hero Stage */}
      <div
        className="relative min-h-[560px] sm:min-h-[600px] lg:min-h-[610px] flex items-end lg:items-center"
        onMouseEnter={() => setIsSlideshowPaused(true)}
        onMouseLeave={() => setIsSlideshowPaused(false)}
      >
        {/* Full-Bleed Edge-to-Edge Dish Showcase with Smooth Slide-Fade In/Out */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0E0D0C]">
          {/* On mobile/tablet, anchor photo cleanly in the upper full-bleed stage so the dish displays crisp and unobstructed before melting smoothly into obsidian above the copy; on desktop, full-stage edge-to-edge */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: stageParallaxY, scale: stageParallaxScale }
            }
            className="absolute inset-x-0 top-0 h-[270px] sm:h-[340px] lg:inset-0 lg:h-full"
          >
            <AnimatePresence initial={false} custom={slideDirection} mode="sync">
              <motion.div
                key={currentHeroSlide.id}
                custom={slideDirection}
                variants={prefersReducedMotion ? undefined : heroSlideVariants}
                initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, transition: { duration: 0.4 } }
                    : 'center'
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, transition: { duration: 0.4 } }
                    : 'exit'
                }
                className="absolute inset-0 will-change-transform"
              >
                <img
                  src={currentHeroSlide.src}
                  fetchPriority="high"
                  onLoad={() => setLoadedSlide(heroSlideIndex)}
                  onError={() => setLoadedSlide(heroSlideIndex)}
                  alt={currentHeroSlide.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center lg:object-[62%_center] opacity-95 lg:opacity-74"
                />
              </motion.div>
            </AnimatePresence>

            {/* Mobile & Tablet Portrait Dissolve directly over the upper dish stage so the food stays vibrant up top and fades cleanly to #0E0D0C before the headline */}
            <div
              aria-hidden="true"
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  'linear-gradient(180deg, rgba(14, 13, 12, 0.24) 0%, rgba(14, 13, 12, 0.02) 18%, rgba(14, 13, 12, 0.04) 50%, rgba(14, 13, 12, 0.62) 74%, rgba(14, 13, 12, 0.94) 90%, rgba(14, 13, 12, 1) 100%)',
              }}
            />
          </motion.div>

          {/* Desktop Atmospheric Full-Screen Obsidian Fades */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 92% 88% at 64% 48%, rgba(14, 13, 12, 0.08) 0%, rgba(14, 13, 12, 0.56) 62%, rgba(14, 13, 12, 0.94) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0E0D0C] via-[#0E0D0C]/68 via-42% to-[#0E0D0C]/22"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0E0D0C]/85 via-[#0E0D0C]/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/72 to-transparent"
          />

          {/* Warm hickory-ember glow subtly behind copy */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -left-24 top-6 h-[480px] w-[480px] rounded-full opacity-85"
            style={{
              background:
                'radial-gradient(circle, rgba(176, 40, 18, 0.24) 0%, rgba(122, 22, 10, 0.1) 42%, rgba(14, 13, 12, 0) 72%)',
            }}
          />
        </div>

        {/* Hero Foreground Editorial Copy + Dish Showcase Controls */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-[218px] pb-7 sm:px-8 sm:pt-[280px] lg:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[540px]">
              {/* Unboxed Editorial Kicker (Zero-Pill Discipline) */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="mb-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F4A926] uppercase"
              >
                <Flame className="h-3.5 w-3.5 shrink-0 text-[#E23421]" aria-hidden="true" />
                <span>Garrett, IN</span>
                <span aria-hidden="true" className="text-[#787068]">
                  ·
                </span>
                <span>Open Thu–Sun</span>
                <span aria-hidden="true" className="text-[#787068]">
                  ·
                </span>
                <span className={kitchenStatus.isOpen ? 'text-[#FAF6F0]' : 'text-[#C6BEB4]'}>
                  {kitchenStatus.headline}
                </span>
              </motion.div>

              {/* Focal Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.06, ease: EASE_OUT }}
                className="font-display text-[38px] sm:text-[54px] lg:text-[64px] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#FAF6F0]"
              >
                Hickory Smoked.
                <br />
                No Shortcuts.
              </motion.h1>

              {/* Value Proposition */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_OUT }}
                className="mt-3.5 max-w-[460px] text-[15px] sm:text-[16px] leading-[1.55] text-[#D8D1C7]"
              >
                Authentic slow-smoked barbeque, homemade pizza dough &amp; sauce, and Old World
                Italian subs crafted fresh in Garrett, Indiana since 1999.
              </motion.p>

              {/* Primary & Secondary Conversion Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
                className="mt-6 flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <motion.a
                    href={BUSINESS_INFO.toastOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                    className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-[10px] bg-[#E23421] px-5 sm:px-6 text-sm sm:text-[15px] font-bold tracking-wide text-[#FAF6F0] whitespace-nowrap transition-colors duration-200 hover:bg-[#EE4230]"
                  >
                    <span>Order Online (Toast)</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>

                  <motion.a
                    href="#menu"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-white/18 bg-[#171513]/85 px-4 sm:px-5 text-sm sm:text-[15px] font-semibold text-[#FAF6F0] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#F4A926]/55 hover:bg-[#1E1B18]"
                  >
                    Full Menu
                  </motion.a>
                </div>

                {/* Symmetrical Secondary Ordering Pair */}
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <motion.a
                    href={BUSINESS_INFO.doorDashUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/14 bg-[#141210]/85 px-3.5 text-xs sm:text-sm font-medium text-[#FAF6F0] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-white/25 hover:bg-[#1C1917]"
                  >
                    <Truck className="h-4 w-4 text-[#E23421] shrink-0" aria-hidden="true" />
                    <span>DoorDash</span>
                  </motion.a>

                  <motion.a
                    href={BUSINESS_INFO.phoneHref}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/14 bg-[#141210]/85 px-3.5 text-xs sm:text-sm font-medium text-[#FAF6F0] whitespace-nowrap tabular-price backdrop-blur-sm transition-colors duration-200 hover:border-[#F4A926]/45 hover:bg-[#1C1917]"
                  >
                    <Phone className="h-4 w-4 text-[#F4A926] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </motion.a>
                </div>
              </motion.div>

              {/* Quiet Location Metadata Line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT }}
                className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#B8AFA4]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#F4A926]/85" aria-hidden="true" />
                <span>{BUSINESS_INFO.fullAddress}</span>
                <span aria-hidden="true" className="text-[#5F5851]">
                  ·
                </span>
                <span>Curbside Pickup &amp; Dine-In</span>
              </motion.div>
            </div>

            {/* Subtle Editorial Dish Showcase Control Bar (Lower-Right on Desktop, Compact Footer on Mobile) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT }}
              onFocus={() => setIsSlideshowPaused(true)}
              onBlur={() => setIsSlideshowPaused(false)}
              className="w-full lg:max-w-[356px] rounded-[12px] border border-white/[0.11] bg-[#0E0D0C]/78 p-3.5 sm:p-4 backdrop-blur-md lg:mb-1"
            >
              <div className="flex items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] sm:tracking-[0.11em] text-[#F4A926]">
                    <span className="shrink-0 whitespace-nowrap tabular-price">
                      {slideNum} / {slideTotal}
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-[#6E675F]">
                      ·
                    </span>
                    <span className="truncate">{currentHeroSlide.categoryLabel}</span>
                  </div>

                  <div className="relative mt-1 h-6 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.button
                        key={currentHeroSlide.id}
                        type="button"
                        onClick={() => onJumpToCategory(currentHeroSlide.categoryId)}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="block max-w-full truncate text-left text-[15px] font-bold text-[#FAF6F0] transition-colors hover:text-[#F4A926]"
                      >
                        {currentHeroSlide.title}
                      </motion.button>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Prev / Next 44x44px Controls */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => stepHeroSlide(-1)}
                    aria-label="Previous featured dish"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#161412]/90 text-[#FAF6F0] transition-colors hover:border-[#F4A926]/55 hover:text-[#F4A926]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => stepHeroSlide(1)}
                    aria-label="Next featured dish"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#161412]/90 text-[#FAF6F0] transition-colors hover:border-[#F4A926]/55 hover:text-[#F4A926]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                </div>
              </div>

              {/* Interactive Slide Progress Segments */}
              <div
                className="mt-3.5 flex items-center gap-1.5"
                role="tablist"
                aria-label="Featured dishes slideshow"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => jumpHeroSlide(idx)}
                      className="group relative flex h-5 flex-1 items-center focus:outline-none"
                    >
                      <span
                        className={`block h-[3px] w-full rounded-full transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#F4A926]'
                            : 'bg-white/20 group-hover:bg-white/40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Menu Highlights Strip (With Commercial Dish Photography + Bidirectional Mobile Swipe Track) */}
      <div className="relative z-10 border-t border-white/[0.07] bg-[#110F0E]">
        <div className="mx-auto max-w-[1280px] px-5 py-7 sm:px-8 lg:py-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold uppercase tracking-tight text-[#FAF6F0]">
                Menu Highlights
              </h2>
              <p className="mt-1 text-sm text-[#9E958B]">
                Slow-smoked favorites · Made fresh daily ·{' '}
                {paymentMode === 'cash' ? 'Cash prices (4% discount)' : 'Card prices (+4%)'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile/Tablet Swipe Controls */}
              <div className="flex items-center gap-1.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollTrackBy(-1)}
                  aria-label="Scroll highlights left"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#171513] text-[#FAF6F0] transition-colors hover:border-[#F4A926]/50"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrackBy(1)}
                  aria-label="Scroll highlights right"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#171513] text-[#FAF6F0] transition-colors hover:border-[#F4A926]/50"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onJumpToCategory('bbq-wings')}
                className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-[#F4A926] transition-colors hover:text-[#F9C661] whitespace-nowrap"
              >
                <span>See All BBQ &amp; Wings</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Horizontal Swipe Track (Mobile w/ ~20% Edge Peek) -> 4-Column Grid (Desktop) */}
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="swipe-track -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {MENU_HIGHLIGHTS.map((item, idx) => {
              const displayPrice = formatCurrency(applyPaymentMode(item.cashPrice, paymentMode));
              const isAdded = justAddedId === item.id;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.05, ease: EASE_OUT }}
                  className="swipe-card group flex w-[80vw] max-w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#161412] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4A926]/35 lg:w-auto lg:max-w-none"
                >
                  <div>
                    {/* Dish Photography Frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1A17]">
                      <DishPhoto
                        src={loadedSlide === null ? undefined : item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#161412] via-[#161412]/45 to-transparent"
                      />
                    </div>

                    <div className="px-5 pt-3.5">
                      {/* Receipt Rule: Hard-left Title, Hard-right Tabular Price */}
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[17px] font-bold leading-snug text-[#FAF6F0]">
                          {item.name}
                        </h3>
                        <span className="shrink-0 text-[17px] font-bold text-[#F4A926] tabular-price">
                          {displayPrice}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#A8A096]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Clean Unboxed Kicker + Functional Add Action */}
                  <div className="mx-5 mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] py-4">
                    <span className="text-xs font-medium tracking-[0.04em] text-[#C9923B] uppercase">
                      {item.kicker}
                    </span>

                    <motion.button
                      type="button"
                      onClick={() => handleAddClick(item)}
                      whileTap={{ scale: 0.95 }}
                      aria-label={`Add ${item.name} to order tray`}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isAdded
                          ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/35'
                          : 'bg-[#211E1B] text-[#FAF6F0] border border-white/10 hover:border-[#F4A926]/50 hover:text-[#F4A926]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Tray</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Mobile Swipe Progress Dots */}
          <div className="mt-4 flex items-center justify-center gap-2 lg:hidden" aria-hidden="true">
            {MENU_HIGHLIGHTS.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeHighlightSlide ? 'w-6 bg-[#F4A926]' : 'w-1.5 bg-white/20'
                }`}
              />
            ))}
          </div>

          {/* Subtle Narrative Flow Cue into Our Story */}
          <div className="mt-7 flex justify-center">
            <a
              href="#story"
              className="group inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#9E958B] transition-colors hover:text-[#F4A926]"
            >
              <span>Our 1999 Story &amp; Craft</span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[#F4A926]"
              >
                ↓
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
