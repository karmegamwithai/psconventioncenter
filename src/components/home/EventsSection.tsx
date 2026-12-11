import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { EVENTS } from '../../data/venueData';
import { CursorPerspectiveCard } from '../common/CursorPerspectiveCard';
import gsap from 'gsap';

interface EventsSectionProps {
  onSelectEvent: (eventTitle: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onSelectEvent }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.event-card-item',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="events" ref={sectionRef} className="pt-10 sm:pt-14 pb-24 sm:pb-32 bg-[#FAF8F2] dark:bg-[#06140e] relative border-t border-[#e2d8c3]/60 dark:border-[#C5A45D]/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
            CELEBRATE WITH US
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight">
            Every Occasion Deserves <br />
            <span className="italic font-semibold text-[#C5A45D]">Something Special.</span>
          </h2>
        </div>

        {/* Responsive Image Card Grid with Cursor Perspective */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENTS.map((event) => (
            <CursorPerspectiveCard
              key={event.id}
              maxRotation={10}
              onClick={() => onSelectEvent(event.title)}
              className="event-card-item cursor-pointer"
            >
              <div className="group relative overflow-hidden aspect-[4/5] shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#C5A45D]">
                {/* Background Photo */}
                <img
                  src={event.image}
                  alt={event.title}
                  className={`w-full h-full object-cover ${
                    'imagePosition' in event && event.imagePosition
                      ? event.imagePosition
                      : 'object-center'
                  } transition-transform duration-700 ease-out group-hover:scale-110`}
                  loading="lazy"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Event Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white space-y-2">
                  <h3 className="text-lg font-bold tracking-wide group-hover:text-[#C5A45D] transition-colors">
                    {event.title}
                  </h3>

                  {/* Enquiry CTA inside card */}
                  <div className="pt-1 flex items-center justify-between text-xs text-[#C5A45D] font-semibold">
                    <span className="group-hover:underline">Reserve Date</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            </CursorPerspectiveCard>
          ))}
        </div>
      </div>
    </section>
  );
};
