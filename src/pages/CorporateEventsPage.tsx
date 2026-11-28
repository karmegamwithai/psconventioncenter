import React, { useEffect, useState } from 'react';
import {
  Home,
  ChevronRight,
  Calendar,
  Briefcase,
  Presentation,
  Award,
  Rocket,
  PartyPopper,
  GraduationCap,
  Users,
  CheckCircle2,
  Monitor,
  Wind,
  ShieldCheck,
  Car,
  UtensilsCrossed,
  Phone,
  Maximize2,
  X,
  ChevronLeft,
} from 'lucide-react';
import { CursorPerspectiveCard } from '../components/common/CursorPerspectiveCard';
import { VENUE_INFO } from '../data/venueData';

interface CorporateEventsPageProps {
  onNavigate: (route: string, sectionId?: string) => void;
  onBookCorporateEvent: (eventName: string) => void;
}

interface CorporateGalleryImage {
  id: string;
  category: string;
  title: string;
  src: string;
  description: string;
}

interface CorporateEventCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  capacity: string;
  recommendedPackage: string;
  image: string;
  description: string;
  highlights: string[];
  gallery: CorporateGalleryImage[];
}

const CORPORATE_EVENT_CATEGORIES: CorporateEventCategory[] = [
  {
    id: 'corporate-meetings',
    title: 'Corporate Meetings',
    subtitle: 'Executive Boardrooms, Leadership Reviews & Shareholder Gatherings',
    icon: Briefcase,
    capacity: '150 – 400 Seated',
    recommendedPackage: 'Low Budget Plan – Hall',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=80',
    description:
      'Padmasena Convention Center supports executive corporate meetings, leadership reviews, and shareholder assemblies with pillarless air-conditioned halls, crisp PA acoustics, flexible seating layouts, and uninterrupted generator power backup.',
    highlights: [
      'Flexible boardroom, classroom, U-shape, or theater seating configurations',
      'Clear acoustic sound distribution with wireless microphones and podium',
      'Executive tea, coffee, and working lunch service in our AC dining wing',
    ],
    gallery: [
      {
        id: 'cm-1',
        category: 'Corporate Meetings',
        title: 'Executive Leadership Meeting Setup',
        src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=80',
        description:
          'Climate-controlled hall arranged for focused executive briefings and quarterly strategy reviews.',
      },
      {
        id: 'cm-2',
        category: 'Corporate Meetings',
        title: 'Boardroom & Delegate Discussion Seating',
        src: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1000&q=80',
        description:
          'Structured delegate seating with clear sightlines, podium lighting, and integrated audio support.',
      },
      {
        id: 'cm-3',
        category: 'Corporate Meetings',
        title: 'VIP Lounge & Networking Break Area',
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
        description:
          'Dedicated refreshment and breakout spaces supported by our 300-seat air-conditioned dining hall.',
      },
    ],
  },
  {
    id: 'business-conferences',
    title: 'Business Conferences',
    subtitle: 'Large-Scale Conventions, Industry Seminars & Symposia',
    icon: Presentation,
    capacity: '600 Seated • 1,000 Floating',
    recommendedPackage: 'Premium Budget Plan – Hall',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80',
    description:
      'Our flagship hall supports full-day business conferences, industry summits, and professional conventions with a wide elevated stage, integrated HD LED display wall, coffered acoustic ceilings, and seamless registration flow.',
    highlights: [
      'Wide elevated stage with high-definition LED display wall for keynote presentations',
      'Coffered acoustic ceiling architecture ensuring speech clarity across 600+ seats',
      'Spacious entry concourse for delegate check-in and dual-gate vehicle arrival',
    ],
    gallery: [
      {
        id: 'bc-1',
        category: 'Business Conferences',
        title: 'Main Convention Auditorium Seating',
        src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80',
        description:
          'Full-capacity pillarless conference auditorium accommodating up to 600 seated delegates.',
      },
      {
        id: 'bc-2',
        category: 'Business Conferences',
        title: 'Keynote Stage & HD LED Presentation Wall',
        src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
        description:
          'Elevated keynote podium and wide-format LED backdrop engineered for high-impact panels.',
      },
      {
        id: 'bc-3',
        category: 'Business Conferences',
        title: 'Delegate Concourse & Seminar Layout',
        src: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1000&q=80',
        description:
          'Organized aisle spacing, centralized HVAC cooling, and 100% DG backup for full-day summits.',
      },
    ],
  },
  {
    id: 'product-launches',
    title: 'Product Launches',
    subtitle: 'High-Impact Brand Reveals, Trade Showcases & Media Events',
    icon: Rocket,
    capacity: 'HD LED Stage & Courtyard Display',
    recommendedPackage: 'Premium Budget Plan – Hall',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80',
    description:
      'Create a memorable brand impression with our crystal-lit ballroom stage, integrated HD LED wall for launch films, appointed stage decor teams, and open courtyard lawn space for interactive product or automobile displays.',
    highlights: [
      'High-definition LED backdrop wall for live product reveals and brand visuals',
      'Combined indoor ballroom stage and outdoor manicured lawn display zones',
      '6 air-conditioned guest suites with elevator access for VIP guests and media briefings',
    ],
    gallery: [
      {
        id: 'pl-1',
        category: 'Product Launches',
        title: 'Brand Reveal Stage & Lighting Rig',
        src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80',
        description:
          'Expansive elevated stage with custom spotlighting and HD visual display for product unveilings.',
      },
      {
        id: 'pl-2',
        category: 'Product Launches',
        title: 'Exhibition & Showcase Floor Arrangement',
        src: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1000&q=80',
        description:
          'Versatile floor layout supporting product demonstration booths, press seating, and partner displays.',
      },
      {
        id: 'pl-3',
        category: 'Product Launches',
        title: 'Media Briefing & Guest Hospitality Zone',
        src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80',
        description:
          'Dedicated reception and hospitality arrangements for invited dealers, media, and dignitaries.',
      },
    ],
  },
  {
    id: 'corporate-annual-day-functions',
    title: 'Corporate Annual Day Functions',
    subtitle: 'Enterprise Galas, Employee Recognition & Cultural Evenings',
    icon: Award,
    capacity: '600+ Auditorium Seating & Green Rooms',
    recommendedPackage: 'Premium Budget Plan – Hall',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
    description:
      'Celebrate your organization’s yearly achievements with a grand auditorium stage for award ceremonies and cultural performances, supported by backstage green rooms, 6 AC suites, and large-scale banquet dining for employees and families.',
    highlights: [
      'Full-width performance and trophy presentation stage with concert-grade lighting',
      'Dedicated air-conditioned backstage dressing rooms and 6 guest rooms with lift',
      '24/7 CCTV security, dual entry/exit gates, and batch dining for up to 1,000 guests',
    ],
    gallery: [
      {
        id: 'ad-1',
        category: 'Corporate Annual Day Functions',
        title: 'Grand Annual Day Stage & Illumination',
        src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
        description:
          'Festive stage illumination for employee excellence awards, leadership addresses, and cultural shows.',
      },
      {
        id: 'ad-2',
        category: 'Corporate Annual Day Functions',
        title: 'Awards Night Auditorium & Family Seating',
        src: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80',
        description:
          'Spacious air-conditioned auditorium layout designed for employees, executives, and families.',
      },
      {
        id: 'ad-3',
        category: 'Corporate Annual Day Functions',
        title: 'Cultural Performance & Trophy Presentation Setup',
        src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
        description:
          'Elevated stage with backstage green room access and uninterrupted 100% generator backup.',
      },
    ],
  },
  {
    id: 'corporate-celebrations',
    title: 'Corporate Celebrations',
    subtitle: 'Milestone Anniversaries, Festive Banquets & Gala Dinners',
    icon: PartyPopper,
    capacity: 'Up to 1,000 Floating Guests',
    recommendedPackage: 'High Budget Plan – Hall',
    image:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80',
    description:
      'Host unforgettable company anniversary dinners, founder’s day celebrations, and festive corporate banquets across our chandelier-lit banquet hall, manicured evening lawn, and 300-seat air-conditioned dining hall.',
    highlights: [
      '300-seat centralized AC dining hall (500 floating per batch) with buffet or plated setups',
      'Separate pure-vegetarian indoor kitchen and outdoor non-vegetarian cooking facilities',
      'Manicured courtyard lawn and first-floor open terrace for evening mixers',
    ],
    gallery: [
      {
        id: 'cc-1',
        category: 'Corporate Celebrations',
        title: 'Corporate Gala Banquet & Chandelier Hall',
        src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80',
        description:
          'Warm chandelier ambiance and elegant table arrangements for milestone company celebrations.',
      },
      {
        id: 'cc-2',
        category: 'Corporate Celebrations',
        title: 'Evening Courtyard & Festive Reception Setup',
        src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
        description:
          'Outdoor festoon lighting and lawn reception arrangements for relaxed corporate hospitality.',
      },
      {
        id: 'cc-3',
        category: 'Corporate Celebrations',
        title: 'Executive Buffet & Banquet Dining Experience',
        src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80',
        description:
          'Multi-cuisine vegetarian and non-vegetarian catering setups in our centralized AC dining wing.',
      },
    ],
  },
  {
    id: 'training-programs-workshops',
    title: 'Training Programs and Workshops',
    subtitle: 'Skill Development Seminars, Certification Camps & Interactive Workshops',
    icon: GraduationCap,
    capacity: '150 – 400 Seated Classroom / Cluster',
    recommendedPackage: 'High Budget Plan – Hall',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    description:
      'Designed for corporate training programs, technical workshops, and institutional faculty development days, our venue offers distraction-free air-conditioned halls, bright recessed lighting, visual presentation screens, and scheduled refreshment service.',
    highlights: [
      'Bright, distraction-free classroom and cluster table seating for hands-on workshops',
      'Continuous centralized HVAC cooling and 100% power backup for laptops and AV rigs',
      'Timed morning tea, buffet lunch, and evening refreshment service in the dining hall',
    ],
    gallery: [
      {
        id: 'tp-1',
        category: 'Training Programs and Workshops',
        title: 'Interactive Corporate Workshop & Seminar Setup',
        src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
        description:
          'Clear visual projection, podium audio, and comfortable seating for full-day training sessions.',
      },
      {
        id: 'tp-2',
        category: 'Training Programs and Workshops',
        title: 'Collaborative Cluster & Classroom Arrangement',
        src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        description:
          'Team workshop tables arranged for group exercises, technical training, and leadership coaching.',
      },
      {
        id: 'tp-3',
        category: 'Training Programs and Workshops',
        title: 'Hands-On Certification & Learning Environment',
        src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
        description:
          'Well-lit, quiet acoustic environment with reliable power backup and dedicated dining support.',
      },
    ],
  },
];

