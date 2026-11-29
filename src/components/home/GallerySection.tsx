import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';

import lowBudgetHallImg from '@/src/assets/images/low_budget_hall_1795401387682.jpg';
import highBudgetHallImg from '@/src/assets/images/high_budget_hall_1795401387033.jpg';
import premiumHallImg from '@/src/assets/images/premium_hall_1795401387554.jpg';
import eventLawnImg from '@/src/assets/images/event_lawn_1795401389503.jpg';
import panoMandapamHallImg from '@/src/assets/images/demo_pano_mandapam_hall_1795873233921.jpg';
import panoDiningHallImg from '@/src/assets/images/demo_pano_dining_hall_1795873232093.jpg';
import panoTempleCourtyardImg from '@/src/assets/images/demo_pano_temple_courtyard_1795873234674.jpg';
import panoSkyTerraceImg from '@/src/assets/images/demo_pano_sky_terrace_1795873236304.jpg';
import panoGrandFacadeImg from '@/src/assets/images/demo_pano_grand_facade_1795873237082.jpg';

export type GalleryCategory =
  | 'All'
  | 'Weddings'
  | 'Corporate Events'
  | 'Convention Halls'
  | 'Dining'
  | 'Rooms'
  | 'Lawn & Outdoor'
  | 'Celebrations';

export interface GalleryDisplayItem {
  id: number;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Weddings',
  'Corporate Events',
  'Convention Halls',
  'Dining',
  'Rooms',
  'Lawn & Outdoor',
  'Celebrations',
];

const CURATED_GALLERY_ITEMS: GalleryDisplayItem[] = [
  // Weddings (4 items)
  {
    id: 101,
    category: 'Weddings',
    image: panoMandapamHallImg,
  },
  {
    id: 102,
    category: 'Weddings',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 103,
    category: 'Weddings',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 104,
    category: 'Weddings',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
  },

  // Convention Halls (4 items)
  {
    id: 201,
    category: 'Convention Halls',
    image: premiumHallImg,
  },
  {
    id: 202,
    category: 'Convention Halls',
    image: highBudgetHallImg,
  },
  {
    id: 203,
    category: 'Convention Halls',
    image: lowBudgetHallImg,
  },
  {
    id: 204,
    category: 'Convention Halls',
    image: panoGrandFacadeImg,
  },

  // Corporate Events (4 items)
  {
    id: 301,
    category: 'Corporate Events',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 302,
    category: 'Corporate Events',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 303,
    category: 'Corporate Events',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 304,
    category: 'Corporate Events',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=85',
  },

  // Dining (4 items)
  {
    id: 401,
    category: 'Dining',
    image: panoDiningHallImg,
  },
  {
    id: 402,
    category: 'Dining',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 403,
    category: 'Dining',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 404,
    category: 'Dining',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
  },

  // Rooms (4 items)
  {
    id: 501,
    category: 'Rooms',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 502,
    category: 'Rooms',
    image:
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 503,
    category: 'Rooms',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 504,
    category: 'Rooms',
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
  },

  // Lawn & Outdoor (4 items)
  {
    id: 601,
    category: 'Lawn & Outdoor',
    image: eventLawnImg,
  },
  {
    id: 602,
    category: 'Lawn & Outdoor',
    image: panoTempleCourtyardImg,
  },
  {
    id: 603,
    category: 'Lawn & Outdoor',
    image: panoSkyTerraceImg,
  },
  {
    id: 604,
    category: 'Lawn & Outdoor',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
  },

  // Celebrations (4 items)
  {
    id: 701,
    category: 'Celebrations',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 702,
    category: 'Celebrations',
    image:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 703,
    category: 'Celebrations',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 704,
    category: 'Celebrations',
    image:
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85',
  },
];

/**
 * Each block of 4 items occupies exactly 8 grid cells (2 full rows on 4-col desktop, 4 full rows on 2-col tablet),
 * ensuring a balanced, interlocking Bento Grid with zero orphan gaps for both "All" and individual category views.
 */
const BENTO_SPAN_CLASSES = [
  // Block 1 (4 items -> 8 cells)
  'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2',
  'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1',
  'sm:col-span-1 sm:row-span-2 lg:col-span-1 lg:row-span-2',
  'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1',
  // Block 2 (4 items -> 8 cells)
  'sm:col-span-1 sm:row-span-2 lg:col-span-1 lg:row-span-2',
  'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1',
  'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2',
  'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1',
  // Block 3 (4 items -> 8 cells)
  'sm:col-span-2 sm:row-span-1 lg:col-span-2 lg:row-span-1',
  'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-1',
  'sm:col-span-1 sm:row-span-1 lg:col-span-1 lg:row-span-2',
  'sm:col-span-2 sm:row-span-1 lg:col-span-3 lg:row-span-1',
];

function normalizeGalleryCategory(
  raw?: string
): Exclude<GalleryCategory, 'All'> {
  if (!raw) return 'Convention Halls';
  const lower = raw.toLowerCase();
  if (lower.includes('wedding') || lower.includes('mandap')) return 'Weddings';
  if (lower.includes('corporate') || lower.includes('conference'))
    return 'Corporate Events';
  if (lower.includes('dining') || lower.includes('catering')) return 'Dining';
  if (lower.includes('room') || lower.includes('suite')) return 'Rooms';
  if (
    lower.includes('lawn') ||
    lower.includes('outdoor') ||
    lower.includes('courtyard') ||
    lower.includes('terrace')
  )
    return 'Lawn & Outdoor';
  if (lower.includes('celebration') || lower.includes('reception'))
    return 'Celebrations';
  return 'Convention Halls';
}

