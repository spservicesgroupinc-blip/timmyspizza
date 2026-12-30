import { ASSETS, BUSINESS_INFO } from '../data/menuData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0A09] py-12 text-sm text-[#9E958B]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <img
                src={ASSETS.mascotLogo}
                alt="Timmy's Pizza & BBQ Mascot"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain logo-blend-icon"
              />
              <div>
                <div className="font-display text-xl font-bold uppercase tracking-wide text-[#FAF6F0]">
                  Timmy&apos;s Pizza &amp; BBQ
                </div>
                <div className="text-xs text-[#857D74]">Garrett, Indiana · Est. 1999</div>
              </div>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#857D74]">
              Authentic hickory-smoked barbeque, scratch-made pizza, and Old World Italian subs
              serving Garrett and northeast Indiana.
            </p>
            <p className="mt-4 text-xs text-[#787068]">
              Accepted Payments: {BUSINESS_INFO.payments.join(' · ')}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6F0]">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#story" className="transition-colors hover:text-[#F4A926]">
                  Our 1999 Story
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-[#F4A926]">
                  Community Reviews
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-[#F4A926]">
                  Full Menu &amp; Pizza Builder
                </a>
              </li>
              <li>
                <a href="#catering" className="transition-colors hover:text-[#F4A926]">
                  Catering &amp; Fundraising
                </a>
              </li>
              <li>
                <a href="#visit" className="transition-colors hover:text-[#F4A926]">
                  Hours &amp; Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Online Ordering */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6F0]">
              Order &amp; Contact
            </h3>
            <p className="text-[#C6BEB4]">{BUSINESS_INFO.fullAddress}</p>
            <p className="tabular-price">
              Shop:{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#FAF6F0] hover:text-[#F4A926]"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="tabular-price">
              Catering:{' '}
              <a
                href={BUSINESS_INFO.cateringPhoneHref}
                className="font-semibold text-[#FAF6F0] hover:text-[#F4A926]"
              >
                {BUSINESS_INFO.cateringPhoneDisplay}
              </a>
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 text-xs font-medium text-[#C6BEB4]">
              <a
                href={BUSINESS_INFO.toastOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4A926]"
              >
                Toast Ordering
              </a>
              <a
                href={BUSINESS_INFO.doorDashUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4A926]"
              >
                DoorDash
              </a>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4A926]"
              >
                Facebook
              </a>
              <a
                href={BUSINESS_INFO.yelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4A926]"
              >
                Yelp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#6E665E] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Timmy&apos;s Pizza &amp; Barbeque of Garrett. All rights reserved.</p>
          <p>Menu prices reflect a 4% cash discount · Hickory smoked daily in Garrett, IN.</p>
        </div>
      </div>
    </footer>
  );
}
