import React, { useState } from 'react';

const LAND_IMAGE_URLS: Partial<Record<string, string>> = {
  number: '/src/assets/images/land_number_village_1796322665052.jpg',
  plus: '/src/assets/images/land_plus_river_1796322666106.jpg',
  minus: '/src/assets/images/land_minus_mountain_1796322665576.jpg',
  times: '/src/assets/images/land_times_forest_1796322666612.jpg',
  sharing: '/src/assets/images/land_sharing_farm_1796322667571.jpg',
  fraction: '/src/assets/images/land_fraction_bakery_1796322668537.jpg',
};

const LAND_ALT_DESCRIPTIONS: Record<string, string> = {
  number: 'Friendly hedgehog villager holding number blocks by Number Village cottages',
  plus: 'Smiling river otter paddling a boat with pebbles across Plus River',
  minus: 'Cheerful mountain goat hiker waving from Minus Mountain peaks',
  times: 'Smiling woodland owl counting rows of acorns in Times Table Forest',
  sharing: 'Mother hen and chicks sharing apple baskets equally at Sharing Farm',
  fraction: 'Smiling bear pastry chef slicing a strawberry tart at Fraction Bakery',
  naira: 'Friendly market keeper beneath a striped awning with Naira coins at Naira Market',
  clock: 'Cheerful bluebird clockmaker beside a storybook Clock Tower',
  measuring: 'Friendly beaver builder with a ruler and measuring beaker at Measuring Workshop',
  shape: 'Crowned royal cat architect with colorful shapes and charts at Shape & Chart Palace',
};

interface LandCardArtworkProps {
  landId: string;
}

