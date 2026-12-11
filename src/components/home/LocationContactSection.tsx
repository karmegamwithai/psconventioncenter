import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  Bus,
  TrainFront,
  Shield,
  Plane,
  ExternalLink,
} from 'lucide-react';
import { VENUE_INFO } from '../../data/venueData';

const LANDMARK_ITEMS = [
  {
    name: 'Melachery Bus Stand',
    distance: '1.2 km',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Melachery+Bus+Stand,+Palur,+Chengalpattu,+Tamil+Nadu',
    icon: Bus,
  },
  {
    name: 'Palur Railway Station',
    distance: '2.5 km',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Palur+Railway+Station,+Chengalpattu,+Tamil+Nadu',
    icon: TrainFront,
  },
  {
    name: 'Walajabad Junction',
    distance: '10 km',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Walajabad+Junction,+Kanchipuram,+Tamil+Nadu',
    icon: MapPin,
  },
  {
    name: 'Chengalpattu Junction',
    distance: '10 mins',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Chengalpattu+Junction,+Chengalpattu,+Tamil+Nadu',
    icon: TrainFront,
  },
  {
    name: 'Palur Police Station',
    distance: '1.5 km',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Palur+Police+Station,+Chengalpattu,+Tamil+Nadu',
    icon: Shield,
  },
  {
    name: 'Chennai International Airport (MAA)',
    distance: '48 km',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Chennai+International+Airport+(MAA),+Chennai,+Tamil+Nadu',
    icon: Plane,
  },
] as const;

