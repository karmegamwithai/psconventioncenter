import React, { useState, useEffect, useMemo } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/venueData';
import { CursorPerspectiveCard } from '../common/CursorPerspectiveCard';

export interface GalleryDisplayItem {
  id: number;
  title: string;
  category: string;
  image: string;
  caption: string;
}

const FACILITY_GALLERY_CATEGORIES = [
  'Low Budget Plan – Hall',
  'High Budget Plan – Hall',
  'Premium Budget Plan – Hall',
  'Lawn',
  'Rooms',
  'Dining & Catering',
];

export const GallerySection: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryDisplayItem[]>(GALLERY_ITEMS);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  useEffect(() => {
    let isMounted = true;
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && Array.isArray(data?.items) && data.items.length > 0) {
          const existingUrls = new Set(GALLERY_ITEMS.map((g) => g.image));
          const dynamicRows: GalleryDisplayItem[] = data.items
            .map((row: any, idx: number) => ({
              id: Number(row.id) + 1000 + idx,
              title: row.title,
              category: row.category,
              image: row.imageUrl || row.image,
              caption: row.caption || '',
            }))
            .filter(
              (item: GalleryDisplayItem) =>
                Boolean(item.image) && !existingUrls.has(item.image)
            );
          setGalleryItems([...GALLERY_ITEMS, ...dynamicRows]);
        }
      } catch {
        // Keep initial curated facility items if request fails
      }
    };
    fetchGallery();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const dynamicCats = Array.from(new Set(galleryItems.map((i) => i.category)));
    return Array.from(
      new Set(['All', ...FACILITY_GALLERY_CATEGORIES, ...dynamicCats])
    );
  }, [galleryItems]);

  const filteredItems =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const handleNext = () => {
    if (selectedImageIndex !== null && filteredItems.length > 0) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (selectedImageIndex !== null && filteredItems.length > 0) {
      setSelectedImageIndex(
        (selectedImageIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#FAF8F2] dark:bg-[#06140e] relative border-t border-[#e2d8c3]/60 dark:border-[#C5A45D]/20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
            A GLIMPSE OF OUR VENUE &amp; PACKAGES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight font-['Cormorant_Garamond',serif]">
            Spaces That Inspire <br />
            <span className="italic font-semibold text-[#C5A45D]">
              Beautiful Memories.
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 max-w-2xl mx-auto pt-1">
            Explore our three convention hall packages, manicured courtyard lawn, air-conditioned guest rooms, and dining &amp; catering facilities.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveFilter(cat);
                setSelectedImageIndex(null);
              }}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] shadow-md'
                  : 'bg-white dark:bg-[#0c2317] text-gray-700 dark:text-gray-200 hover:bg-[#E8F2E8] dark:hover:bg-[#122e20] hover:text-[#234D3C] dark:hover:text-[#C5A45D] border border-gray-200 dark:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid with Consistent 16:10 Aspect Ratio & Descriptions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <CursorPerspectiveCard
              key={item.id}
              maxRotation={6}
              onClick={() => setSelectedImageIndex(index)}
              className="cursor-pointer h-full"
            >
              <div className="group bg-white dark:bg-[#0c2317] border border-gray-200 dark:border-[#C5A45D]/30 hover:border-[#C5A45D] shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full">
                {/* Consistent 16:10 Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#234D3C]/95 border border-[#C5A45D]/50 px-2.5 py-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A45D]">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-3.5 py-2 bg-[#C5A45D] text-[#07150e] text-[11px] uppercase font-bold tracking-wider flex items-center gap-1.5 shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>View Fullsize</span>
                    </div>
                  </div>
                </div>

                {/* Image Title & Description */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <h4 className="text-base font-bold text-[#234D3C] dark:text-[#f3eedd] group-hover:text-[#C5A45D] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </CursorPerspectiveCard>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedImageIndex !== null && filteredItems[selectedImageIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
          onClick={() => setSelectedImageIndex(null)}
        >
          <button
            onClick={() => setSelectedImageIndex(null)}
            className="absolute top-3 right-3 sm:top-6 sm:right-6 text-white hover:text-[#C5A45D] p-2 bg-white/10 hover:bg-white/20 transition-colors z-50 cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-[#C5A45D] p-2 sm:p-3 bg-black/60 hover:bg-black/80 transition-colors z-50 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-[#C5A45D] p-2 sm:p-3 bg-black/60 hover:bg-black/80 transition-colors z-50 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Active Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center relative p-2"
          >
            <img
              src={filteredItems[selectedImageIndex].image}
              alt={filteredItems[selectedImageIndex].title}
              className="max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain border border-[#C5A45D]/40 shadow-2xl"
            />
            <div className="mt-4 text-center text-white space-y-1">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#C5A45D] font-bold">
                {filteredItems[selectedImageIndex].category}
              </span>
              <h3 className="text-lg sm:text-xl font-bold">
                {filteredItems[selectedImageIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light max-w-lg mx-auto">
                {filteredItems[selectedImageIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
