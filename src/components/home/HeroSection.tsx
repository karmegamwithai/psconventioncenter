import React, { useEffect, useRef, useState } from "react";
import { Calendar, ChevronRight } from "lucide-react";

interface HeroSectionProps {
  onCheckAvailability?: () => void;
  onExploreVenue: () => void;
  onExplore3DTour?: () => void;
}

const HERO_VIDEO_SRC = "/assets/aistudio/website_video__c6c01697.mp4";

const HERO_POSTER_SRC = "/assets/aistudio/front_view_realistic_05b715ce.jpeg";

const HERO_HEIGHT = "280vh";
const BUTTON_REVEAL_START = 0.72;
const BUTTON_REVEAL_END = 0.94;
const SCROLL_SMOOTHNESS = 7;
const SCROLL_FORWARD_OFFSET = 0.025; // Extra 2.5% forward movement
const SEEK_THRESHOLD = 0.025;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCheckAvailability,
  onExploreVenue,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoLayerRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFallback, setVideoFallback] = useState(false);

  const animationRef = useRef<number>(0);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const lastSeekTime = useRef(0);
  const lastFrame = useRef(0);

  // Detect reduced motion preferences.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Update video readiness.
  const handleVideoReady = () => {
    setVideoReady(true);

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0.02;
    }
  };

  // Handle video loading errors.
  const handleVideoError = () => {
    setVideoFallback(true);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;

    if (!section) return;

    let running = false;

    const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

    const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

    // Calculate hero scroll progress.
    const updateScrollProgress = () => {
      const rect = section.getBoundingClientRect();

      const travel = Math.max(1, section.offsetHeight - window.innerHeight);

      const rawProgress = -rect.top / travel;

      // Add a little extra forward movement.
      targetProgress.current = Math.min(
        Math.max(rawProgress + SCROLL_FORWARD_OFFSET, 0),
        1,
      );

      if (!running) {
        running = true;
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    // Animate video, background and buttons.
    const animate = (timestamp: number) => {
      const delta = lastFrame.current
        ? Math.min((timestamp - lastFrame.current) / 1000, 0.05)
        : 0.016;

      lastFrame.current = timestamp;

      const target = targetProgress.current;
      const current = currentProgress.current;

      const smoothing = 1 - Math.exp(-SCROLL_SMOOTHNESS * delta);

      const next = current + (target - current) * smoothing;

      currentProgress.current =
        Math.abs(target - next) < 0.0003 ? target : next;

      const progress = currentProgress.current;

      // Video scroll synchronization.
      if (
        video &&
        videoReady &&
        !videoFallback &&
        !reducedMotion &&
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        !video.seeking
      ) {
        const duration = video.duration;

        const desiredTime = 0.02 + progress * (duration - 0.06);

        const timeDifference = Math.abs(video.currentTime - desiredTime);

        if (
          timeDifference > SEEK_THRESHOLD &&
          timestamp - lastSeekTime.current > 35
        ) {
          video.currentTime = Math.min(
            Math.max(desiredTime, 0.02),
            duration - 0.04,
          );

          lastSeekTime.current = timestamp;
        }
      }

      // Cinematic background zoom.
      if (videoLayerRef.current) {
        const scale = 1 + progress * 0.03;

        videoLayerRef.current.style.transform = `scale3d(${scale}, ${scale}, 1)`;
      }

      // Button reveal animation.
      const buttonProgress = clamp(
        (progress - BUTTON_REVEAL_START) /
          (BUTTON_REVEAL_END - BUTTON_REVEAL_START),
      );

      const reveal = easeOut(buttonProgress);

      if (actionsRef.current) {
        actionsRef.current.style.opacity = String(reveal);

        actionsRef.current.style.transform = `translate3d(0, ${(1 - reveal) * 28}px, 0)`;

        actionsRef.current.style.pointerEvents =
          reveal > 0.25 ? "auto" : "none";
      }

      // Continue only when animation is needed.
      if (Math.abs(target - currentProgress.current) > 0.0003) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        running = false;
        lastFrame.current = 0;
      }
    };

    // Reduced motion: show static background and actions.
    if (reducedMotion) {
      if (video) video.pause();

      if (videoLayerRef.current) {
        videoLayerRef.current.style.transform = "scale3d(1, 1, 1)";
      }

      if (actionsRef.current) {
        actionsRef.current.style.opacity = "1";
        actionsRef.current.style.transform = "translate3d(0, 0, 0)";
        actionsRef.current.style.pointerEvents = "auto";
      }

      return () => {
        cancelAnimationFrame(animationRef.current);
      };
    }

    // Listen to natural scrolling.
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    window.addEventListener("resize", updateScrollProgress, { passive: true });

    // Initialize current scroll position.
    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);

      window.removeEventListener("resize", updateScrollProgress);

      cancelAnimationFrame(animationRef.current);
    };
  }, [videoReady, videoFallback, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className={`relative w-full ${
        reducedMotion ? "h-[100svh]" : `h-[${HERO_HEIGHT}]`
      } bg-[#07150e] text-white`}
    >
      {/* Sticky cinematic viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Background video */}
        <div
          ref={videoLayerRef}
          className="absolute inset-0 will-change-transform"
          style={{
            transform: "scale3d(1, 1, 1)",
          }}
        >
          {videoFallback ? (
            <img
              src={HERO_POSTER_SRC}
              alt="Padmasena Convention Center"
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <video
              ref={videoRef}
              src={`${HERO_VIDEO_SRC}#t=0.02`}
              poster={HERO_POSTER_SRC}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              onLoadedMetadata={handleVideoReady}
              onError={handleVideoError}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}

          {/* Cinematic dark overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.55), transparent 55%), linear-gradient(to bottom, rgba(0,0,0,0.20), transparent 30%)",
            }}
          />
        </div>

        {/* Bottom action buttons */}
        <div className="absolute inset-0 z-10 flex items-end justify-center px-4 pb-12 sm:pb-16 md:pb-20 pointer-events-none">
          <div
            ref={actionsRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none"
            style={{
              opacity: reducedMotion ? 1 : 0,
              transform: reducedMotion
                ? "translate3d(0,0,0)"
                : "translate3d(0,28px,0)",
              pointerEvents: reducedMotion ? "auto" : "none",
            }}
          >
            {/* Explore button */}
            <button
              type="button"
              onClick={onExploreVenue}
              className="w-full sm:w-auto min-w-[215px] px-9 py-4 bg-[#C5A45D] text-[#07150e] font-bold text-xs sm:text-sm tracking-[0.22em] uppercase hover:bg-[#d8bc7a] transition-colors duration-300 shadow-xl flex items-center justify-center gap-2.5"
            >
              EXPLORE
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Book event button */}
            <button
              type="button"
              onClick={onCheckAvailability}
              className="w-full sm:w-auto min-w-[215px] px-9 py-4 bg-[#07150e]/75 backdrop-blur-md border border-[#C5A45D] text-white font-bold text-xs sm:text-sm tracking-[0.22em] uppercase hover:bg-[#C5A45D] hover:text-[#07150e] transition-colors duration-300 shadow-xl flex items-center justify-center gap-2.5"
            >
              <Calendar className="w-4 h-4" />
              BOOK EVENT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