const IllustratedSvgScene: React.FC<{ landId: string }> = ({ landId }) => {
  switch (landId) {
    case 'naira':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="nairaSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="100%" stopColor="#E9D8FD" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#nairaSky)" />
          {/* Market Canopy & Stall on Right */}
          <rect x="210" y="96" width="166" height="140" rx="8" fill="#FFFDF7" stroke="#5B21B6" strokeWidth="3" />
          <path d="M196 96 L216 58 L370 58 L390 96 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="3" />
          <path d="M222 58 L210 96 L236 96 L246 58 Z" fill="#FBBF24" />
          <path d="M268 58 L262 96 L288 96 L292 58 Z" fill="#FBBF24" />
          <path d="M316 58 L314 96 L340 96 L338 58 Z" fill="#FBBF24" />
          {/* Market Counter */}
          <rect x="202" y="182" width="182" height="62" rx="6" fill="#A855F7" stroke="#4C1D95" strokeWidth="3" />
          {/* Cute Smiling Fox Merchant Character */}
          <circle cx="294" cy="146" r="28" fill="#F97316" stroke="#4C1D95" strokeWidth="3" />
          <polygon points="270,130 276,104 290,122" fill="#F97316" stroke="#4C1D95" strokeWidth="2.5" />
          <polygon points="318,130 312,104 298,122" fill="#F97316" stroke="#4C1D95" strokeWidth="2.5" />
          <ellipse cx="294" cy="154" rx="20" ry="15" fill="#FFF7ED" />
          <circle cx="285" cy="143" r="3" fill="#1E1B4B" />
          <circle cx="303" cy="143" r="3" fill="#1E1B4B" />
          <circle cx="294" cy="151" r="3.5" fill="#1E1B4B" />
          <path d="M287 159 Q294 165 301 159" fill="none" stroke="#1E1B4B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Merchant Cap */}
          <path d="M275 123 Q294 110 313 123 Z" fill="#FBBF24" stroke="#4C1D95" strokeWidth="2.5" />
          {/* Naira Coins & Baskets */}
          <circle cx="238" cy="176" r="14" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          <text x="238" y="182" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350F">₦</text>
          <circle cx="348" cy="176" r="14" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          <text x="348" y="182" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350F">₦</text>
          <ellipse cx="300" cy="212" rx="28" ry="14" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
          <text x="300" y="217" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5B21B6">₦500</text>
        </svg>
      );

    case 'clock':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="clockSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EEF2FF" />
              <stop offset="100%" stopColor="#C7D2FE" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#clockSky)" />
          {/* Fluffy Clouds */}
          <circle cx="220" cy="48" r="18" fill="#FFFFFF" opacity="0.85" />
          <circle cx="238" cy="44" r="22" fill="#FFFFFF" opacity="0.85" />
          <circle cx="256" cy="50" r="16" fill="#FFFFFF" opacity="0.85" />
          {/* Storybook Clock Tower */}
          <rect x="260" y="74" width="106" height="176" rx="6" fill="#6366F1" stroke="#312E81" strokeWidth="3" />
          <polygon points="248,74 313,18 378,74" fill="#4338CA" stroke="#312E81" strokeWidth="3" />
          <circle cx="313" cy="18" r="6" fill="#FBBF24" stroke="#312E81" strokeWidth="2" />
          {/* Big Golden Clock Face */}
          <circle cx="313" cy="128" r="38" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="5" />
          <circle cx="313" cy="128" r="33" fill="none" stroke="#312E81" strokeWidth="1.5" strokeDasharray="3 6" />
          <line x1="313" y1="128" x2="313" y2="103" stroke="#312E81" strokeWidth="4" strokeLinecap="round" />
          <line x1="313" y1="128" x2="334" y2="128" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
          <circle cx="313" cy="128" r="4.5" fill="#312E81" />
          {/* Cute Bluebird Clockmaker Character Perched on Balcony */}
          <rect x="206" y="182" width="76" height="12" rx="4" fill="#F59E0B" stroke="#312E81" strokeWidth="2.5" />
          <ellipse cx="236" cy="162" rx="22" ry="20" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="3" />
          <circle cx="236" cy="140" r="17" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="3" />
          <ellipse cx="240" cy="164" rx="12" ry="12" fill="#E0F2FE" />
          <circle cx="241" cy="137" r="3" fill="#1E1B4B" />
          <circle cx="241" cy="137" r="7" fill="none" stroke="#FBBF24" strokeWidth="2" />
          <polygon points="252,138 263,142 252,146" fill="#F59E0B" stroke="#1E1B4B" strokeWidth="2" />
          <path d="M214 156 Q204 146 218 144" fill="#0284C7" stroke="#1E1B4B" strokeWidth="2.5" />
        </svg>
      );

    case 'measuring':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="measSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FED7AA" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#measSky)" />
          {/* Wooden Workbench */}
          <rect x="190" y="186" width="198" height="62" rx="8" fill="#D97706" stroke="#7C2D12" strokeWidth="3" />
          {/* Tall Yellow Wooden Ruler */}
          <rect x="212" y="88" width="24" height="98" rx="4" fill="#FACC15" stroke="#7C2D12" strokeWidth="2.5" />
          <line x1="212" y1="106" x2="222" y2="106" stroke="#7C2D12" strokeWidth="2" />
          <line x1="212" y1="124" x2="226" y2="124" stroke="#7C2D12" strokeWidth="2" />
          <line x1="212" y1="142" x2="222" y2="142" stroke="#7C2D12" strokeWidth="2" />
          <line x1="212" y1="160" x2="226" y2="160" stroke="#7C2D12" strokeWidth="2" />
          {/* Measuring Beaker */}
          <path d="M332 132 L368 132 L364 186 L336 186 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
          <path d="M335 156 L365 156 L363 185 L337 185 Z" fill="#38BDF8" />
          <line x1="342" y1="146" x2="354" y2="146" stroke="#0369A1" strokeWidth="2" />
          <line x1="342" y1="166" x2="354" y2="166" stroke="#0369A1" strokeWidth="2" />
          {/* Cute Beaver Builder Character */}
          <ellipse cx="290" cy="156" rx="28" ry="30" fill="#B45309" stroke="#451A03" strokeWidth="3" />
          <circle cx="290" cy="118" r="24" fill="#B45309" stroke="#451A03" strokeWidth="3" />
          <circle cx="270" cy="100" r="7" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="310" cy="100" r="7" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
          {/* Hard Hat */}
          <path d="M266 108 Q290 84 314 108 Z" fill="#EA580C" stroke="#451A03" strokeWidth="2.5" />
          <rect x="262" y="106" width="56" height="6" rx="3" fill="#F97316" stroke="#451A03" strokeWidth="2" />
          {/* Face */}
          <ellipse cx="290" cy="126" rx="16" ry="12" fill="#FDE68A" />
          <circle cx="281" cy="117" r="3" fill="#451A03" />
          <circle cx="299" cy="117" r="3" fill="#451A03" />
          <ellipse cx="290" cy="123" rx="5" ry="3.5" fill="#451A03" />
          <rect x="286" y="129" width="8" height="6" rx="1" fill="#FFFFFF" stroke="#451A03" strokeWidth="1.5" />
          {/* Builder Apron */}
          <path d="M270 144 L310 144 L314 186 L266 186 Z" fill="#F97316" stroke="#451A03" strokeWidth="2.5" />
        </svg>
      );

    case 'shape':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="shapeSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDF4FF" />
              <stop offset="100%" stopColor="#F5D0FE" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#shapeSky)" />
          {/* Geometric Palace Towers */}
          <rect x="234" y="96" width="144" height="148" rx="8" fill="#E879F9" stroke="#701A75" strokeWidth="3" />
          <polygon points="226,96 260,52 294,96" fill="#A21CAF" stroke="#701A75" strokeWidth="3" />
          <polygon points="322,96 356,52 388,96" fill="#A21CAF" stroke="#701A75" strokeWidth="3" />
          {/* Bar Chart Banner on Palace */}
          <rect x="318" y="138" width="46" height="44" rx="6" fill="#FFFFFF" stroke="#701A75" strokeWidth="2" />
          <rect x="325" y="162" width="7" height="14" fill="#E03E52" />
          <rect x="336" y="152" width="7" height="24" fill="#0284C7" />
          <rect x="347" y="145" width="7" height="31" fill="#16A34A" />
          {/* Cute Crowned Royal Cat Character */}
          <ellipse cx="276" cy="176" rx="26" ry="28" fill="#C084FC" stroke="#581C87" strokeWidth="3" />
          <circle cx="276" cy="136" r="24" fill="#FDBA74" stroke="#581C87" strokeWidth="3" />
          <polygon points="256,120 260,96 274,114" fill="#FDBA74" stroke="#581C87" strokeWidth="2.5" />
          <polygon points="296,120 292,96 278,114" fill="#FDBA74" stroke="#581C87" strokeWidth="2.5" />
          {/* Golden Crown */}
          <polygon points="264,112 268,94 276,104 284,94 288,112" fill="#FBBF24" stroke="#581C87" strokeWidth="2" />
          <circle cx="267" cy="134" r="3" fill="#3B0764" />
          <circle cx="285" cy="134" r="3" fill="#3B0764" />
          <polygon points="273,140 279,140 276,144" fill="#EC4899" />
          <path d="M270 147 Q276 152 282 147" fill="none" stroke="#3B0764" strokeWidth="2.5" strokeLinecap="round" />
          {/* Floating Geometric Shapes */}
          <polygon points="214,132 228,158 200,158" fill="#FBBF24" stroke="#701A75" strokeWidth="2.5" />
          <circle cx="222" cy="186" r="13" fill="#38BDF8" stroke="#701A75" strokeWidth="2.5" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMaxYMid slice">
          <circle cx="318" cy="126" r="56" fill="#FFFFFF" opacity="0.45" />
          <circle cx="266" cy="178" r="32" fill="#FFFFFF" opacity="0.35" />
          <circle cx="354" cy="70" r="22" fill="#FFFFFF" opacity="0.35" />
        </svg>
      );
  }
};

export const LandCardArtwork: React.FC<LandCardArtworkProps> = ({ landId }) => {
  const [imgError, setImgError] = useState(false);
  const imageUrl = LAND_IMAGE_URLS[landId];

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={LAND_ALT_DESCRIPTIONS[landId] ?? ''}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-right dark:opacity-40"
      />
    );
  }

  return (
    <div className="w-full h-full dark:opacity-40">
      <IllustratedSvgScene landId={landId} />
    </div>
  );
};
