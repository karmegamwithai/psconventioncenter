import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onCheckAvailability?: () => void;
  onExploreVenue: () => void;
  onExplore3DTour?: () => void;
}

const HERO_VIDEO_SRC = '/assets/aistudio/website_video__c6c01697.mp4';
const HERO_POSTER_SRC = '/assets/aistudio/front_view_realistic_05b715ce.jpeg';
const SOURCE_FALLBACK_DURATION = 10.8;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCheckAvailability,
  onExploreVenue,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoTransformRef = useRef<HTMLDivElement>(null);
  const actionsBarRef = useRef<HTMLDivElement>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [seekFallbackMode, setSeekFallbackMode] = useState<boolean>(false);
  const [buttonsInteractive, setButtonsInteractive] = useState<boolean>(false);

  // Refs for smooth, jitter-free 60fps scroll interpolation
  const targetProgressRef = useRef<number>(0);
  const smoothedProgressRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const lastSeekStartedAtRef = useRef<number>(0);
  const seekErrorCountRef = useRef<number>(0);
  const buttonsInteractiveRef = useRef<boolean>(false);
  const mediaUnlockedRef = useRef<boolean>(false);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Initialize video cleanly at opening frame without autoplay restart flicker
  const handleVideoLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      try {
        video.pause();
        video.currentTime = 0.02;
      } catch {
        // Safe fallback if browser blocks initial seek
      }
      return;
    }

    if (seekFallbackMode) {
      video.loop = true;
      video.play().catch(() => {
        // Poster remains visible as graceful fallback
      });
      return;
    }

    try {
      video.pause();
      const duration =
        video.duration && Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : SOURCE_FALLBACK_DURATION;
      const initialTime = Math.min(
        Math.max(smoothedProgressRef.current * (duration - 0.06), 0.02),
        Math.max(0.05, duration - 0.04)
      );
      video.currentTime = initialTime;
    } catch {
      setSeekFallbackMode(true);
    }
  };

  // Graceful fallback if video errors or cannot seek
  const handleVideoError = () => {
    setSeekFallbackMode(true);
  };

  useEffect(() => {
    const video = videoRef.current;

    // In reduced-motion mode, keep buttons accessible and avoid scroll-scrub motion
    if (prefersReducedMotion) {
      if (video) {
        video.pause();
      }
      if (videoTransformRef.current) {
        videoTransformRef.current.style.transform = 'scale3d(1, 1, 1)';
      }
      if (actionsBarRef.current) {
        actionsBarRef.current.style.opacity = '1';
        actionsBarRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
      buttonsInteractiveRef.current = true;
      setButtonsInteractive(true);
      return;
    }

    // If seeking is unsupported on a device, play gently as a muted ambient fallback
    if (seekFallbackMode && video) {
      video.loop = true;
      video.play().catch(() => {
        // Static poster fallback remains visible
      });
    }

    let rafId = 0;
    let isRunning = false;

    const getScrollProgress = (): number => {
      const section = sectionRef.current;
      if (!section) return 0;
      const rect = section.getBoundingClientRect();
      const scrollTravel = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollTravel);
      return scrolled / scrollTravel;
    };

    const applyVisualState = (progress: number, now: number): boolean => {
      // 1. Synchronize background video timeline cleanly in both forward and reverse directions
      let videoNeedsMoreFrames = false;
      const vid = videoRef.current;

      if (vid && !seekFallbackMode && vid.readyState >= 1) {
        const duration =
          vid.duration && Number.isFinite(vid.duration) && vid.duration > 0
            ? vid.duration
            : SOURCE_FALLBACK_DURATION;

        // Avoid seeking to exact 0.00 or exact end to prevent decoder restarts/black frames
        const minTime = 0.02;
        const maxTime = Math.max(minTime + 0.05, duration - 0.04);
        const desiredTime = minTime + progress * (maxTime - minTime);

        if (!vid.paused) {
          vid.pause();
        }

        // Release seeking lock if a browser ever drops a seeked event
        if (isSeekingRef.current && now - lastSeekStartedAtRef.current > 150) {
          isSeekingRef.current = false;
        }

        const timeDelta = Math.abs(desiredTime - vid.currentTime);
        if (timeDelta > 0.014) {
          videoNeedsMoreFrames = true;
          if (!isSeekingRef.current && !vid.seeking) {
            try {
              isSeekingRef.current = true;
              lastSeekStartedAtRef.current = now;
              vid.currentTime = desiredTime;
              seekErrorCountRef.current = 0;
            } catch {
              isSeekingRef.current = false;
              seekErrorCountRef.current += 1;
              if (seekErrorCountRef.current >= 3) {
                setSeekFallbackMode(true);
              }
            }
          }
        }
      }

      // 2. Subtle scale depth tied smoothly to scroll progress (1.0 -> 1.025)
      if (videoTransformRef.current) {
        const scale = 1 + progress * 0.025;
        videoTransformRef.current.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
      }

      // 3. Gradual reveal of Explore & Book Event buttons near the end of the scroll progress
      const buttonRevealStart = 0.72;
      const buttonRevealEnd = 0.94;
      const rawButtonProgress =
        (progress - buttonRevealStart) / (buttonRevealEnd - buttonRevealStart);
      const clampedButtonProgress = Math.min(Math.max(rawButtonProgress, 0), 1);
      const easedButtonProgress = 1 - Math.pow(1 - clampedButtonProgress, 3);

      if (actionsBarRef.current) {
        const translateY = (1 - easedButtonProgress) * 24;
        actionsBarRef.current.style.opacity = easedButtonProgress.toFixed(3);
        actionsBarRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      }

      const shouldEnableButtons = easedButtonProgress > 0.25;
      if (shouldEnableButtons !== buttonsInteractiveRef.current) {
        buttonsInteractiveRef.current = shouldEnableButtons;
        setButtonsInteractive(shouldEnableButtons);
      }

      return videoNeedsMoreFrames;
    };

    const tick = (now: number) => {
      const prevTime = lastFrameTimeRef.current || now;
      const dtSeconds = Math.min(Math.max((now - prevTime) / 1000, 0.001), 0.06);
      lastFrameTimeRef.current = now;

      const target = targetProgressRef.current;
      const current = smoothedProgressRef.current;

      // Frame-rate-independent exponential smoothing for mouse-wheel & touch inertia
      const smoothingFactor = 1 - Math.exp(-dtSeconds * 8.0);
      let next = current + (target - current) * smoothingFactor;

      const progressDiff = Math.abs(target - next);
      if (progressDiff < 0.0003) {
        next = target;
      }
      smoothedProgressRef.current = next;

      const videoNeedsMoreFrames = applyVisualState(next, now);

      if (Math.abs(target - next) >= 0.0003 || videoNeedsMoreFrames) {
        rafId = requestAnimationFrame(tick);
      } else {
        isRunning = false;
        lastFrameTimeRef.current = 0;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        lastFrameTimeRef.current = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleScrollSync = () => {
      targetProgressRef.current = getScrollProgress();
      startLoop();
    };

    // Prime mobile/Safari video decoder once on first user touch/wheel without altering playback
    const unlockMediaForSeeking = () => {
      if (mediaUnlockedRef.current || seekFallbackMode) return;
      const vid = videoRef.current;
      if (!vid) return;
      mediaUnlockedRef.current = true;
      if (vid.readyState < 2) {
        const playAttempt = vid.play();
        if (playAttempt && typeof playAttempt.then === 'function') {
          playAttempt
            .then(() => {
              vid.pause();
              handleScrollSync();
            })
            .catch(() => {
              // Ignore if autoplay is blocked; seeking still works once loaded
            });
        }
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      // Continue stepping smoothly if user scrolled further while decoding the frame
      startLoop();
    };

    // Initialize current scroll position immediately
    const initialProgress = getScrollProgress();
    targetProgressRef.current = initialProgress;
    smoothedProgressRef.current = initialProgress;
    applyVisualState(initialProgress, performance.now());

    window.addEventListener('scroll', handleScrollSync, { passive: true });
    window.addEventListener('wheel', handleScrollSync, { passive: true });
    window.addEventListener('touchmove', handleScrollSync, { passive: true });
    window.addEventListener('resize', handleScrollSync, { passive: true });
    window.addEventListener('touchstart', unlockMediaForSeeking, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockMediaForSeeking, { passive: true, once: true });

    if (video) {
      video.addEventListener('seeked', handleSeeked);
      video.addEventListener('loadeddata', handleScrollSync);
    }

    return () => {
      window.removeEventListener('scroll', handleScrollSync);
      window.removeEventListener('wheel', handleScrollSync);
      window.removeEventListener('touchmove', handleScrollSync);
      window.removeEventListener('resize', handleScrollSync);
      window.removeEventListener('touchstart', unlockMediaForSeeking);
      window.removeEventListener('pointerdown', unlockMediaForSeeking);
      if (video) {
        video.removeEventListener('seeked', handleSeeked);
        video.removeEventListener('loadeddata', handleScrollSync);
      }
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, seekFallbackMode]);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className={`relative w-full ${
        prefersReducedMotion ? 'h-[100svh]' : 'h-[240vh] md:h-[280vh]'
      } bg-[#07150e] text-white select-none`}
    >
      {/* Native sticky viewport — zero scroll locking, smooth bidirectional scrolling, natural handoff to next section */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#07150e]">
        {/* Background Video Layer */}
        <div
          ref={videoTransformRef}
          className="absolute inset-0 z-0 will-change-transform"
          style={{ transform: 'scale3d(1, 1, 1)' }}
        >
          <video
            ref={videoRef}
            src={`${HERO_VIDEO_SRC}#t=0.02`}
            poster={HERO_POSTER_SRC}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            onLoadedMetadata={handleVideoLoadedMetadata}
            onError={handleVideoError}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Subtle dark vignette for button legibility while keeping venue visuals clean */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
          />
        </div>

        {/* End-of-Timeline Action Buttons: Only Explore & Book Event */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col justify-end items-center pb-12 sm:pb-16 md:pb-20 pointer-events-none">
          <div
            ref={actionsBarRef}
            aria-hidden={!buttonsInteractive}
            style={{
              opacity: prefersReducedMotion ? 1 : 0,
              transform: prefersReducedMotion
                ? 'translate3d(0, 0, 0)'
                : 'translate3d(0, 24px, 0)',
            }}
            className={`will-change-transform flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none ${
              buttonsInteractive ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <button
              type="button"
              tabIndex={buttonsInteractive ? 0 : -1}
              onClick={onExploreVenue}
              className="w-full sm:w-auto min-w-[215px] px-9 py-4 bg-[#C5A45D] text-[#07150e] font-bold text-xs sm:text-sm tracking-[0.22em] uppercase hover:bg-[#d8bc7a] transition-colors duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.55)] flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>EXPLORE</span>
              <ChevronRight className="w-4 h-4 text-[#07150e] shrink-0" />
            </button>

            <button
              type="button"
              tabIndex={buttonsInteractive ? 0 : -1}
              onClick={onCheckAvailability}
              className="w-full sm:w-auto min-w-[215px] px-9 py-4 bg-[#07150e]/75 backdrop-blur-md border border-[#C5A45D] text-white font-bold text-xs sm:text-sm tracking-[0.22em] uppercase hover:bg-[#C5A45D] hover:text-[#07150e] transition-colors duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.55)] flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>BOOK EVENT</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
