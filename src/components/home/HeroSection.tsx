import React, { useEffect, useRef, useState } from "react";
import { Calendar, ChevronRight } from "lucide-react";

interface HeroSectionProps {
  onCheckAvailability?: () => void;
  onExploreVenue: () => void;
  onExplore3DTour?: () => void;
}

const HERO_VIDEO_SRC = "/assets/aistudio/website_video__c6c01697.mp4";

const HERO_POSTER_SRC = "/assets/aistudio/front_view_realistic_05b715ce.jpeg";

// Hero scroll configuration
const HERO_HEIGHT = "280vh";
const BUTTON_REVEAL_START = 0.86;
const BUTTON_REVEAL_END = 0.96;

const SCROLL_SMOOTHNESS = 5;
const SEEK_THRESHOLD = 0.015;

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

  const animationRef = useRef<number | null>(null);

  const targetProgress = useRef(0);
  const currentProgress = useRef(0);

  const lastSeekTime = useRef(0);
  const lastFrame = useRef(0);

  // Detect reduced-motion preferences
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setReducedMotion(media.matches);

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  // Video metadata loaded
  const handleVideoReady = () => {
    const video = videoRef.current;

    if (!video) return;

    video.pause();

    video.currentTime = 0;

    setVideoReady(true);
  };

  // Video loading failure
  const handleVideoError = () => {
    setVideoFallback(true);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;

    if (!section) return;

    let running = false;
    let destroyed = false;

    const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

    const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

    // Calculate scroll progress across the entire hero section
    const updateScrollProgress = () => {
      if (destroyed) return;

      const rect = section.getBoundingClientRect();

      const totalScrollDistance = Math.max(
        1,
        section.offsetHeight - window.innerHeight,
      );

      const rawProgress = -rect.top / totalScrollDistance;

      targetProgress.current = clamp(rawProgress);

      if (!running) {
        running = true;

        animationRef.current = requestAnimationFrame(animate);
      }
    };

    // Smooth scroll-driven animation
    const animate = (timestamp: number) => {
      if (destroyed) return;

      const delta = lastFrame.current
        ? Math.min((timestamp - lastFrame.current) / 1000, 0.05)
        : 0.016;

      lastFrame.current = timestamp;

      const target = targetProgress.current;
      const current = currentProgress.current;

      const smoothing = 1 - Math.exp(-SCROLL_SMOOTHNESS * delta);

      let next = current + (target - current) * smoothing;

      if (Math.abs(target - next) < 0.0002) {
        next = target;
      }

      currentProgress.current = next;

      const progress = next;

      // ----------------------------------
      // 1. Synchronize video with scrolling
      // ----------------------------------

      if (
        video &&
        videoReady &&
        !videoFallback &&
        !reducedMotion &&
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        video.readyState >= 2 &&
        !video.seeking
      ) {
        const duration = video.duration;

        const desiredTime = progress * Math.max(0, duration - 0.04);

        const difference = Math.abs(video.currentTime - desiredTime);

        if (
          difference > SEEK_THRESHOLD &&
          timestamp - lastSeekTime.current > 40
        ) {
          video.currentTime = Math.min(
            Math.max(desiredTime, 0),
            Math.max(0, duration - 0.04),
          );

          lastSeekTime.current = timestamp;
        }
      }

      // ----------------------------------
      // 2. Cinematic background zoom
      // ----------------------------------

      if (videoLayerRef.current) {
        const scale = 1 + progress * 0.035;

        videoLayerRef.current.style.transform = `scale3d(${scale}, ${scale}, 1)`;
      }

      // ----------------------------------
      // 3. Reveal buttons near video ending
      // ----------------------------------

      const buttonProgress = clamp(
        (progress - BUTTON_REVEAL_START) /
          (BUTTON_REVEAL_END - BUTTON_REVEAL_START),
      );

      const reveal = easeOut(buttonProgress);

      if (actionsRef.current) {
        actionsRef.current.style.opacity = String(reveal);

        actionsRef.current.style.transform = `translate3d(0, ${(1 - reveal) * 30}px, 0)`;

        actionsRef.current.style.pointerEvents =
          reveal > 0.25 ? "auto" : "none";

        actionsRef.current.style.visibility = reveal > 0 ? "visible" : "hidden";
      }

      // ----------------------------------
      // 4. Continue until scroll catches up
      // ----------------------------------

      if (Math.abs(target - next) > 0.0002) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        running = false;
        lastFrame.current = 0;
        animationRef.current = null;
      }
    };

    // Reduced motion accessibility
    if (reducedMotion) {
      video?.pause();

      if (videoLayerRef.current) {
        videoLayerRef.current.style.transform = "scale3d(1, 1, 1)";
      }

      if (actionsRef.current) {
        actionsRef.current.style.opacity = "1";
        actionsRef.current.style.visibility = "visible";
        actionsRef.current.style.transform = "translate3d(0, 0, 0)";
        actionsRef.current.style.pointerEvents = "auto";
      }

      return;
    }

    // Scroll listeners
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    window.addEventListener("resize", updateScrollProgress, { passive: true });

    updateScrollProgress();

    return () => {
      destroyed = true;

      window.removeEventListener("scroll", updateScrollProgress);

      window.removeEventListener("resize", updateScrollProgress);

      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [videoReady, videoFallback, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className={`relative w-full bg-[#07150e] text-white ${
        reducedMotion ? "h-[100svh]" : "h-[280vh]"
      }`}
    >
      {/* Sticky cinematic viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Background video layer */}
        <div
          ref={videoLayerRef}
          className="absolute inset-0 will-change-transform"
          style={{
            transform: "scale3d(1, 1, 1)",
            transformOrigin: "center center",
          }}
        >
          {videoFallback ? (
            <img
              src={HERO_POSTER_SRC}
              alt="Padmasena Convention Center"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : (
            <video
              ref={videoRef}
              src={HERO_VIDEO_SRC}
              poster={HERO_POSTER_SRC}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              onLoadedMetadata={handleVideoReady}
              onError={handleVideoError}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}

          {/* Cinematic overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                linear-gradient(
                  to top,
                  rgba(0,0,0,0.60),
                  transparent 55%
                ),
                linear-gradient(
                  to bottom,
                  rgba(0,0,0,0.25),
                  transparent 35%
                )
              `,
            }}
          />
        </div>

        {/* Bottom action buttons */}
        <div className="absolute inset-0 z-20 flex items-end justify-center px-4 pb-10 sm:pb-14 md:pb-20 pointer-events-none">
          <div
            ref={actionsRef}
            className="invisible flex w-full max-w-md flex-col items-center justify-center gap-4 sm:max-w-none sm:flex-row sm:gap-6"
            style={{
              opacity: 0,
              transform: "translate3d(0, 30px, 0)",
              pointerEvents: "none",
              visibility: "hidden",
              transition: "none",
            }}
          >
            {/* Explore venue */}
            <button
              type="button"
              onClick={onExploreVenue}
              className="flex min-h-[54px] w-full min-w-[215px] items-center justify-center gap-2.5 bg-[#C5A45D] px-9 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#07150e] shadow-xl transition-colors duration-300 hover:bg-[#d8bc7a] sm:w-auto sm:text-sm"
            >
              EXPLORE
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Book event */}
            <button
              type="button"
              onClick={onCheckAvailability}
              className="flex min-h-[54px] w-full min-w-[215px] items-center justify-center gap-2.5 border border-[#C5A45D] bg-[#07150e]/75 px-9 py-4 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-xl backdrop-blur-md transition-colors duration-300 hover:bg-[#C5A45D] hover:text-[#07150e] sm:w-auto sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              BOOK EVENT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