const ALL_CORPORATE_GALLERY_IMAGES: CorporateGalleryImage[] =
  CORPORATE_EVENT_CATEGORIES.flatMap((cat) => cat.gallery);

const CORPORATE_FACILITY_HIGHLIGHTS = [
  {
    icon: Wind,
    title: '100% Centralized AC',
    description:
      'High-capacity centralized HVAC climate control across main convention and dining halls.',
  },
  {
    icon: Monitor,
    title: 'HD LED Display & Audio',
    description:
      'Integrated high-definition LED stage wall and acoustic ceiling design for presentations.',
  },
  {
    icon: Users,
    title: '600+ Seated / 1,000 Floating',
    description:
      'Three versatile hall plans (Low Budget, High Budget, and Premium) tailored to delegate counts.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Executive Dining Wing',
    description:
      '300-seat AC dining hall supporting both vegetarian indoor and non-vegetarian outdoor catering.',
  },
  {
    icon: ShieldCheck,
    title: '100% DG Power & Security',
    description:
      'Uninterrupted generator backup and 24/7 multi-angle CCTV surveillance across the campus.',
  },
  {
    icon: Car,
    title: 'Strategic Connectivity',
    description:
      'Located in Palur (12 km from Chengalpattu) with 30-car parking and separate entry/exit gates.',
  },
];

