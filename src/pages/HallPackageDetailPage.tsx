import React, { useEffect } from 'react';
import {
  Home,
  ChevronRight,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { HALL_PACKAGES, HallPackageId } from '../data/venueData';
import { usePageSeo } from '../utils/seo';

const HALL_SEO_META: Record<
  HallPackageId,
  { title: string; description: string }
> = {
  'low-budget-plan': {
    title: 'Main Hall (Hall 1) | PADMASENA Convention Center, Palur',
    description:
      'Book Main Hall (Hall 1) at PADMASENA Convention Center in Palur, Chengalpattu—air-conditioned wedding convention hall and marriage hall with 600+ seating capacity.',
  },
  'high-budget-plan': {
    title: 'Hall 2 Banquet Hall | PADMASENA Convention Center, Palur',
    description:
      'Explore Hall 2 at PADMASENA Convention Center in Palur, Chengalpattu—an architectural banquet and function hall for weddings, receptions, and corporate events.',
  },
  'premium-budget-plan': {
    title: 'Hall 3 Convention Hall | PADMASENA Convention Center, Palur',
    description:
      'Host grand weddings, exhibitions, and conferences in Hall 3 at PADMASENA Convention Center—a premier convention hall and event venue in Palur, Chengalpattu.',
  },
};

interface HallPackageDetailPageProps {
  packageId: HallPackageId;
  onNavigate: (route: string, sectionId?: string) => void;
  onEnquirePackage: (packageName: string) => void;
}

export const HallPackageDetailPage: React.FC<HallPackageDetailPageProps> = ({
  packageId,
  onNavigate,
  onEnquirePackage,
}) => {
  const pkg = HALL_PACKAGES.find((p) => p.id === packageId) || HALL_PACKAGES[0];
  const otherHalls = HALL_PACKAGES.filter((p) => p.id !== pkg.id);
  const seoMeta = HALL_SEO_META[pkg.id] || HALL_SEO_META['low-budget-plan'];

  usePageSeo({
    title: seoMeta.title,
    description: seoMeta.description,
    canonicalPath: `/package/${pkg.id}`,
    ogImage: pkg.image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${pkg.title} – PADMASENA Convention Center`,
      serviceType: 'Convention Hall & Event Venue Rental',
      description: seoMeta.description,
      provider: {
        '@type': 'EventVenue',
        name: 'PADMASENA Convention Center',
        alternateName: 'Padmasena Convention Centre',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Palur Village',
          addressLocality: 'Chengalpattu',
          addressRegion: 'Tamil Nadu',
          postalCode: '603101',
          addressCountry: 'IN',
        },
      },
      areaServed: ['Palur', 'Chengalpattu', 'Walajabad', 'Kanchipuram'],
    },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [packageId]);

  return (
    <div className="min-h-screen bg-[#FAF8F2] dark:bg-[#06140e] text-[#202823] dark:text-gray-100 transition-colors duration-300">
      {/* Page Hero Banner (Matches Lawn Page Design) */}
      <section className="pt-28 pb-14 bg-[#E8F2E8] dark:bg-[#07150e] border-b border-[#cfdfcf]/70 dark:border-[#C5A45D]/30 relative overflow-hidden transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-5 font-medium">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#234D3C] dark:hover:text-[#C5A45D] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#C5A45D]" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <button
              onClick={() => onNavigate('/facility/hall-3')}
              className="hover:text-[#234D3C] dark:hover:text-[#C5A45D] transition-colors cursor-pointer"
            >
              Hall
            </button>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-[#234D3C] dark:text-[#C5A45D] font-semibold">
              {pkg.title}
            </span>
          </nav>

          {/* Hero Title & Action */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-px bg-[#C5A45D]" />
                <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
                  FACILITY DETAILS
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
                {pkg.title}
              </h1>

              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl font-light">
                {pkg.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('/facility/hall-3')}
                className="px-5 py-3 bg-white dark:bg-[#0c2317] border border-gray-300 dark:border-[#C5A45D]/40 text-[#234D3C] dark:text-gray-100 text-xs uppercase font-semibold tracking-[0.16em] hover:border-[#C5A45D] transition-all flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#C5A45D]" />
                <span>All Halls</span>
              </button>
              <button
                onClick={() => onEnquirePackage(pkg.title)}
                className="px-6 py-3 bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] text-xs uppercase font-semibold tracking-[0.18em] hover:bg-[#163b2c] dark:hover:bg-[#d8bc7a] transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C5A45D] dark:text-[#07150e]" />
                <span>Book Event</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container (Exact Lawn Page Structure) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        {/* Single Representative Image + Editorial Overview Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Large Featured Photograph (Only One Representative Image) */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3]/80 dark:border-[#C5A45D]/30 p-2 sm:p-3 shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-black">
                <img
                  src={pkg.image}
                  alt={`${pkg.title} – Air-conditioned convention hall at PADMASENA Convention Center in Palur, Chengalpattu`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#234D3C]/95 dark:bg-[#07150e]/95 border border-[#C5A45D]/50 px-3.5 py-1.5 text-white text-xs font-semibold tracking-wide">
                  {pkg.capacity}
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Overview & Direct Action */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D] block">
                OVERVIEW
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
                Crafted for Effortless Hospitality
              </h2>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {pkg.packageOverview}
              </p>
            </div>

            {/* Recommended For Chips */}
            <div className="space-y-2.5 pt-2 border-t border-gray-200 dark:border-white/10">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#234D3C] dark:text-[#C5A45D] block">
                Recommended For
              </span>
              <div className="flex flex-wrap gap-2">
                {pkg.idealFor.map((occasion, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 text-[#234D3C] dark:text-gray-200"
                  >
                    {occasion}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Enquiry CTA Box */}
            <div className="bg-white dark:bg-[#0c2317] border border-[#C5A45D]/40 p-5 space-y-3 shadow-sm">
              <button
                onClick={() => onEnquirePackage(pkg.title)}
                className="w-full py-3.5 bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] text-xs uppercase font-bold tracking-[0.2em] hover:bg-[#163b2c] dark:hover:bg-[#d8bc7a] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar className="w-4 h-4 text-[#C5A45D] dark:text-[#07150e]" />
                <span>BOOK EVENT &mdash; {pkg.title.toUpperCase()}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Key Specifications & Highlights Grid (Matches Lawn Page Design) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Technical & Capacity Specs */}
          <div className="lg:col-span-5 bg-white dark:bg-[#0c2317] border border-gray-200 dark:border-[#C5A45D]/30 p-6 sm:p-8 space-y-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D] block">
                SPECIFICATIONS
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#234D3C] dark:text-[#f3eedd] mt-1">
                Key Details
              </h3>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-white/10">
              {pkg.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <span className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">
                    {spec.label}
                  </span>
                  <span className="text-sm font-bold text-[#234D3C] dark:text-gray-100 sm:text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights & Amenities */}
          <div className="lg:col-span-7 bg-[#234D3C] dark:bg-[#081710] border border-[#C5A45D]/40 p-6 sm:p-8 text-white space-y-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D] block">
                INCLUDED AMENITIES
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Facility Highlights
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {pkg.facilities.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 bg-black/20 border border-white/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C5A45D] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Continue Exploring Other Halls Switcher */}
        <section className="pt-8 border-t border-[#e2d8c3] dark:border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D] block">
                CONTINUE EXPLORING
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#234D3C] dark:text-[#f3eedd] font-['Cormorant_Garamond',serif]">
                Other <span className="italic font-semibold text-[#C5A45D]">Halls</span>
              </h3>
            </div>
            <button
              onClick={() => onNavigate('/facility/hall-3')}
              className="text-xs uppercase font-semibold tracking-[0.18em] text-[#234D3C] dark:text-[#C5A45D] hover:underline cursor-pointer self-start sm:self-auto"
            >
              View All Halls &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherHalls.map((other) => (
              <button
                key={other.id}
                onClick={() => onNavigate(`/package/${other.id}`)}
                className="group bg-white dark:bg-[#0c2317] border border-gray-200 dark:border-white/10 hover:border-[#C5A45D] text-left transition-all duration-300 hover:shadow-lg overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-black">
                  <img
                    src={other.image}
                    alt={`${other.title} at PADMASENA Convention Center, Palur, Chengalpattu`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#234D3C] dark:text-[#f3eedd] group-hover:text-[#C5A45D] transition-colors">
                    {other.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#C5A45D] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
