import React, { useState, useEffect, useRef } from 'react';
import { FaPlay, FaPause, FaTimes } from 'react-icons/fa';

const AutoScroll = () => {
  const [isActive, setIsActive] = useState(false); // Starts after 5s delay
  const [isPaused, setIsPaused] = useState(false); // UI state for paused
  const [isDismissed, setIsDismissed] = useState(false); // User closed autoscroll

  const isPausedRef = useRef(false);
  const isManuallyPausedRef = useRef(false);
  const isHoldingRef = useRef(false);
  const isStoppedRef = useRef(false);
  const currentYRef = useRef(0);
  const lastTimeRef = useRef(null);
  const animFrameRef = useRef(null);
  const resumeTimeoutRef = useRef(null);

  // Slow auto-scroll speed: 0.01 pixels per millisecond (~10 pixels per second)
  const SCROLL_SPEED = 0.01;

  useEffect(() => {
    if (isDismissed) return;

    // Start auto-scroll 5 seconds after page load
    const startTimer = setTimeout(() => {
      setIsActive(true);
      currentYRef.current = window.scrollY;
      lastTimeRef.current = null;
    }, 5000);

    return () => clearTimeout(startTimer);
  }, [isDismissed]);

  useEffect(() => {
    if (!isActive || isDismissed) return;

    const pauseTemporarily = (delayMs) => {
      if (isManuallyPausedRef.current) return; // Never schedule auto-resume if user manually paused via the button!
      isPausedRef.current = true;
      setIsPaused(true);
      currentYRef.current = window.scrollY;

      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }

      resumeTimeoutRef.current = setTimeout(() => {
        if (
          !isStoppedRef.current &&
          !isDismissed &&
          !isHoldingRef.current &&
          !isManuallyPausedRef.current
        ) {
          isPausedRef.current = false;
          setIsPaused(false);
          currentYRef.current = window.scrollY;
          lastTimeRef.current = null;
        }
      }, delayMs);
    };

    const step = (timestamp) => {
      if (isStoppedRef.current) return;

      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      // Check if we reached the bottom of the page
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (isAtBottom) {
        isStoppedRef.current = true;
        setIsActive(false);
        return;
      }

      // Check if external scrolling occurred (user wheel, touch drag, or nav link smooth scroll)
      if (Math.abs(window.scrollY - currentYRef.current) > 2) {
        currentYRef.current = window.scrollY;
        // Pause briefly to allow external smooth scroll / click jump to settle
        if (!isManuallyPausedRef.current) {
          pauseTemporarily(800);
        }
      } else if (
        !isPausedRef.current &&
        !isHoldingRef.current &&
        !isManuallyPausedRef.current
      ) {
        // Smoothly increment scroll position
        currentYRef.current += delta * SCROLL_SPEED;
        window.scrollTo({
          top: currentYRef.current,
          behavior: 'instant',
        });
      }

      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);

    // Event handlers for pressing/holding anywhere on screen (with capturing phase)
    const handlePress = () => {
      isHoldingRef.current = true;
      isPausedRef.current = true;
      setIsPaused(true);
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };

    const handleRelease = () => {
      if (isStoppedRef.current || isDismissed) return;
      isHoldingRef.current = false;
      currentYRef.current = window.scrollY; // Re-sync to current position
      // Only schedule auto-resume if the user has not manually toggled pause ON
      if (!isManuallyPausedRef.current) {
        pauseTemporarily(1000);
      }
    };

    // Handle manual mouse wheel scrolling
    const handleWheel = () => {
      if (!isManuallyPausedRef.current) {
        pauseTemporarily(800);
      }
    };

    // Use capturing phase ({ capture: true }) so hold/click on ANY element works reliably
    window.addEventListener('mousedown', handlePress, {
      capture: true,
      passive: true,
    });
    window.addEventListener('mouseup', handleRelease, {
      capture: true,
      passive: true,
    });
    window.addEventListener('touchstart', handlePress, {
      capture: true,
      passive: true,
    });
    window.addEventListener('touchend', handleRelease, {
      capture: true,
      passive: true,
    });
    window.addEventListener('touchcancel', handleRelease, {
      capture: true,
      passive: true,
    });
    window.addEventListener('wheel', handleWheel, {
      capture: true,
      passive: true,
    });

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      window.removeEventListener('mousedown', handlePress, { capture: true });
      window.removeEventListener('mouseup', handleRelease, { capture: true });
      window.removeEventListener('touchstart', handlePress, { capture: true });
      window.removeEventListener('touchend', handleRelease, { capture: true });
      window.removeEventListener('touchcancel', handleRelease, {
        capture: true,
      });
      window.removeEventListener('wheel', handleWheel, { capture: true });
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, [isActive, isDismissed]);

  const togglePause = (e) => {
    e.stopPropagation();
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
    }
    isManuallyPausedRef.current = !isManuallyPausedRef.current;
    isPausedRef.current = isManuallyPausedRef.current;
    setIsPaused(isPausedRef.current);
    if (!isPausedRef.current) {
      currentYRef.current = window.scrollY;
      lastTimeRef.current = null;
    }
  };

  const handleDismiss = (e) => {
    e.stopPropagation();
    isStoppedRef.current = true;
    setIsDismissed(true);
    setIsActive(false);
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
    }
  };

  if (!isActive || isDismissed) return null;

  return (
    <div
      className='fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 bg-navy-900/90 backdrop-blur-md border border-accent-teal/40 hover:border-accent-teal rounded-full px-3.5 py-1.5 shadow-2xl flex items-center gap-2 text-xs text-slate-300 transition-all duration-300 select-none'
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      <button
        onClick={togglePause}
        aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
        className='flex items-center gap-1.5 hover:text-accent-teal transition-colors focus:outline-none'
      >
        {isPaused ? (
          <>
            <FaPlay className='text-[10px] text-accent-teal animate-pulse' />
            <span className='font-display font-medium'>Auto-scroll Paused</span>
          </>
        ) : (
          <>
            <FaPause className='text-[10px] text-accent-teal' />
            <span className='font-display font-medium'>Auto-scrolling</span>
          </>
        )}
      </button>

      <button
        onClick={handleDismiss}
        aria-label='Stop auto-scroll'
        className='ml-1 text-slate-500 hover:text-red-400 transition-colors focus:outline-none'
        title='Turn off auto-scroll'
      >
        <FaTimes className='text-xs' />
      </button>
    </div>
  );
};

export default AutoScroll;
