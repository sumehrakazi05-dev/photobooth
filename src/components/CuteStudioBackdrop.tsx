import React from 'react';

export const CuteStudioBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(145deg, #FFF8EF 0%, #FDF2EC 36%, #F9E6EA 68%, #FFF8EF 100%)',
      }}
    >
      {/* Subtle vintage cotton paper texture */}
      <div className="paper-grain-surface absolute inset-0 opacity-90" />

      {/* Delicate dotted scrapbook stationery lines */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(200, 75, 99, 0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Soft blush & buttercream watercolor ambient orbs */}
      <div
        className="animate-studio-blob-a absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #F5DCE2 0%, #F9E7EA 52%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-b absolute top-10 -right-28 h-[480px] w-[480px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #F5E5B9 0%, #FBF1D6 50%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-a absolute top-[44%] -left-28 h-[380px] w-[380px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #EAB5C1 0%, #F5DCE2 50%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-b absolute -bottom-28 right-8 h-[420px] w-[420px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #F5DCE2 0%, #FFF1F3 52%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-a absolute -bottom-32 left-1/4 h-[360px] w-[360px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #F5E5B9 0%, #FFF8EF 55%, transparent 76%)',
        }}
      />

      {/* === VINTAGE 35MM FILM STRIP DECORATION (Top Right Margin) === */}
      <svg
        viewBox="0 0 88 220"
        className="animate-studio-float-b hidden lg:block absolute top-24 right-4 xl:right-8 w-16 h-auto opacity-30 rotate-12"
        fill="none"
      >
        <rect x="4" y="4" width="80" height="212" rx="8" fill="#53363D" />
        {/* Sprocket holes left & right */}
        {Array.from({ length: 8 }).map((_, i) => (
          <React.Fragment key={i}>
            <rect x="10" y={16 + i * 25} width="8" height="12" rx="2" fill="#FFF8EF" />
            <rect x="70" y={16 + i * 25} width="8" height="12" rx="2" fill="#FFF8EF" />
          </React.Fragment>
        ))}
        {/* Film frames */}
        <rect x="24" y="16" width="40" height="54" rx="3" fill="#F5DCE2" />
        <rect x="24" y="83" width="40" height="54" rx="3" fill="#F5E5B9" />
        <rect x="24" y="150" width="40" height="54" rx="3" fill="#FFF1F3" />
        {/* Tiny heart inside middle frame */}
        <path
          d="M44 116C44 116 34 109.5 34 102.5C34 99.5 36.5 97 39.5 97C41.4 97 43 98.1 44 99.6C45 98.1 46.6 97 48.5 97C51.5 97 54 99.5 54 102.5C54 109.5 44 116 44 116Z"
          fill="#C84B63"
          fillOpacity="0.6"
        />
      </svg>

      {/* === VINTAGE FILM STRIP DECORATION (Bottom Left Margin) === */}
      <svg
        viewBox="0 0 88 180"
        className="animate-studio-float-a hidden lg:block absolute bottom-14 left-3 xl:left-7 w-14 h-auto opacity-28 -rotate-12"
        fill="none"
      >
        <rect x="4" y="4" width="80" height="172" rx="8" fill="#53363D" />
        {Array.from({ length: 6 }).map((_, i) => (
          <React.Fragment key={i}>
            <rect x="10" y={18 + i * 26} width="8" height="12" rx="2" fill="#FFF8EF" />
            <rect x="70" y={18 + i * 26} width="8" height="12" rx="2" fill="#FFF8EF" />
          </React.Fragment>
        ))}
        <rect x="24" y="20" width="40" height="62" rx="3" fill="#FFF1F3" />
        <rect x="24" y="96" width="40" height="62" rx="3" fill="#F5DCE2" />
      </svg>

      {/* === SUBTLE LIPSTICK KISS MARK (Upper Left Margin) === */}
      <svg
        viewBox="0 0 96 64"
        className="animate-studio-float-c absolute top-28 left-4 sm:left-10 w-16 sm:w-20 h-auto opacity-32 -rotate-12"
        fill="none"
      >
        {/* Upper lip */}
        <path
          d="M12 31C20 18 33 15 41 21C44 23.5 46.5 23.5 48 21C49.5 23.5 52 23.5 55 21C63 15 76 18 84 31C72 28 62 32 48 31C34 32 24 28 12 31Z"
          fill="#C84B63"
        />
        {/* Lower lip */}
        <path
          d="M15 35C27 33 38 35 48 34C58 35 69 33 81 35C73 49 60 55 48 53C36 55 23 49 15 35Z"
          fill="#C84B63"
        />
        {/* Lip sheen highlights */}
        <path
          d="M31 41C35 44 41 45 45 44"
          stroke="#FFF8EF"
          strokeOpacity="0.65"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M55 44C60 43 64 41 67 39"
          stroke="#FFF8EF"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* === SUBTLE LIPSTICK KISS MARK (Lower Right Margin) === */}
      <svg
        viewBox="0 0 96 64"
        className="animate-studio-float-a hidden sm:block absolute bottom-28 right-6 sm:right-14 w-14 sm:w-16 h-auto opacity-28 rotate-12"
        fill="none"
      >
        <path
          d="M12 31C20 18 33 15 41 21C44 23.5 46.5 23.5 48 21C49.5 23.5 52 23.5 55 21C63 15 76 18 84 31C72 28 62 32 48 31C34 32 24 28 12 31Z"
          fill="#C84B63"
        />
        <path
          d="M15 35C27 33 38 35 48 34C58 35 69 33 81 35C73 49 60 55 48 53C36 55 23 49 15 35Z"
          fill="#C84B63"
        />
        <path
          d="M31 41C35 44 41 45 45 44"
          stroke="#FFF8EF"
          strokeOpacity="0.6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* === SATIN COQUETTE RIBBON BOW (Top Right-Center) === */}
      <svg
        viewBox="0 0 88 64"
        className="animate-studio-float-a absolute top-20 right-16 sm:right-28 w-14 sm:w-16 h-auto opacity-70 rotate-6"
        fill="none"
      >
        <path
          d="M42 29C35 40 27 48 22 54M46 29C53 40 61 48 66 54"
          stroke="#C84B63"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M41 27C28 12 10 13 10 25C10 35 27 36 41 29Z"
          fill="#EAB5C1"
          stroke="#C84B63"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M47 27C60 12 78 13 78 25C78 35 61 36 47 29Z"
          fill="#EAB5C1"
          stroke="#C84B63"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <circle
          cx="44"
          cy="28"
          r="5.5"
          fill="#F5DCE2"
          stroke="#C84B63"
          strokeWidth="1.9"
        />
      </svg>

      {/* === SWEET CHERRIES ILLUSTRATION (Mid Left Margin) === */}
      <svg
        viewBox="0 0 74 74"
        className="animate-studio-float-b hidden md:block absolute top-[48%] left-4 w-14 h-auto opacity-68 -rotate-6"
        fill="none"
      >
        <path
          d="M25 46C27 30 34 20 42 14C45 24 47 34 49 47"
          stroke="#53363D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M42 14C50 12 58 16 56 22C49 24 44 20 42 14Z"
          fill="#F5E5B9"
          stroke="#53363D"
          strokeWidth="1.7"
        />
        <circle
          cx="23"
          cy="49"
          r="10.5"
          fill="#C84B63"
          stroke="#53363D"
          strokeWidth="1.8"
        />
        <circle
          cx="49"
          cy="51"
          r="10.5"
          fill="#C84B63"
          stroke="#53363D"
          strokeWidth="1.8"
        />
        <ellipse cx="19.5" cy="45" rx="2.8" ry="1.7" fill="#FFF8EF" fillOpacity="0.85" transform="rotate(-25 19.5 45)" />
        <ellipse cx="45.5" cy="47" rx="2.8" ry="1.7" fill="#FFF8EF" fillOpacity="0.85" transform="rotate(-25 45.5 47)" />
        {/* Tiny bow on stem */}
        <path
          d="M41 18C36 14 31 16 33 20C35 22 39 20 41 18ZM41 18C46 14 51 16 49 20C47 22 43 20 41 18Z"
          fill="#EAB5C1"
          stroke="#C84B63"
          strokeWidth="1.2"
        />
      </svg>

      {/* === CHERRIES ILLUSTRATION (Mid Right Margin) === */}
      <svg
        viewBox="0 0 74 74"
        className="animate-studio-float-c hidden md:block absolute top-[54%] right-4 w-12 h-auto opacity-55 rotate-12"
        fill="none"
      >
        <path
          d="M25 46C27 30 34 20 42 14C45 24 47 34 49 47"
          stroke="#53363D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="23" cy="49" r="10" fill="#EAB5C1" stroke="#C84B63" strokeWidth="1.8" />
        <circle cx="49" cy="51" r="10" fill="#C84B63" stroke="#53363D" strokeWidth="1.8" />
        <circle cx="19.5" cy="45.5" r="2.2" fill="#FFF8EF" fillOpacity="0.9" />
        <circle cx="45.5" cy="47.5" r="2.2" fill="#FFF8EF" fillOpacity="0.85" />
      </svg>

      {/* === SATIN BOW (Bottom Left-Center) === */}
      <svg
        viewBox="0 0 80 56"
        className="animate-studio-float-b hidden sm:block absolute bottom-20 left-[14%] w-12 h-auto opacity-55 -rotate-8"
        fill="none"
      >
        <path
          d="M38 26C26 12 10 12 10 24C10 34 25 34 38 28Z"
          fill="#F5E5B9"
          stroke="#C84B63"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M42 26C54 12 70 12 70 24C70 34 55 34 42 28Z"
          fill="#F5E5B9"
          stroke="#C84B63"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M37 29C31 38 23 45 19 48M43 29C49 38 57 45 61 48"
          stroke="#C84B63"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="40" cy="27" r="4.5" fill="#EAB5C1" stroke="#C84B63" strokeWidth="1.6" />
      </svg>

      {/* === TINY HEARTS & 4-POINT BUTTERCREAM/CHERRY STARS === */}
      <svg
        viewBox="0 0 36 34"
        className="animate-studio-twinkle absolute top-36 left-[20%] w-4 h-4"
        fill="none"
      >
        <path
          d="M18 30C18 30 5 21.5 5 12C5 7.5 8.5 4 12.8 4C15.2 4 17 5.2 18 6.8C19 5.2 20.8 4 23.2 4C27.5 4 31 7.5 31 12C31 21.5 18 30 18 30Z"
          fill="#C84B63"
          fillOpacity="0.65"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-28 right-[24%] w-5 h-5"
        style={{ animationDelay: '1.1s' }}
        fill="none"
      >
        <path
          d="M16 2L19.1 12.9L30 16L19.1 19.1L16 30L12.9 19.1L2 16L12.9 12.9L16 2Z"
          fill="#C84B63"
          fillOpacity="0.6"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-[40%] right-[11%] w-5 h-5"
        style={{ animationDelay: '2s' }}
        fill="none"
      >
        <path
          d="M16 2L19.1 12.9L30 16L19.1 19.1L16 30L12.9 19.1L2 16L12.9 12.9L16 2Z"
          fill="#E5C778"
        />
      </svg>
      <svg
        viewBox="0 0 36 34"
        className="animate-studio-twinkle absolute bottom-32 left-[22%] w-4 h-4"
        style={{ animationDelay: '1.7s' }}
        fill="none"
      >
        <path
          d="M18 30C18 30 5 21.5 5 12C5 7.5 8.5 4 12.8 4C15.2 4 17 5.2 18 6.8C19 5.2 20.8 4 23.2 4C27.5 4 31 7.5 31 12C31 21.5 18 30 18 30Z"
          fill="#EAB5C1"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute bottom-24 right-[20%] w-4 h-4"
        style={{ animationDelay: '0.6s' }}
        fill="none"
      >
        <path
          d="M16 2L19.1 12.9L30 16L19.1 19.1L16 30L12.9 19.1L2 16L12.9 12.9L16 2Z"
          fill="#C84B63"
          fillOpacity="0.55"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-[66%] left-[8%] w-5 h-5"
        style={{ animationDelay: '2.5s' }}
        fill="none"
      >
        <path
          d="M16 2L19.1 12.9L30 16L19.1 19.1L16 30L12.9 19.1L2 16L12.9 12.9L16 2Z"
          fill="#E5C778"
        />
      </svg>
    </div>
  );
};