export const CorporateEventsPage: React.FC<CorporateEventsPageProps> = ({
  onNavigate,
  onBookCorporateEvent,
}) => {
  const [activeGalleryCategory, setActiveGalleryCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredGalleryImages =
    activeGalleryCategory === 'All'
      ? ALL_CORPORATE_GALLERY_IMAGES
      : ALL_CORPORATE_GALLERY_IMAGES.filter(
          (img) => img.category === activeGalleryCategory
        );

  const handleOpenLightbox = (imageId: string) => {
    const idx = filteredGalleryImages.findIndex((img) => img.id === imageId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handleNextLightbox = () => {
    if (lightboxIndex !== null && filteredGalleryImages.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % filteredGalleryImages.length);
    }
  };

  const handlePrevLightbox = () => {
    if (lightboxIndex !== null && filteredGalleryImages.length > 0) {
      setLightboxIndex(
        (lightboxIndex - 1 + filteredGalleryImages.length) %
          filteredGalleryImages.length
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F2] dark:bg-[#06140e] text-[#202823] dark:text-gray-100 transition-colors duration-300">
      {/* Page Hero Banner */}
      <section className="pt-28 pb-16 bg-[#E8F2E8] dark:bg-[#07150e] border-b border-[#cfdfcf]/70 dark:border-[#C5A45D]/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-5 font-medium">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-[#234D3C] dark:hover:text-[#C5A45D] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#C5A45D]" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-[#234D3C] dark:text-[#C5A45D] font-semibold">
              Corporate Events
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-px bg-[#C5A45D]" />
                <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
                  MEETINGS &bull; CONFERENCES &bull; LAUNCHES &bull; WORKSHOPS
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
                Distinguished Spaces for{' '}
                <span className="italic font-semibold text-[#C5A45D]">
                  Corporate Events.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl font-light">
                From executive corporate meetings, business conferences, and product launches to annual day functions, corporate celebrations, and training workshops, Padmasena Convention Center delivers world-class business hospitality in Palur, Chengalpattu.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <button
                onClick={() => onNavigate('/', 'contact')}
                className="px-6 py-3.5 bg-white dark:bg-[#0c2317] border border-[#234D3C] dark:border-[#C5A45D]/50 text-[#234D3C] dark:text-[#C5A45D] text-xs uppercase font-bold tracking-[0.18em] hover:bg-[#FAF8F2] transition-all flex items-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#C5A45D]" />
                <span>Contact</span>
              </button>
              <button
                onClick={() => onNavigate('/booking', 'booking-enquiry-form')}
                className="px-7 py-3.5 bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] text-xs uppercase font-bold tracking-[0.2em] hover:bg-[#163b2c] dark:hover:bg-[#d8bc7a] transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar className="w-4 h-4 text-[#C5A45D] dark:text-[#07150e]" />
                <span>Book Event</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-24">
        {/* SECTION 1: 6 Corporate Event Categories with Descriptions & Category Thumbnails */}
        <section className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
              TAILORED BUSINESS HOSPITALITY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
              Corporate Facilities &amp; Services for{' '}
              <span className="italic font-semibold text-[#C5A45D]">
                Every Business Occasion.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 max-w-2xl mx-auto pt-1">
              Explore how our climate-controlled convention halls, HD LED stage systems, executive dining wing, and manicured grounds support each corporate event format.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORPORATE_EVENT_CATEGORIES.map((item) => {
              const IconComponent = item.icon;
              return (
                <CursorPerspectiveCard key={item.id} maxRotation={5} className="h-full">
                  <div className="group bg-white dark:bg-[#0c2317] border border-gray-200 dark:border-[#C5A45D]/30 hover:border-[#C5A45D] transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col h-full">
                    {/* Consistent 16:10 Image Header */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0f251c]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 bg-[#234D3C]/95 border border-[#C5A45D]/50 px-3 py-1 flex items-center gap-1.5">
                        <IconComponent className="w-3.5 h-3.5 text-[#C5A45D]" />
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A45D]">
                          {item.capacity}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-[10px] uppercase tracking-widest text-[#C5A45D] font-bold block">
                          {item.subtitle}
                        </span>
                        <h3 className="text-xl font-bold font-['Cormorant_Garamond',serif]">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {item.description}
                        </p>

                        <ul className="space-y-2 pt-2 border-t border-gray-100 dark:border-white/10">
                          {item.highlights.map((hl, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A45D] shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Category Mini Gallery Strip (3 Consistent 16:10 Thumbnails) */}
                        <div className="pt-3 border-t border-gray-100 dark:border-white/10 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-[#234D3C] dark:text-[#C5A45D]">
                              Event Setup Gallery
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveGalleryCategory(item.title);
                                const el = document.getElementById('corporate-events-gallery');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A45D] hover:underline cursor-pointer"
                            >
                              View Gallery &rarr;
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {item.gallery.map((gImg) => (
                              <button
                                key={gImg.id}
                                type="button"
                                onClick={() => {
                                  setActiveGalleryCategory('All');
                                  setTimeout(() => handleOpenLightbox(gImg.id), 0);
                                }}
                                className="group/thumb relative aspect-[16/10] overflow-hidden border border-gray-200 dark:border-white/10 hover:border-[#C5A45D] cursor-pointer bg-gray-100 dark:bg-black"
                                title={gImg.title}
                              >
                                <img
                                  src={gImg.src}
                                  alt={gImg.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                                  loading="lazy"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onBookCorporateEvent(item.recommendedPackage)}
                        className="w-full py-3 px-4 bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] text-xs uppercase font-bold tracking-[0.18em] hover:bg-[#163b2c] dark:hover:bg-[#d8bc7a] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#C5A45D] dark:text-[#07150e]" />
                        <span>Book Event</span>
                      </button>
                    </div>
                  </div>
                </CursorPerspectiveCard>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: Dedicated Corporate Event Category Gallery */}
        <section
          id="corporate-events-gallery"
          className="pt-8 border-t border-[#e2d8c3] dark:border-white/10 space-y-10"
        >
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
              CORPORATE VENUE GALLERY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
              Corporate Event{' '}
              <span className="italic font-semibold text-[#C5A45D]">
                Setups &amp; Environments.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              Filter by corporate event category to view seating layouts, stage configurations, workshop arrangements, and banquet setups.
            </p>
          </div>

          {/* Filter Tabs for All 6 Corporate Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              'All',
              ...CORPORATE_EVENT_CATEGORIES.map((c) => c.title),
            ].map((categoryName) => (
              <button
                key={categoryName}
                type="button"
                onClick={() => setActiveGalleryCategory(categoryName)}
                className={`px-3.5 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeGalleryCategory === categoryName
                    ? 'bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] shadow-md'
                    : 'bg-white dark:bg-[#0c2317] text-gray-700 dark:text-gray-200 hover:bg-[#E8F2E8] dark:hover:bg-[#122e20] border border-gray-200 dark:border-white/10'
                }`}
              >
                {categoryName}
              </button>
            ))}
          </div>

          {/* Gallery Grid with Consistent 16:10 Aspect Ratio & Descriptions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGalleryImages.map((imgItem) => (
              <div
                key={imgItem.id}
                onClick={() => handleOpenLightbox(imgItem.id)}
                className="group bg-white dark:bg-[#0c2317] border border-gray-200 dark:border-[#C5A45D]/30 hover:border-[#C5A45D] transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-black">
                  <img
                    src={imgItem.src}
                    alt={imgItem.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#234D3C]/95 border border-[#C5A45D]/50 px-2.5 py-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A45D]">
                      {imgItem.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-3.5 py-2 bg-[#C5A45D] text-[#07150e] text-[11px] uppercase font-bold tracking-wider flex items-center gap-1.5 shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>View Image</span>
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <h3 className="text-base font-bold text-[#234D3C] dark:text-[#f3eedd] group-hover:text-[#C5A45D] transition-colors">
                    {imgItem.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                    {imgItem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: Corporate Facility Highlights */}
        <section className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 p-8 sm:p-12 space-y-10 shadow-md">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D] block">
                CORPORATE INFRASTRUCTURE
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif] mt-1">
                Executive Facility{' '}
                <span className="italic font-semibold text-[#C5A45D]">
                  Highlights.
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
              <Phone className="w-4 h-4 text-[#C5A45D]" />
              <span>Corporate Desk: {VENUE_INFO.contact.phone}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE_FACILITY_HIGHLIGHTS.map((feat, idx) => {
              const FeatIcon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-[#FAF8F2] dark:bg-[#07150e] border border-[#e2d8c3]/80 dark:border-[#C5A45D]/25 space-y-3"
                >
                  <div className="w-11 h-11 bg-[#234D3C] dark:bg-[#C5A45D] text-[#C5A45D] dark:text-[#07150e] flex items-center justify-center">
                    <FeatIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#234D3C] dark:text-[#f3eedd]">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: Bottom Corporate Enquiry CTA */}
        <section className="bg-[#234D3C] dark:bg-[#081710] border border-[#C5A45D]/40 p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A45D] font-bold">
              RESERVE YOUR CORPORATE DATES
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold font-['Cormorant_Garamond',serif]">
              Plan Your Next Conference, Launch, or Workshop With Us
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              Submit your event enquiry online and our venue coordinator will prepare a customized corporate hall and catering arrangement.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('/', 'contact')}
              className="px-6 py-4 border border-[#C5A45D] text-white text-xs uppercase font-bold tracking-[0.2em] hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#C5A45D]" />
              <span>Contact</span>
            </button>
            <button
              onClick={() => onNavigate('/booking', 'booking-enquiry-form')}
              className="px-8 py-4 bg-[#C5A45D] text-[#07150e] text-xs uppercase font-bold tracking-[0.2em] hover:bg-[#d8bc7a] transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Event</span>
            </button>
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox Modal for Corporate Gallery */}
      {lightboxIndex !== null && filteredGalleryImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white hover:text-[#C5A45D] p-2 bg-white/10 hover:bg-white/20 transition-colors z-50 cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevLightbox();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-[#C5A45D] p-2.5 bg-black/60 hover:bg-black/80 transition-colors z-50 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNextLightbox();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-[#C5A45D] p-2.5 bg-black/60 hover:bg-black/80 transition-colors z-50 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center relative p-2"
          >
            <img
              src={filteredGalleryImages[lightboxIndex].src}
              alt={filteredGalleryImages[lightboxIndex].title}
              className="max-h-[70vh] sm:max-h-[74vh] w-auto max-w-full object-contain border border-[#C5A45D]/40 shadow-2xl"
            />
            <div className="mt-4 text-center text-white space-y-1">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#C5A45D] font-bold">
                {filteredGalleryImages[lightboxIndex].category}
              </span>
              <h3 className="text-lg sm:text-xl font-bold">
                {filteredGalleryImages[lightboxIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light max-w-xl mx-auto">
                {filteredGalleryImages[lightboxIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