export const GallerySection: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryDisplayItem[]>(
    CURATED_GALLERY_ITEMS
  );
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && Array.isArray(data?.items) && data.items.length > 0) {
          const existingUrls = new Set(
            CURATED_GALLERY_ITEMS.map((g) => g.image)
          );
          const dynamicRows: GalleryDisplayItem[] = data.items
            .map((row: any, idx: number) => ({
              id: 10000 + idx,
              category: normalizeGalleryCategory(row.category),
              image: row.imageUrl || row.image,
            }))
            .filter(
              (item: GalleryDisplayItem) =>
                Boolean(item.image) && !existingUrls.has(item.image)
            );
          if (dynamicRows.length > 0) {
            setGalleryItems([...CURATED_GALLERY_ITEMS, ...dynamicRows]);
          }
        }
      } catch {
        // Keep curated gallery items if request fails
      }
    };
    fetchGallery();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleNext = useCallback(() => {
    if (selectedImageIndex !== null && filteredItems.length > 0) {
      setIsZoomed(false);
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  }, [selectedImageIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (selectedImageIndex !== null && filteredItems.length > 0) {
      setIsZoomed(false);
      setSelectedImageIndex(
        (selectedImageIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  }, [selectedImageIndex, filteredItems.length]);

  const handleCloseLightbox = useCallback(() => {
    setSelectedImageIndex(null);
    setIsZoomed(false);
  }, []);

  // Keyboard navigation in Fullscreen Lightbox
  useEffect(() => {
    if (selectedImageIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, handleCloseLightbox, handleNext, handlePrev]);

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#FAF8F2] dark:bg-[#06140e] relative border-t border-[#e2d8c3]/60 dark:border-[#C5A45D]/20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Label & Attractive Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-6 h-px bg-[#C5A45D]" />
            <span className="text-[11px] uppercase tracking-[0.28em] font-semibold text-[#C5A45D]">
              VENUE GALLERY
            </span>
            <span className="w-6 h-px bg-[#C5A45D]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
            Spaces Crafted for{' '}
            <span className="italic font-semibold text-[#C5A45D]">
              Unforgettable Moments.
            </span>
          </h2>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-10 sm:mb-12">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedImageIndex(null);
                  setIsZoomed(false);
                }}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] border-[#234D3C] dark:border-[#C5A45D] shadow-md'
                    : 'bg-white dark:bg-[#0c2317] text-[#234D3C] dark:text-gray-200 border-[#e2d8c3] dark:border-[#C5A45D]/25 hover:bg-[#E8F2E8] dark:hover:bg-[#122e20] hover:border-[#C5A45D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Premium Bento Grid Layout — Images Only with Smooth Hover & Zoom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] sm:auto-rows-[230px] lg:auto-rows-[240px] gap-3 sm:gap-4 grid-flow-dense">
          {filteredItems.map((item, index) => {
            const spanClass =
              BENTO_SPAN_CLASSES[index % BENTO_SPAN_CLASSES.length];

            return (
              <div
                key={`${item.id}-${index}`}
                onClick={() => {
                  setSelectedImageIndex(index);
                  setIsZoomed(false);
                }}
                className={`group relative overflow-hidden bg-gray-100 dark:bg-[#0c2317] border border-[#e2d8c3]/80 dark:border-[#C5A45D]/25 hover:border-[#C5A45D] shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer ${spanClass}`}
              >
                <img
                  src={item.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Subtle Luxury Hover Veil & Zoom Icon Indicator */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-11 h-11 bg-[#07150e]/80 backdrop-blur-xs border border-[#C5A45D] text-[#C5A45D] flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Interactive Lightbox with Zoom */}
      {selectedImageIndex !== null && filteredItems[selectedImageIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
          onClick={handleCloseLightbox}
        >
          {/* Top-Right Lightbox Controls: Counter, Zoom Toggle & Close */}
          <div
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="px-3 py-2 bg-white/10 border border-white/15 text-xs font-semibold tracking-widest text-[#C5A45D] select-none">
              {selectedImageIndex + 1} / {filteredItems.length}
            </span>

            <button
              type="button"
              onClick={() => setIsZoomed((prev) => !prev)}
              className="text-white hover:text-[#C5A45D] p-2.5 bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
              aria-label={isZoomed ? 'Zoom Out' : 'Zoom In'}
              title={isZoomed ? 'Zoom Out' : 'Zoom In'}
            >
              {isZoomed ? (
                <ZoomOut className="w-5 h-5" />
              ) : (
                <ZoomIn className="w-5 h-5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleCloseLightbox}
              className="text-white hover:text-[#C5A45D] p-2.5 bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Previous Image Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-[#C5A45D] p-2.5 sm:p-3.5 bg-black/60 hover:bg-black/85 border border-white/15 hover:border-[#C5A45D] transition-all z-50 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Next Image Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-[#C5A45D] p-2.5 sm:p-3.5 bg-black/60 hover:bg-black/85 border border-white/15 hover:border-[#C5A45D] transition-all z-50 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Active Lightbox Image with Interactive Zoom */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              setIsZoomed((prev) => !prev);
            }}
            className={`max-w-6xl max-h-[88vh] flex items-center justify-center relative p-2 overflow-hidden ${
              isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <img
              src={filteredItems[selectedImageIndex].image}
              alt=""
              referrerPolicy="no-referrer"
              className={`max-h-[84vh] w-auto max-w-full object-contain border border-[#C5A45D]/40 shadow-2xl transition-transform duration-500 ease-out ${
                isZoomed ? 'scale-125 sm:scale-150' : 'scale-100'
              }`}
            />
          </div>
        </div>
      )}
    </section>
  );
};
