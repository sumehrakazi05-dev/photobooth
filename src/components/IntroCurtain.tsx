import React, { useEffect, useRef, useState } from 'react';

interface IntroCurtainProps {
  onComplete: () => void;
}

const SparkleMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M14 1.5C14 9 18 14 26.5 14C18 14 14 19 14 26.5C14 19 10 14 1.5 14C10 14 14 9 14 1.5Z" />
  </svg>
);

const MiniBow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 42" fill="none" aria-hidden="true" className={className}>
    <path
      d="M31 19C23 7 6 6 5 17C4 26 19 29 31 22Z"
      fill="#F5DCE2"
      stroke="#C84B63"
      strokeWidth="1.6"
    />
    <path
      d="M33 19C41 7 58 6 59 17C60 26 45 29 33 22Z"
      fill="#EAB5C1"
      stroke="#C84B63"
      strokeWidth="1.6"
    />
    <path d="M29 22L18 39L26 35L31 25Z" fill="#EAB5C1" />
    <path d="M35 22L46 39L38 35L33 25Z" fill="#D66882" />
    <circle cx="32" cy="20" r="4.8" fill="#FFF1F3" stroke="#C84B63" strokeWidth="1.6" />
  </svg>
);

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'enter' | 'part' | 'done'>('enter');
  const onCompleteRef = useRef(onComplete);
  const partTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      doneTimerRef.current = window.setTimeout(() => {
        setPhase('done');
        onCompleteRef.current();
      }, 280);
      return () => {
        if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
      };
    }

    partTimerRef.current = window.setTimeout(() => {
      setPhase('part');
    }, 2250);

    doneTimerRef.current = window.setTimeout(() => {
      setPhase('done');
      onCompleteRef.current();
    }, 3150);

    return () => {
      if (partTimerRef.current) window.clearTimeout(partTimerRef.current);
      if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
    };
  }, []);

  const handleSkip = () => {
    if (phase !== 'enter') return;
    if (partTimerRef.current) window.clearTimeout(partTimerRef.current);
    if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
    setPhase('part');
    doneTimerRef.current = window.setTimeout(() => {
      setPhase('done');
      onCompleteRef.current();
    }, 860);
  };

  if (phase === 'done') return null;

  const isParting = phase === 'part';

  return (
    <div
      role="dialog"
      aria-label="KISS & CAPTURE intro"
      onClick={handleSkip}
      className={`fixed inset-0 z-50 overflow-hidden select-none cursor-pointer ${
        isParting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Left Photo Booth Curtain Panel */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 intro-curtain-left bg-[#FFF8EF] paper-grain-surface border-r border-[#E8C5CC] ${
          isParting ? 'intro-curtain-left-open' : ''
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 24%, rgba(245, 220, 226, 0.78) 0%, transparent 62%), radial-gradient(circle at 80% 82%, rgba(245, 229, 185, 0.56) 0%, transparent 58%)',
          }}
        />
        {/* Subtle vertical curtain pleat highlights */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(232,197,204,0.22) 0px, rgba(255,248,239,0) 48px, rgba(232,197,204,0.16) 96px)',
          }}
        />
        {/* Delicate inner boutique border */}
        <div className="absolute inset-y-5 left-5 right-0 rounded-l-[28px] border-y border-l border-[#C84B63]/16 sm:inset-y-8 sm:left-8" />
        {/* Tiny center seam satin ribbon tassel hint */}
        <div className="hidden sm:block absolute top-1/2 -right-px -translate-y-1/2 w-[3px] h-40 rounded-full bg-gradient-to-b from-transparent via-[#EAB5C1]/80 to-transparent" />
      </div>

      {/* Right Photo Booth Curtain Panel */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-1/2 intro-curtain-right bg-[#FFF8EF] paper-grain-surface border-l border-[#E8C5CC] ${
          isParting ? 'intro-curtain-right-open' : ''
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 22%, rgba(245, 229, 185, 0.54) 0%, transparent 60%), radial-gradient(circle at 24% 80%, rgba(245, 220, 226, 0.78) 0%, transparent 62%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(232,197,204,0.16) 0px, rgba(255,248,239,0) 48px, rgba(232,197,204,0.22) 96px)',
          }}
        />
        <div className="absolute inset-y-5 right-5 left-0 rounded-r-[28px] border-y border-r border-[#C84B63]/16 sm:inset-y-8 sm:right-8" />
        <div className="hidden sm:block absolute top-1/2 -left-px -translate-y-1/2 w-[3px] h-40 rounded-full bg-gradient-to-b from-transparent via-[#EAB5C1]/80 to-transparent" />
      </div>

      {/* Soft Flash Bloom at the Curtain Seam */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#FFFDF9] pointer-events-none ${
          isParting ? 'opacity-0 transition-opacity duration-300' : 'animate-intro-flash'
        }`}
      />

      {/* Center Keepsake Emblem Reveal */}
      <div
        className={`relative z-10 w-full h-full flex flex-col items-center justify-center px-6 ${
          isParting ? 'animate-intro-center-exit' : ''
        }`}
      >
        <div className="relative flex flex-col items-center">
          {/* Corner decorative bow & sparkles */}
          <MiniBow className="hidden sm:block absolute -top-9 -left-11 w-14 h-9 -rotate-12 animate-intro-float-soft opacity-95" />
          <SparkleMark className="absolute -top-6 -right-6 w-5 h-5 text-[#C84B63]/55 animate-studio-twinkle" />
          <SparkleMark
            className="absolute bottom-14 -left-7 w-4 h-4 text-[#C84B63]/42 animate-studio-twinkle"
          />
          <SparkleMark
            className="hidden sm:block absolute bottom-10 -right-9 w-5 h-5 text-[#EAB5C1] animate-studio-twinkle"
          />

          {/* Framed Hand-Drawn Emblem Card */}
          <div className="relative bg-[#FFFDF9] rounded-[26px] border-2 border-[#E8C5CC] p-3.5 sm:p-4 shadow-[0_28px_64px_-22px_rgba(83,54,61,0.34)] animate-intro-emblem overflow-visible">
            {/* Pink Gingham Washi Tape Top-Left & Bottom-Right */}
            <span
              aria-hidden="true"
              className="absolute -top-2.5 -left-3 -rotate-[18deg] h-4.5 w-16 border border-[#C84B63]/20 shadow-xs z-10"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #FFD1E6 0 6px, #EAB5C1 6px 12px)',
                opacity: 0.92,
              }}
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 -right-3 -rotate-[16deg] h-4.5 w-16 border border-[#C84B63]/20 shadow-xs z-10"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #FFD1E6 0 6px, #EAB5C1 6px 12px)',
                opacity: 0.92,
              }}
            />

            {/* Hand-Drawn Logo with subtle diagonal shutter shimmer */}
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-[18px] overflow-hidden bg-[#FFFDF9]">
              <img
                src="/assets/aistudio/Hand-Drawn_Kiss___Capture_Logo_bbce9763.png"
                alt="Kiss & Capture — created by Summi Kaz"
                className="w-full h-full object-cover mix-blend-multiply scale-[1.03]"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-intro-shimmer"
                style={{
                  background:
                    'linear-gradient(115deg, transparent 30%, rgba(255,253,249,0.72) 50%, transparent 70%)',
                }}
              />
            </div>
          </div>

          {/* Handwritten Tagline */}
          <p className="mt-5 font-script text-2xl sm:text-3xl font-semibold text-[#C84B63] tracking-wide animate-intro-caption">
            Love at first flash. 💋
          </p>

          {/* Slender Cherry Satin Developing Bar */}
          <div className="mt-4 w-44 sm:w-52 h-[3px] rounded-full bg-[#F5DCE2] overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#EAB5C1] via-[#C84B63] to-[#D66882] animate-intro-progress" />
          </div>

          <p className="mt-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#916C75] animate-intro-caption">
            Opening the booth
          </p>
        </div>

        {/* Subtle Skip Hint */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          className="absolute bottom-6 sm:bottom-8 right-6 sm:right-8 px-3 py-1.5 rounded-full text-xs font-medium text-[#916C75] hover:text-[#53363D] hover:bg-[#F5DCE2]/65 transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>
    </div>
  );
};
