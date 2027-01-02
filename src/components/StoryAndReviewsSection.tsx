import { DishPhoto } from './DishPhoto';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import {
  ASSETS,
  BUSINESS_INFO,
  REPUTATION_STATS,
  REVIEWS,
  STORY_MILESTONES,
} from '../data/menuData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function StoryAndReviewsSection() {
  const reviewTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeReview, setActiveReview] = useState(0);

  const handleReviewScroll = () => {
    const el = reviewTrackRef.current;
    if (!el) return;
    const width = el.firstElementChild?.getBoundingClientRect().width ?? 300;
    const idx = Math.round(el.scrollLeft / (width + 16));
    setActiveReview(Math.max(0, Math.min(REVIEWS.length - 1, idx)));
  };

  const scrollReviews = (dir: -1 | 1) => {
    const el = reviewTrackRef.current;
    if (!el) return;
    const width = el.firstElementChild?.getBoundingClientRect().width ?? 300;
    el.scrollBy({ left: dir * (width + 16), behavior: 'smooth' });
  };

  return (
    <>
      {/* OUR STORY SECTION */}
      <section id="story" className="scroll-mt-20 border-t border-white/[0.06] bg-[#0E0D0C] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-stretch">
            {/* Left: Editorial Narrative */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4A926]">
                  Family-Owned Since 1999
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FAF6F0]">
                  Smelled Two Blocks Down The Street
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#C6BEB4]">
                  Timmy&apos;s began in 1999 with a home BBQ catering business and a custom
                  backyard-built smoker. What started for family cookouts quickly became a regional
                  tradition — bringing competition-tested hickory smoke together with 30+ years of
                  scratch pizza craftsmanship right here in Garrett, Indiana.
                </p>
              </div>

              {/* Numbered Editorial Milestones */}
              <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-7">
                {STORY_MILESTONES.map((milestone, idx) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE_OUT }}
                    className="grid gap-1.5 sm:grid-cols-[112px_1fr] sm:gap-5"
                  >
                    <span className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[#F4A926]">
                      0{idx + 1}. {milestone.year}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#FAF6F0]">{milestone.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#A8A096]">
                        {milestone.body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Editorial Dual Photography Collage */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-rows-[1fr_auto]">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="relative overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#161412] sm:col-span-2 aspect-[16/10] sm:aspect-auto sm:min-h-[280px] lg:min-h-[320px]"
              >
                <DishPhoto
                  src={ASSETS.bbqPlatter}
                  alt="Timmy's hickory smoked pulled pork sandwich, glazed rib tips, and smoked jumbo wings"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0C]/92 via-[#0E0D0C]/55 to-transparent p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#F4A926]">
                    Pitmaster Craft
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#FAF6F0]">
                    Real hardwood smoke, competition trophies across the nation, zero shortcuts.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.52, delay: 0.08, ease: EASE_OUT }}
                className="overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#161412] aspect-[16/10] sm:aspect-auto sm:h-[200px]"
              >
                <DishPhoto
                  src={ASSETS.chicagoPizza}
                  alt="Cast-iron baked Chicago style double crust pizza from Timmy's"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.52, delay: 0.14, ease: EASE_OUT }}
                className="overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#161412] aspect-[16/10] sm:aspect-auto sm:h-[200px]"
              >
                <DishPhoto
                  src={ASSETS.grinderSub}
                  alt="Old World scratch baked French bread Italian Grinder submarine sandwich"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip Below Split */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 lg:grid-cols-4">
            {REPUTATION_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#F4A926] tabular-price">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#9E958B]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS & COMMUNITY PROOF SECTION */}
      <section id="reviews" className="scroll-mt-20 border-t border-white/[0.06] bg-[#110F0E] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4A926]">
                Garrett Community Proof
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FAF6F0]">
                4.5 Stars Across 90+ Local Reviews
              </h2>
              <p className="mt-2 text-sm text-[#9E958B]">
                4.5/5 on Yelp (24 reviews) · 5.0/5 on Groupon · 3,200+ followers on Facebook
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollReviews(-1)}
                  aria-label="Scroll reviews left"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#161412] text-[#FAF6F0] hover:border-[#F4A926]/50"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReviews(1)}
                  aria-label="Scroll reviews right"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/12 bg-[#161412] text-[#FAF6F0] hover:border-[#F4A926]/50"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-white/12 bg-[#161412] px-4 text-sm font-semibold text-[#FAF6F0] whitespace-nowrap transition-colors hover:border-[#F4A926]/50"
              >
                <span>Join Us on Facebook</span>
                <ArrowUpRight className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bidirectional Horizontal Swipe Track on Mobile -> 4-Column Row on Desktop */}
          <div
            ref={reviewTrackRef}
            onScroll={handleReviewScroll}
            className="swipe-track -mx-5 mt-8 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: idx * 0.05, ease: EASE_OUT }}
                className="swipe-card flex w-[82vw] max-w-[320px] shrink-0 flex-col justify-between rounded-[12px] border border-white/[0.08] bg-[#161412] p-6 lg:w-auto lg:max-w-none"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#F4A926]">
                      {review.highlight}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FAF6F0] tabular-price">
                      <Star className="h-3.5 w-3.5 fill-[#F4A926] text-[#F4A926]" aria-hidden="true" />
                      {review.rating}
                    </span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#FAF6F0]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-5 border-t border-white/[0.06] pt-3.5 text-xs text-[#9E958B]">
                  {review.source}
                </footer>
              </motion.blockquote>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 lg:hidden" aria-hidden="true">
            {REVIEWS.map((r, idx) => (
              <span
                key={r.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeReview ? 'w-6 bg-[#F4A926]' : 'w-1.5 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
