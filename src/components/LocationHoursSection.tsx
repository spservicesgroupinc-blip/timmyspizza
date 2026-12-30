import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gift,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import { WEEKLY_HOURS } from '../utils/hours';
import type { KitchenStatus } from '../utils/hours';

interface LocationHoursSectionProps {
  kitchenStatus: KitchenStatus;
}

export function LocationHoursSection({ kitchenStatus }: LocationHoursSectionProps) {
  return (
    <section id="visit" className="scroll-mt-20 border-t border-white/[0.06] bg-[#0E0D0C] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left: Location, Amenities & Rewards */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4A926]">
                Visit Us in Garrett, Indiana
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FAF6F0]">
                105 N Randolph St
              </h2>
              <p className="mt-2 text-base text-[#C6BEB4]">
                Garrett, IN 46738 · Dine-in, carryout, curbside pickup, and DoorDash delivery.
              </p>
            </div>

            {/* Action Pair */}
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <motion.a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#F4A926] px-4 sm:px-5 text-xs sm:text-sm font-bold text-[#120F0C] whitespace-nowrap transition-colors hover:bg-[#F9BD4E]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </motion.a>

              <motion.a
                href={BUSINESS_INFO.phoneHref}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border border-white/14 bg-[#161412] px-3.5 sm:px-5 text-xs sm:text-sm font-semibold text-[#FAF6F0] whitespace-nowrap tabular-price transition-colors hover:border-[#F4A926]/50"
              >
                <Phone className="h-4 w-4 text-[#F4A926] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </motion.a>
            </div>

            {/* Clean Amenity Metadata Line */}
            <div className="border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E958B]">
                <MapPin className="h-3.5 w-3.5 text-[#F4A926]" aria-hidden="true" />
                <span>On-Site &amp; Ordering Conveniences</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#C6BEB4]">
                {BUSINESS_INFO.amenities.join(' · ')}
              </p>
            </div>

            {/* Rewards, Newsletter & Delivery Links */}
            <div className="grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.toastRewardsSignupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-[12px] border border-white/[0.08] bg-[#161412] p-4 transition-colors hover:border-[#F4A926]/45"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FAF6F0]">
                    <Gift className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
                    <span>Timmy&apos;s Rewards</span>
                  </div>
                  <p className="mt-1 text-xs text-[#9E958B]">
                    Join loyalty rewards via Toast &amp; earn points on every order.
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#787068] group-hover:text-[#F4A926]" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.toastNewsletterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-[12px] border border-white/[0.08] bg-[#161412] p-4 transition-colors hover:border-[#F4A926]/45"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FAF6F0]">
                    <Mail className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
                    <span>Specials Newsletter</span>
                  </div>
                  <p className="mt-1 text-xs text-[#9E958B]">
                    Get Garrett dinner specials, festival pop-ups, and holiday hours.
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#787068] group-hover:text-[#F4A926]" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.doorDashUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-[12px] border border-white/[0.08] bg-[#161412] p-4 transition-colors hover:border-[#E23421]/45"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FAF6F0]">
                    <Truck className="h-4 w-4 text-[#E23421]" aria-hidden="true" />
                    <span>DoorDash Delivery</span>
                  </div>
                  <p className="mt-1 text-xs text-[#9E958B]">
                    Hot pizza, BBQ sandwiches, and wings delivered straight to your door.
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#787068] group-hover:text-[#F4A926]" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.toastRewardsLookupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-[12px] border border-white/[0.08] bg-[#161412] p-4 transition-colors hover:border-[#F4A926]/45"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FAF6F0]">
                    <Clock className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
                    <span>Check Rewards Balance</span>
                  </div>
                  <p className="mt-1 text-xs text-[#9E958B]">
                    Already a member? Look up your Timmy&apos;s Rewards points anytime.
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#787068] group-hover:text-[#F4A926]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Receipt-Rule Weekly Hours Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[14px] border border-white/[0.09] bg-[#161412] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#FAF6F0]">
                    Kitchen Hours
                  </h3>
                  <p className="mt-0.5 text-sm text-[#A8A096]">{kitchenStatus.detail}</p>
                </div>
                <span
                  className={`text-xs font-bold uppercase tracking-[0.08em] ${
                    kitchenStatus.isOpen ? 'text-emerald-400' : 'text-[#F4A926]'
                  }`}
                >
                  {kitchenStatus.headline}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-white/[0.06]">
                {WEEKLY_HOURS.map((row) => {
                  const isToday = row.dayIndex === kitchenStatus.todayIndex;
                  const isClosed = row.openHour === null;
                  return (
                    <div
                      key={row.dayName}
                      className={`flex items-center justify-between py-3.5 text-sm ${
                        isToday ? 'text-[#FAF6F0] font-semibold' : 'text-[#C6BEB4]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.dayName}</span>
                        {isToday && (
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#F4A926]">
                            · Today
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`tabular-price ${
                          isClosed ? 'text-[#787068]' : isToday ? 'text-[#F4A926]' : 'text-[#FAF6F0]'
                        }`}
                      >
                        {row.label}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#9E958B]">
                Closed on major holidays. Seasonal or holiday-week hours may include Wednesday
                openings — call{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#FAF6F0] hover:text-[#F4A926]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                or check our Facebook page for holiday updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
