import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, ExternalLink } from 'lucide-react';
import { ASSETS, BUSINESS_INFO } from '../data/menuData';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'catering', label: 'Catering', href: '#catering' },
  { id: 'visit', label: 'Visit', href: '#visit' },
] as const;

export function Navbar({ onOpenMobileMenu, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0E0D0C]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0E0D0C]/75 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      <div className="mx-auto flex h-[68px] sm:h-[72px] max-w-[1280px] items-center justify-between gap-2 sm:gap-8 px-3.5 sm:px-8">
        {/* Zone 1: Brand lockup with blended mascot mark and PIZZA AND BBQ subtitle */}
        <a
          href="#top"
          className="group flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:rounded-md"
          aria-label="Timmy's Pizza and BBQ home"
        >
          <img
            src={ASSETS.mascotLogo}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-11 w-auto object-contain logo-blend-icon transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[19px] sm:text-[22px] font-bold tracking-[0.04em] text-[#FAF6F0] uppercase leading-none">
              TIMMY&apos;S
            </span>
            <span className="mt-1 text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-[#F4A926] uppercase leading-none">
              PIZZA AND BBQ
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links in page scroll order */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#FAF6F0]' : 'text-[#B5ADA3] hover:text-[#FAF6F0]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#F4A926]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA (+ mobile drawer button on small viewports) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.a
            href={BUSINESS_INFO.toastOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-[10px] bg-[#F4A926] px-3 sm:px-5 text-xs sm:text-sm font-bold tracking-wide text-[#120F0C] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F9BD4E]"
          >
            <span>Order Online</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80 shrink-0" aria-hidden="true" />
          </motion.a>

          <motion.button
            type="button"
            onClick={onOpenMobileMenu}
            whileTap={{ scale: 0.95 }}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-white/12 bg-[#161412] text-[#FAF6F0] transition-colors hover:border-[#F4A926]/45 md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Subtle Spring Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#E23421] via-[#F4A926] to-[#F9C661] opacity-85"
      />
    </header>
  );
}
