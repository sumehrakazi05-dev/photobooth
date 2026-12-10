import React from 'react';

export const CuteStudioBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(135deg, #FFF0F6 0%, #FFE0EE 28%, #FFD2E7 54%, #FFE6F2 78%, #FFF4F9 100%)',
      }}
    >
      {/* Dainty pink sugar dot & pearl confetti texture */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.94) 1.6px, transparent 1.6px), radial-gradient(rgba(236, 72, 153, 0.22) 1.2px, transparent 1.2px)',
          backgroundSize: '30px 30px, 30px 30px',
          backgroundPosition: '0 0, 15px 15px',
        }}
      />

      {/* Luminous pink aesthetic watercolor aurora orbs */}
      <div
        className="animate-studio-blob-a absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FFA8CC 0%, #FFD6E8 52%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-b absolute top-8 -right-28 h-[480px] w-[480px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FF94C2 0%, #FFC9E2 54%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-a absolute top-[38%] -left-24 h-[380px] w-[380px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FBB6CE 0%, #FFE3EE 54%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-b absolute -bottom-32 left-1/4 h-[430px] w-[430px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FFADD2 0%, #FFDCEB 54%, transparent 76%)',
        }}
      />
      <div
        className="animate-studio-blob-a absolute -bottom-24 -right-20 h-[420px] w-[420px] rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FFB8D8 0%, #FFE6F1 55%, transparent 76%)',
        }}
      />

      {/* Floating Pink Ombre Rainbow & Fluffy Smiling Cloud — top left */}
      <svg
        viewBox="0 0 110 82"
        className="animate-studio-cloud absolute top-20 left-2 sm:left-6 w-20 sm:w-24 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M18 52C18 32 34 18 54 18C74 18 90 32 90 52"
          stroke="#F43F5E"
          strokeOpacity="0.65"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M25 52C25 36 38 25 54 25C70 25 83 36 83 52"
          stroke="#F472B6"
          strokeOpacity="0.75"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M32 52C32 40 42 32 54 32C66 32 76 40 76 52"
          stroke="#F9A8D4"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M39 52C39 44 46 39 54 39C62 39 69 44 69 52"
          stroke="#FBCFE8"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M28 68H82C88.5 68 93 63.5 93 57.5C93 52.2 89.2 47.8 84 47C82.4 40.5 76.4 36 69.5 36C65.2 36 61.4 37.8 58.7 40.7C55.8 38.4 52.1 37 48 37C39.2 37 32 43.8 31.4 52.5C25.5 53 21 57.6 21 63C21 65.8 23.8 68 28 68Z"
          fill="#FFF8FB"
          stroke="#EC4899"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="57" r="2.6" fill="#F9A8D4" />
        <circle cx="67" cy="57" r="2.6" fill="#F9A8D4" />
        <circle cx="51" cy="54" r="1.4" fill="#831843" />
        <circle cx="62" cy="54" r="1.4" fill="#831843" />
        <path
          d="M54.5 56.5C55.5 58 57.5 58 58.5 56.5"
          stroke="#831843"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Coquette Satin Pink Ribbon Bow — upper left margin */}
      <svg
        viewBox="0 0 80 56"
        className="animate-studio-float-a hidden sm:block absolute top-40 left-6 lg:left-10 w-14 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M38 26C26 12 10 12 10 24C10 34 25 34 38 28Z"
          fill="#FFC2DE"
          stroke="#DB2777"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 26C54 12 70 12 70 24C70 34 55 34 42 28Z"
          fill="#FFC2DE"
          stroke="#DB2777"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M37 29C31 38 23 45 19 48M43 29C49 38 57 45 61 48"
          stroke="#DB2777"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="40"
          cy="27"
          r="5"
          fill="#F472B6"
          stroke="#BE185D"
          strokeWidth="1.8"
        />
      </svg>

      {/* Floating Sakura Pink Lily Blossom — top right margin */}
      <svg
        viewBox="0 0 88 88"
        className="animate-studio-float-b absolute top-20 right-3 sm:right-8 w-16 sm:w-20 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M44 10C52 24 52 35 44 44C36 35 36 24 44 10Z"
          fill="#FFF0F7"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <path
          d="M44 78C52 64 52 53 44 44C36 53 36 64 44 78Z"
          fill="#FFF0F7"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <path
          d="M10 44C24 36 35 36 44 44C35 52 24 52 10 44Z"
          fill="#FFD6EA"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <path
          d="M78 44C64 36 53 36 44 44C53 52 64 52 78 44Z"
          fill="#FFD6EA"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <path
          d="M21 21C32 25 38 32 44 44C32 38 25 32 21 21Z"
          fill="#FBCFE8"
          stroke="#DB2777"
          strokeWidth="1.6"
        />
        <path
          d="M67 67C56 63 50 56 44 44C56 50 63 56 67 67Z"
          fill="#FBCFE8"
          stroke="#DB2777"
          strokeWidth="1.6"
        />
        <circle cx="44" cy="44" r="5" fill="#F472B6" />
      </svg>

      {/* Floating Pink Strawberry Milk Berry — mid left */}
      <svg
        viewBox="0 0 68 72"
        className="animate-studio-float-c hidden md:block absolute top-[48%] left-4 w-12 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M22 22C25 14 31 12 34 12C37 12 43 14 46 22C42 20 38 22 34 25C30 22 26 20 22 22Z"
          fill="#FBCFE8"
          stroke="#DB2777"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M16 32C16 22 24 19 34 19C44 19 52 22 52 32C52 46 40 60 34 60C28 60 16 46 16 32Z"
          fill="#FF9EC4"
          stroke="#E11D48"
          strokeWidth="2"
        />
        <circle cx="27" cy="31" r="1.4" fill="#FFFDF9" />
        <circle cx="34" cy="29" r="1.4" fill="#FFFDF9" />
        <circle cx="41" cy="31" r="1.4" fill="#FFFDF9" />
        <circle cx="29" cy="41" r="1.4" fill="#FFFDF9" />
        <circle cx="39" cy="41" r="1.4" fill="#FFFDF9" />
        <circle cx="34" cy="49" r="1.4" fill="#FFFDF9" />
      </svg>

      {/* Floating Pink Cherries — mid right */}
      <svg
        viewBox="0 0 68 68"
        className="animate-studio-float-a hidden md:block absolute top-[46%] right-5 w-12 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M24 41C24 26 32 16 40 12C43 22 44 30 45 41"
          stroke="#BE185D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M40 12C48 11 53 15 51 21C45 22 41 18 40 12Z"
          fill="#FBCFE8"
          stroke="#BE185D"
          strokeWidth="1.6"
        />
        <circle
          cx="22"
          cy="45"
          r="9"
          fill="#FF9EBB"
          stroke="#E11D48"
          strokeWidth="2"
        />
        <circle
          cx="45"
          cy="47"
          r="9"
          fill="#F472B6"
          stroke="#E11D48"
          strokeWidth="2"
        />
        <circle cx="19" cy="42" r="2.2" fill="#FFFFFF" />
        <circle cx="42" cy="44" r="2.2" fill="#FFFFFF" />
      </svg>

      {/* Floating Rose Tulip — bottom left */}
      <svg
        viewBox="0 0 76 76"
        className="animate-studio-float-a absolute bottom-14 left-3 sm:left-10 w-14 sm:w-16 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M38 40V64"
          stroke="#DB2777"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M38 54C29 54 24 49 23 43C30 43 36 47 38 54Z"
          fill="#FBCFE8"
          stroke="#DB2777"
          strokeWidth="1.6"
        />
        <path
          d="M24 22C24 33 29 41 38 41C47 41 52 33 52 22L45 27L38 16L31 27L24 22Z"
          fill="#FFA6CD"
          stroke="#BE185D"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating Dainty Heart Postage Stamp — bottom left-center */}
      <svg
        viewBox="0 0 64 64"
        className="animate-studio-float-c hidden lg:block absolute bottom-24 left-[16%] w-11 h-auto opacity-75"
        fill="none"
      >
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="12"
          fill="#FFF7FB"
          fillOpacity="0.72"
          stroke="#EC4899"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />
        <path
          d="M32 46C32 46 18 37.5 18 27.5C18 23.2 21.4 20 25.4 20C28.1 20 30.5 21.4 32 23.7C33.5 21.4 35.9 20 38.6 20C42.6 20 46 23.2 46 27.5C46 37.5 32 46 32 46Z"
          fill="#FF9EBB"
          stroke="#E11D48"
          strokeWidth="1.8"
        />
      </svg>

      {/* Floating Pearl Pink Butterfly — bottom right */}
      <svg
        viewBox="0 0 72 72"
        className="animate-studio-float-b absolute bottom-16 right-3 sm:right-10 w-14 sm:w-16 h-auto opacity-80"
        fill="none"
      >
        <path
          d="M35 35C24 22 12 21 12 31C12 39 24 41 35 36Z"
          fill="#FFD6E8"
          stroke="#DB2777"
          strokeWidth="1.8"
        />
        <path
          d="M37 35C48 22 60 21 60 31C60 39 48 41 37 36Z"
          fill="#FFD6E8"
          stroke="#DB2777"
          strokeWidth="1.8"
        />
        <path
          d="M35 37C26 42 18 49 22 54C26 59 34 50 35 38Z"
          fill="#F9A8D4"
          stroke="#BE185D"
          strokeWidth="1.8"
        />
        <path
          d="M37 37C46 42 54 49 50 54C46 59 38 50 37 38Z"
          fill="#F9A8D4"
          stroke="#BE185D"
          strokeWidth="1.8"
        />
        <line
          x1="36"
          y1="26"
          x2="36"
          y2="49"
          stroke="#831843"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Rosy Bunny Puff — bottom right-center */}
      <svg
        viewBox="0 0 64 68"
        className="animate-studio-float-a hidden lg:block absolute bottom-24 right-[15%] w-12 h-auto opacity-80"
        fill="none"
      >
        <ellipse
          cx="25"
          cy="19"
          rx="5.5"
          ry="13"
          transform="rotate(-8 25 19)"
          fill="#FFF8FB"
          stroke="#EC4899"
          strokeWidth="1.8"
        />
        <ellipse
          cx="39"
          cy="19"
          rx="5.5"
          ry="13"
          transform="rotate(8 39 19)"
          fill="#FFF8FB"
          stroke="#EC4899"
          strokeWidth="1.8"
        />
        <ellipse
          cx="25"
          cy="20"
          rx="2.6"
          ry="7.5"
          transform="rotate(-8 25 20)"
          fill="#F9A8D4"
        />
        <ellipse
          cx="39"
          cy="20"
          rx="2.6"
          ry="7.5"
          transform="rotate(8 39 20)"
          fill="#F9A8D4"
        />
        <ellipse
          cx="32"
          cy="44"
          rx="18"
          ry="15"
          fill="#FFF8FB"
          stroke="#EC4899"
          strokeWidth="1.8"
        />
        <circle cx="22" cy="46" r="2.8" fill="#F9A8D4" />
        <circle cx="42" cy="46" r="2.8" fill="#F9A8D4" />
        <circle cx="26" cy="42" r="1.5" fill="#831843" />
        <circle cx="38" cy="42" r="1.5" fill="#831843" />
        <path
          d="M30 45.5C31.2 47 32.8 47 34 45.5"
          stroke="#E11D48"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Crisp twinkling 4-point rose-pink sparkles */}
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-28 left-[22%] w-6 h-6"
        fill="none"
      >
        <path
          d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
          fill="#F43F5E"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-24 right-[23%] w-5 h-5"
        style={{ animationDelay: '1.2s' }}
        fill="none"
      >
        <path
          d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
          fill="#EC4899"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-[35%] right-[12%] w-4 h-4"
        style={{ animationDelay: '2.1s' }}
        fill="none"
      >
        <path
          d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
          fill="#F472B6"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute bottom-28 left-[18%] w-5 h-5"
        style={{ animationDelay: '2.6s' }}
        fill="none"
      >
        <path
          d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
          fill="#DB2777"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute bottom-36 right-[21%] w-6 h-6"
        style={{ animationDelay: '0.7s' }}
        fill="none"
      >
        <path
          d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
          fill="#EC4899"
        />
      </svg>
      <svg
        viewBox="0 0 32 32"
        className="animate-studio-twinkle absolute top-[65%] left-[10%] w-4 h-4"
        style={{ animationDelay: '1.8s' }}
        fill="none"
      >
        <path
          d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
          fill="#FB7185"
        />
      </svg>
    </div>
  );
};
