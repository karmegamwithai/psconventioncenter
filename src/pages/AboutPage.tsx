import React, { useEffect } from 'react';
import {
  Home,
  ChevronRight,
  Calendar,
  Compass,
  Target,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { CursorPerspectiveCard } from '../components/common/CursorPerspectiveCard';
import { usePageSeo } from '../utils/seo';

interface AboutPageProps {
  onNavigate: (route: string, sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  usePageSeo({
    title: 'About PADMASENA Convention Center | Palur, Chengalpattu',
    description:
      'Learn about PADMASENA Convention Center in Palur, Chengalpattu—a wedding convention center, marriage hall, and event venue built by Padmasena Enterprises.',
    canonicalPath: '/about',
    ogImage: '/assets/aistudio/front_view_realistic_05b715ce.jpeg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'EventVenue',
      name: 'PADMASENA Convention Center',
      alternateName: 'Padmasena Convention Centre',
      description:
        'PADMASENA Convention Center is a wedding convention center, marriage hall, and function hall in Palur Village, Chengalpattu, Tamil Nadu.',
      telephone: '+91 9384691753',
      maximumAttendeeCapacity: 600,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Palur Village',
        addressLocality: 'Chengalpattu',
        addressRegion: 'Tamil Nadu',
        postalCode: '603101',
        addressCountry: 'IN',
      },
    },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F2] dark:bg-[#06140e] text-[#202823] dark:text-gray-100 transition-colors duration-300">
      {/* Page Hero Banner: PURPOSE */}
      <section className="pt-28 pb-16 bg-[#E8F2E8] dark:bg-[#07150e] border-b border-[#cfdfcf]/70 dark:border-[#C5A45D]/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-6 font-medium">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#234D3C] dark:hover:text-[#C5A45D] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#C5A45D]" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-[#234D3C] dark:text-[#C5A45D] font-semibold">About Us</span>
          </nav>

          {/* PURPOSE Section */}
          <div className="max-w-4xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-px bg-[#C5A45D]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
                ABOUT PADMASENA
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
              PURPOSE
            </h1>

            <div className="space-y-4 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-light">
              <p>
                PADMASENA is the happening place that turns gatherings into genuine celebration &ndash; delivered with the discipline and care to make sure the joy is real, not just promised &amp; also Entertain, Engage and Educate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* SECTION 1: ABOUT PADMASENA ENTERPRISES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <CursorPerspectiveCard maxRotation={5}>
              <div className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/40 p-3 shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0f251c]">
                  <img
                    src="/assets/aistudio/front_view_realistic_05b715ce.jpeg"
                    alt="PADMASENA Convention Center exterior in Palur Village, Chengalpattu – Wedding Convention Center and Event Venue"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#C5A45D] shrink-0" />
                    <span className="text-xs font-semibold tracking-wide">
                      Padmasena Enterprises &bull; Palur Village
                    </span>
                  </div>
                </div>
              </div>
            </CursorPerspectiveCard>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#C5A45D]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
                OUR JOURNEY
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
              ABOUT{' '}
              <span className="italic font-semibold text-[#C5A45D]">
                PADMASENA ENTERPRISES
              </span>
            </h2>

            <div className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3]/80 dark:border-[#C5A45D]/30 border-l-4 border-l-[#C5A45D] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                The idea for Padmasena Enterprises was conceptualized by its founder, Mrs. Padmaja Senapathi, in the year 2023 for starting a business to generate revenue with a social cause. Core members were required to be created for the project.
              </p>
              <p>
                With the help of the core members formed for the company, Mr. R. Senapathi, Miss Amirtha, and Mr. Lalith, the idea for the business took the shape of Padmasena Enterprises.
              </p>
              <p>
                In the year 2024, the name PADMASENA ENTERPRISES was registered with the MSME for hospitality business.
              </p>
              <p>
                The site for the convention center was chosen at PALUR village, which is 12 km from Chengalpattu and 10 km from Walajabad. Nearest bus stand is Melachery Bus stand, Railway station is Palur and Airport is Chennai nearest police station is Palur police station around 2km from site.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: MISSION & VISION */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
              OUR DIRECTION
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
              Mission &amp;{' '}
              <span className="italic font-semibold text-[#C5A45D]">Vision.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Mission Card */}
            <CursorPerspectiveCard maxRotation={5} className="h-full">
              <div className="bg-white dark:bg-[#0c2317] text-[#202823] dark:text-gray-100 border border-[#e2d8c3] dark:border-[#C5A45D]/40 border-t-4 border-t-[#234D3C] dark:border-t-[#C5A45D] p-8 sm:p-10 shadow-xl h-full flex flex-col space-y-5">
                <div className="w-12 h-12 bg-[#FAF8F2] dark:bg-[#07150e] border border-[#C5A45D]/50 flex items-center justify-center text-[#234D3C] dark:text-[#C5A45D]">
                  <Target className="w-6 h-6" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-['Cormorant_Garamond',serif] text-[#234D3C] dark:text-[#f3eedd] tracking-wide">
                  MISSION
                </h3>

                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  To provide best facility for conducting family function and convection in nearby areas and also best CSR activity to local people and contribute best in growth of local economy.
                </p>
              </div>
            </CursorPerspectiveCard>

            {/* Vision Card */}
            <CursorPerspectiveCard maxRotation={5} className="h-full">
              <div className="bg-[#234D3C] dark:bg-[#081710] text-white border border-[#C5A45D]/40 border-t-4 border-t-[#C5A45D] p-8 sm:p-10 shadow-xl h-full flex flex-col space-y-5">
                <div className="w-12 h-12 bg-white/10 border border-[#C5A45D]/50 flex items-center justify-center text-[#C5A45D]">
                  <Compass className="w-6 h-6" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-['Cormorant_Garamond',serif] text-white tracking-wide">
                  VISION
                </h3>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm sm:text-base text-gray-200 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A45D] shrink-0 mt-0.5" />
                    <span>
                      Generate breakeven in business in two years and generate 3 crore revenue per year.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm sm:text-base text-gray-200 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A45D] shrink-0 mt-0.5" />
                    <span>
                      Generate 5 crore revenue per year in 5 years and become local business brand and landmark for nearby area.
                    </span>
                  </li>
                </ul>
              </div>
            </CursorPerspectiveCard>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="bg-[#234D3C] dark:bg-[#081710] border border-[#C5A45D]/40 p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A45D] font-bold">
              PLAN YOUR MILESTONE WITH US
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold font-['Cormorant_Garamond',serif]">
              Ready to Host Your Event at Padmasena Convention Center?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              Explore our convention halls and facilities or reserve your preferred dates online in minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <button
              onClick={() => onNavigate('/booking', 'booking-calendar')}
              className="px-8 py-4 bg-[#C5A45D] text-[#07150e] text-xs uppercase font-bold tracking-[0.2em] hover:bg-[#d8bc7a] transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Event</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
