import React from 'react';
import type {
  NurseryIconItem,
  NurseryShapeKind,
  NurseryVisual,
} from '../data/nurseryCurriculum';

export const NurseryShapeSvg: React.FC<{
  shape: NurseryShapeKind;
  colorHex: string;
  className?: string;
}> = ({ shape, colorHex, className = 'w-16 h-16' }) => {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      {shape === 'circle' && (
        <circle cx="40" cy="40" r="30" fill={colorHex} stroke="#1D1A3F" strokeWidth="4" />
      )}
      {shape === 'square' && (
        <rect
          x="12"
          y="12"
          width="56"
          height="56"
          rx="10"
          fill={colorHex}
          stroke="#1D1A3F"
          strokeWidth="4"
        />
      )}
      {shape === 'triangle' && (
        <polygon
          points="40,10 70,66 10,66"
          fill={colorHex}
          stroke="#1D1A3F"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
      {shape === 'star' && (
        <polygon
          points="40,8 49,28 71,30 54,45 59,67 40,55 21,67 26,45 9,30 31,28"
          fill={colorHex}
          stroke="#1D1A3F"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
      {shape === 'heart' && (
        <path
          d="M40 67 C36 63, 10 47, 10 28 C10 17, 19 10, 29 10 C35 10, 38 14, 40 18 C42 14, 45 10, 51 10 C61 10, 70 17, 70 28 C70 47, 44 63, 40 67 Z"
          fill={colorHex}
          stroke="#1D1A3F"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

const NurseryItemSvg: React.FC<{ item: NurseryIconItem; className?: string }> = ({
  item,
  className = 'w-14 h-14 sm:w-16 sm:h-16',
}) => {
  switch (item) {
    case 'apple':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 24 C40 14, 47 10, 51 10" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <ellipse cx="52" cy="17" rx="10" ry="5" transform="rotate(-22 52 17)" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          <path
            d="M40 24 C27 18, 12 28, 14 45 C16 62, 28 72, 37 69 C39 68, 41 68, 43 69 C52 72, 64 62, 66 45 C68 28, 53 18, 40 24 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3.5"
          />
          <ellipse cx="28" cy="39" rx="4.5" ry="9" transform="rotate(-15 28 39)" fill="#FCA5A5" opacity="0.7" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M22 60 C44 66, 65 48, 63 18 C59 17, 55 18, 53 22 C52 40, 39 50, 21 51 C17 52, 17 58, 22 60 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="17" r="3.5" fill="#78350F" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="44" r="25" fill="#FB923C" stroke="#C2410C" strokeWidth="3.5" />
          <ellipse cx="48" cy="17" rx="9" ry="5" transform="rotate(-20 48 17)" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
          <circle cx="31" cy="36" r="4" fill="#FED7AA" opacity="0.75" />
          <circle cx="48" cy="52" r="2" fill="#EA580C" />
          <circle cx="36" cy="55" r="2" fill="#EA580C" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M40 69 C28 65, 16 48, 19 32 C22 22, 31 20, 40 22 C49 20, 58 22, 61 32 C64 48, 52 65, 40 69 Z"
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="3.5"
          />
          <path d="M26 24 L40 14 L54 24 L45 27 L40 21 L35 27 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="37" r="2" fill="#FEF08A" />
          <circle cx="46" cy="36" r="2" fill="#FEF08A" />
          <circle cx="40" cy="47" r="2" fill="#FEF08A" />
          <circle cx="31" cy="52" r="2" fill="#FEF08A" />
          <circle cx="48" cy="52" r="2" fill="#FEF08A" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="24" cy="32" rx="16" ry="13" fill="#A855F7" stroke="#4C1D95" strokeWidth="3" />
          <ellipse cx="56" cy="32" rx="16" ry="13" fill="#A855F7" stroke="#4C1D95" strokeWidth="3" />
          <ellipse cx="26" cy="52" rx="12" ry="10" fill="#F472B6" stroke="#831843" strokeWidth="3" />
          <ellipse cx="54" cy="52" rx="12" ry="10" fill="#F472B6" stroke="#831843" strokeWidth="3" />
          <circle cx="24" cy="32" r="5" fill="#FDE047" />
          <circle cx="56" cy="32" r="5" fill="#FDE047" />
          <rect x="36" y="22" width="8" height="38" rx="4" fill="#1E1B4B" />
          <path d="M38 22 Q32 12 27 14" stroke="#1E1B4B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M42 22 Q48 12 53 14" stroke="#1E1B4B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="42" cy="52" rx="22" ry="15" fill="#FDE047" stroke="#A16207" strokeWidth="3.5" />
          <circle cx="30" cy="31" r="14" fill="#FDE047" stroke="#A16207" strokeWidth="3.5" />
          <path d="M16 32 L8 35 L16 38 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="26" cy="28" r="2.8" fill="#1E1B4B" />
          <path d="M37 49 Q47 45 53 53" stroke="#CA8A04" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon points="56,40 72,24 72,56" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="35" cy="40" rx="24" ry="16" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3.5" />
          <circle cx="23" cy="36" r="3.5" fill="#FFFFFF" />
          <circle cx="22" cy="36" r="1.8" fill="#0F172A" />
          <path d="M35 30 Q41 40 35 50" stroke="#BAE6FD" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'ladybug':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="22" r="10" fill="#1E1B4B" />
          <circle cx="40" cy="46" r="22" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3.5" />
          <line x1="40" y1="24" x2="40" y2="68" stroke="#1E1B4B" strokeWidth="3.5" />
          <circle cx="30" cy="40" r="4" fill="#1E1B4B" />
          <circle cx="50" cy="40" r="4" fill="#1E1B4B" />
          <circle cx="31" cy="54" r="3.5" fill="#1E1B4B" />
          <circle cx="49" cy="54" r="3.5" fill="#1E1B4B" />
        </svg>
      );
    case 'star':
      return <NurseryShapeSvg shape="star" colorHex="#FACC15" className={className} />;
  }
};

export const NurseryVisualAid: React.FC<{ visual: NurseryVisual }> = ({ visual }) => {
  if (visual.kind === 'count') {
    const items = Array.from({ length: visual.count });
    return (
      <div className="p-gutter-md sm:p-gutter-lg rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-center gap-3 sm:gap-4 min-h-[140px]">
        {items.map((_, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-1.5 rounded-xl bg-light-surface-card/80 dark:bg-dark-surface-card/80 border border-light-outline/40 dark:border-dark-outline/40 shadow-xs"
          >
            <NurseryItemSvg item={visual.item} />
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === 'add') {
    return (
      <div className="p-gutter-md sm:p-gutter-lg rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-center gap-4 min-h-[140px]">
        <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-[#4CC9F0]">
          {Array.from({ length: visual.left }).map((_, i) => (
            <NurseryItemSvg key={`l-${i}`} item={visual.item} className="w-12 h-12 sm:w-14 sm:h-14" />
          ))}
        </div>
        <div className="w-12 h-12 rounded-full bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold border-2 border-gold-edge flex items-center justify-center font-display text-3xl shadow-xs">
          +
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-[#8AC926]">
          {Array.from({ length: visual.right }).map((_, i) => (
            <NurseryItemSvg key={`r-${i}`} item={visual.item} className="w-12 h-12 sm:w-14 sm:h-14" />
          ))}
        </div>
      </div>
    );
  }

  if (visual.kind === 'shape-pick') {
    return (
      <div className="p-gutter-lg rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-center justify-center min-h-[150px]">
        <NurseryShapeSvg
          shape={visual.shape}
          colorHex={visual.colorHex}
          className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-sm"
        />
      </div>
    );
  }

  if (visual.kind === 'size-compare') {
    return (
      <div className="p-gutter-md sm:p-gutter-lg rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-center gap-5 sm:gap-12 min-h-[160px]">
        <div
          className={`p-3 rounded-full flex items-center justify-center ${
            visual.highlight === 'big'
              ? 'border-4 border-dashed border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/50'
              : ''
          }`}
        >
          <NurseryShapeSvg shape={visual.shape} colorHex={visual.colorHex} className="w-28 h-28 sm:w-32 sm:h-32" />
        </div>
        <div
          className={`p-3 rounded-full flex items-center justify-center ${
            visual.highlight === 'small'
              ? 'border-4 border-dashed border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/50'
              : ''
          }`}
        >
          <NurseryShapeSvg shape={visual.shape} colorHex={visual.colorHex} className="w-12 h-12 sm:w-14 sm:h-14" />
        </div>
      </div>
    );
  }

  // Pattern visual
  return (
    <div className="p-gutter-md sm:p-gutter-lg rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 min-h-[130px]">
      {visual.sequence.map((item, idx) => (
        <div
          key={idx}
          className="p-2 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline/60 dark:border-dark-outline/60"
        >
          <NurseryShapeSvg shape={item.shape} colorHex={item.colorHex} className="w-12 h-12 sm:w-14 sm:h-14" />
        </div>
      ))}
      <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-xl bg-light-gold-container dark:bg-dark-gold-container border-3 border-dashed border-light-gold dark:border-dark-gold flex items-center justify-center font-display text-3xl text-light-on-gold-container dark:text-dark-on-gold-container">
        ?
      </div>
    </div>
  );
};