export const LocationContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    availability: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mapInView, setMapInView] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMapInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          phoneNumber: formState.phone,
          availability: formState.availability,
          message: formState.message || `Enquiry for event availability on ${formState.availability}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormState({ name: '', phone: '', availability: '', message: '' });
      }
    } catch (err) {
      console.error('Error submitting enquiry:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-white dark:bg-[#07150e] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-2">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A45D]">
            ACCESSIBILITY & REACH
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#234D3C] dark:text-[#f3eedd] tracking-tight">
            Conveniently Located. <br />
            <span className="italic font-semibold text-[#C5A45D]">Beautifully Connected.</span>
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Location Details & Landmarks */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="bg-[#FAF8F2] dark:bg-[#0c2317] p-4 sm:p-8 border border-[#e2d8c3]/80 dark:border-[#C5A45D]/30 space-y-5 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#234D3C] dark:bg-[#C5A45D] text-[#C5A45D] dark:text-[#07150e] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#234D3C] dark:text-[#f3eedd]">
                    PS Convention Center
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-1">
                    Palur Village, Chengalpattu District, Tamil Nadu &ndash; 603101
                  </p>
                  <p className="text-[11px] sm:text-xs font-semibold text-[#C5A45D] mt-1">
                    10 Minutes from Chengalpattu &bull; 10 km from Walajabad
                  </p>
                </div>
              </div>

              {/* Landmarks Grid */}
              <div className="pt-2">
                <h4 className="text-[11px] sm:text-xs uppercase font-bold tracking-wider text-[#234D3C] dark:text-[#C5A45D] mb-2.5 sm:mb-3">
                  Nearby Landmarks &amp; Transit Points
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {LANDMARK_ITEMS.map((landmark, idx) => {
                    const LandmarkIcon = landmark.icon;
                    return (
                      <a
                        key={idx}
                        href={landmark.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open ${landmark.name} in Google Maps`}
                        className="group bg-white dark:bg-[#07150e] p-2.5 sm:p-3 border border-gray-200/80 dark:border-white/10 hover:border-[#C5A45D] hover:bg-[#FAF8F2] dark:hover:bg-[#102b1d] hover:shadow-sm transition-all duration-200 flex items-center justify-between gap-2 text-xs cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <LandmarkIcon className="w-3.5 h-3.5 text-[#C5A45D] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                          <span className="font-medium text-[#202823] dark:text-gray-200 group-hover:text-[#234D3C] dark:group-hover:text-[#C5A45D] text-[11px] sm:text-xs truncate transition-colors">
                            {landmark.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 group-hover:text-[#234D3C] dark:group-hover:text-gray-200 transition-colors">
                            {landmark.distance}
                          </span>
                          <ExternalLink className="w-3 h-3 text-[#C5A45D]/60 group-hover:text-[#C5A45D] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Visual Interactive Map */}
            <div
              ref={mapContainerRef}
              className="relative overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-[#0c2317] shadow-sm aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center text-center group"
            >
              {mapInView ? (
                <iframe
                  title="Padmasena Convention Centre Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1945.45!2d79.893775!3d12.7714186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52e500523a8877%3A0xff0b47896501a43a!2sPADMASENA%20ENTERPRISES%20%2F%20PADMASENA%20CONVENTION%20CENTRE!5e0!3m2!1sen!2sin!4v1732840000000!5m2!1sen!2sin"
                  className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setMapInView(true)}
                  className="text-xs uppercase tracking-widest text-[#234D3C] dark:text-[#C5A45D] font-semibold cursor-pointer"
                >
                  Load Interactive Map
                </button>
              )}
              <a
                href="https://maps.app.goo.gl/n9aeNVbSx3m4nkpd9"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 bg-[#234D3C]/95 dark:bg-[#0c2317]/95 hover:bg-[#163b2c] text-white text-[11px] px-3.5 py-1.5 shadow border border-[#C5A45D]/40 flex items-center gap-1.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                <span>
                  <span className="font-semibold text-[#C5A45D]">Padmasena Convention Centre</span> &bull; Get Directions
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact Contact Form */}
          <div className="lg:col-span-5 bg-[#FAF8F2] dark:bg-[#0c2317] p-5 sm:p-8 lg:p-10 border border-[#e2d8c3]/80 dark:border-[#C5A45D]/30 shadow-lg">
            <h3 className="text-xl font-bold text-[#234D3C] dark:text-[#f3eedd] mb-1">
              General Enquiry
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300 mb-6 font-normal">
              Direct communication for wedding planners, families, and corporate coordinators.
            </p>

            {submitted ? (
              <div className="bg-[#E8F2E8] dark:bg-[#07150e] border border-[#234D3C]/20 dark:border-[#C5A45D]/40 p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#C5A45D] dark:text-[#07150e]" />
                </div>
                <h4 className="text-base font-bold text-[#234D3C] dark:text-[#f3eedd]">Message Received</h4>
                <p className="text-xs text-gray-700 dark:text-gray-300">
                  Our venue coordinator will connect with you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs uppercase font-semibold tracking-wider text-[#234D3C] dark:text-[#C5A45D] underline hover:text-[#C5A45D] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#234D3C] dark:text-gray-200 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#07150e] border border-gray-300 dark:border-white/20 dark:text-white focus:border-[#234D3C] dark:focus:border-[#C5A45D] focus:ring-1 focus:ring-[#234D3C] dark:focus:ring-[#C5A45D] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase font-bold tracking-wider text-[#234D3C] dark:text-gray-200 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98401 23456"
                      className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#07150e] border border-gray-300 dark:border-white/20 dark:text-white focus:border-[#234D3C] dark:focus:border-[#C5A45D] focus:ring-1 focus:ring-[#234D3C] dark:focus:ring-[#C5A45D] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase font-bold tracking-wider text-[#234D3C] dark:text-gray-200 mb-1">
                      Availability *
                    </label>
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={formState.availability}
                      onChange={(e) => setFormState({ ...formState, availability: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#07150e] border border-gray-300 dark:border-white/20 dark:text-white focus:border-[#234D3C] dark:focus:border-[#C5A45D] focus:ring-1 focus:ring-[#234D3C] dark:focus:ring-[#C5A45D] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#234D3C] dark:text-gray-200 mb-1">
                    Message <span className="text-gray-400 font-normal lowercase">(optional)</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Enter celebration details or venue tour request..."
                    className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#07150e] border border-gray-300 dark:border-white/20 dark:text-white focus:border-[#234D3C] dark:focus:border-[#C5A45D] focus:ring-1 focus:ring-[#234D3C] dark:focus:ring-[#C5A45D] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#07150e] text-xs uppercase font-semibold tracking-[0.2em] hover:bg-[#163b2c] dark:hover:bg-[#d8bc7a] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {loading ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-[#C5A45D] dark:text-[#07150e]" />
                      <span>SUBMIT ENQUIRY</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Quick Contact Info */}
            <div className="mt-8 pt-6 border-t border-gray-200/80 dark:border-white/10 space-y-2 text-xs text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A45D]" />
                <span>Direct Line: {VENUE_INFO.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C5A45D]" />
                <span>Visit Hours: 8:00 AM &ndash; 9:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
