import React from 'react';
import type { BrickItem } from '../types/quest';

interface BrickCastleVisualProps {
  bricks: BrickItem[];
  className?: string;
  highlightNewest?: boolean;
}

const BRICK_CLASS_TO_HEX: Record<string, string> = {
  'bg-land-number': '#E03E52',
  'bg-land-plus': '#0284C7',
  'bg-land-minus': '#0D9488',
  'bg-land-times': '#16A34A',
  'bg-land-sharing': '#D97706',
  'bg-land-fraction': '#DB2777',
  'bg-land-naira': '#7C3AED',
  'bg-land-clock': '#4338CA',
  'bg-land-measuring': '#EA580C',
  'bg-land-shape': '#A21CAF',
  'bg-light-gold': '#F2A900',
  'bg-dark-gold': '#FFC83D',
};

function resolveBrickHex(brick: BrickItem | undefined, fallback: string): string {
  if (!brick) return fallback;
  if (brick.isGoldenExam) return '#F2A900';
  for (const token of brick.colorClass.split(/\s+/)) {
    if (BRICK_CLASS_TO_HEX[token]) {
      return BRICK_CLASS_TO_HEX[token];
    }
  }
  return fallback;
}

export const TOTAL_CASTLE_BLOCKS = 24;

export function getBuiltCastleBlocks(bricksCount: number): number {
  if (bricksCount <= 0) return 0;
  if (bricksCount <= 6) return bricksCount;
  const clamped = Math.min(bricksCount, 60);
  return Math.min(TOTAL_CASTLE_BLOCKS, 6 + Math.round(((clamped - 6) / 54) * 18));
}

export function getCastleStageLabel(bricksCount: number): string {
  const built = getBuiltCastleBlocks(bricksCount);
  if (built === 0) return 'Castle Blueprint';
  if (built <= 5) return 'Stage 1 · Foundation';
  if (built <= 11) return 'Stage 2 · Rising Walls';
  if (built <= 17) return 'Stage 3 · Keep & Towers';
  if (built < TOTAL_CASTLE_BLOCKS) return 'Stage 4 · Turret Roofs';
  return bricksCount > 60 ? 'Grand Crown Castle' : 'Stage 5 · Royal Castle';
}

export const BrickCastleVisual: React.FC<BrickCastleVisualProps> = ({
  bricks,
  className = 'w-32 h-28 sm:w-40 sm:h-36',
  highlightNewest = false,
}) => {
  const builtCount = getBuiltCastleBlocks(bricks.length);
  const newestIdx = highlightNewest && builtCount > 0 ? builtCount - 1 : -1;

  const isBuilt = (idx: number) => idx < builtCount;

  const blockColor = (idx: number, fallback: string): string => {
    if (bricks.length === 0) return fallback;
    const mappedIndex =
      bricks.length <= 24 ? idx % bricks.length : Math.floor((idx / TOTAL_CASTLE_BLOCKS) * bricks.length);
    return resolveBrickHex(bricks[mappedIndex], fallback);
  };

  const outlineColor = (idx: number) =>
    idx === newestIdx ? '#F2A900' : isBuilt(idx) ? '#1D1A3F' : '#94A3B8';

  const strokeWidth = (idx: number) => (idx === newestIdx ? 2.8 : isBuilt(idx) ? 1.8 : 1.5);

  const dashArray = (idx: number) => (isBuilt(idx) ? undefined : '4 3');

  const fillStyle = (idx: number, fallback: string) =>
    isBuilt(idx) ? blockColor(idx, fallback) : 'transparent';

  return (
    <svg
      viewBox="0 0 180 156"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Meadow Ground Hill */}
      <ellipse
        cx="90"
        cy="146"
        rx="82"
        ry="9"
        className="fill-[#86EFAC] dark:fill-[#1D4ED8]/30 stroke-[#16A34A] dark:stroke-[#4ADE80]/60"
        strokeWidth="2"
      />

      {/* STAGE 1: 6 Foundation Bricks (indices 0..5) */}
      {[
        { idx: 0, x: 18, fallback: '#E03E52' },
        { idx: 1, x: 42, fallback: '#0284C7' },
        { idx: 2, x: 66, fallback: '#0D9488' },
        { idx: 3, x: 90, fallback: '#16A34A' },
        { idx: 4, x: 114, fallback: '#D97706' },
        { idx: 5, x: 138, fallback: '#7C3AED' },
      ].map(({ idx, x, fallback }) => (
        <g key={`foundation-${idx}`}>
          <rect
            x={x}
            y="124"
            width="24"
            height="18"
            rx="3"
            fill={fillStyle(idx, fallback)}
            stroke={outlineColor(idx)}
            strokeWidth={strokeWidth(idx)}
            strokeDasharray={dashArray(idx)}
            className={!isBuilt(idx) ? 'fill-light-surface-container/60 dark:fill-dark-surface-container/60' : undefined}
          />
          {isBuilt(idx) && (
            <line
              x1={x + 5}
              y1="129"
              x2={x + 19}
              y2="129"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </g>
      ))}

      {/* STAGE 2: Lower Walls, Turrets & Grand Arched Gate (indices 6..11) */}
      {/* 6: Left turret lower */}
      <g>
        <rect
          x="20"
          y="104"
          width="24"
          height="20"
          rx="2.5"
          fill={fillStyle(6, '#E03E52')}
          stroke={outlineColor(6)}
          strokeWidth={strokeWidth(6)}
          strokeDasharray={dashArray(6)}
          className={!isBuilt(6) ? 'fill-light-surface-container/55 dark:fill-dark-surface-container/55' : undefined}
        />
        {isBuilt(6) && (
          <line x1="25" y1="114" x2="39" y2="114" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.8" />
        )}
      </g>

      {/* 7: Left curtain wall */}
      <g>
        <rect
          x="44"
          y="104"
          width="26"
          height="20"
          rx="2"
          fill={fillStyle(7, '#0284C7')}
          stroke={outlineColor(7)}
          strokeWidth={strokeWidth(7)}
          strokeDasharray={dashArray(7)}
          className={!isBuilt(7) ? 'fill-light-surface-container/55 dark:fill-dark-surface-container/55' : undefined}
        />
        {isBuilt(7) && (
          <path d="M51 114H63 M57 104V114" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.6" />
        )}
      </g>

      {/* 9: Right curtain wall */}
      <g>
        <rect
          x="110"
          y="104"
          width="26"
          height="20"
          rx="2"
          fill={fillStyle(9, '#D97706')}
          stroke={outlineColor(9)}
          strokeWidth={strokeWidth(9)}
          strokeDasharray={dashArray(9)}
          className={!isBuilt(9) ? 'fill-light-surface-container/55 dark:fill-dark-surface-container/55' : undefined}
        />
        {isBuilt(9) && (
          <path d="M117 114H129 M123 104V114" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.6" />
        )}
      </g>

      {/* 10: Right turret lower */}
      <g>
        <rect
          x="136"
          y="104"
          width="24"
          height="20"
          rx="2.5"
          fill={fillStyle(10, '#7C3AED')}
          stroke={outlineColor(10)}
          strokeWidth={strokeWidth(10)}
          strokeDasharray={dashArray(10)}
          className={!isBuilt(10) ? 'fill-light-surface-container/55 dark:fill-dark-surface-container/55' : undefined}
        />
        {isBuilt(10) && (
          <line x1="141" y1="114" x2="155" y2="114" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.8" />
        )}
      </g>

      {/* 8: Grand Arched Gatehouse & Wooden Castle Door */}
      <g>
        <rect
          x="70"
          y="100"
          width="40"
          height="42"
          rx="3"
          fill={fillStyle(8, '#F2A900')}
          stroke={outlineColor(8)}
          strokeWidth={strokeWidth(8)}
          strokeDasharray={dashArray(8)}
          className={!isBuilt(8) ? 'fill-light-surface-container/55 dark:fill-dark-surface-container/55' : undefined}
        />
        <path
          d="M78 142V119C78 111.8 83.4 106.5 90 106.5C96.6 106.5 102 111.8 102 119V142Z"
          fill={isBuilt(8) ? '#6D35D8' : 'transparent'}
          stroke={isBuilt(8) ? '#1D1A3F' : '#94A3B8'}
          strokeWidth="1.8"
          strokeDasharray={dashArray(8)}
        />
        {isBuilt(8) && (
          <>
            <line x1="90" y1="107" x2="90" y2="141" stroke="#2E1A5E" strokeWidth="1.6" />
            <circle cx="86" cy="126" r="1.7" fill="#FFD166" />
            <circle cx="94" cy="126" r="1.7" fill="#FFD166" />
          </>
        )}
      </g>

      {/* 11: Gate Lintel & Battlement Bridge */}
      <g>
        <rect
          x="66"
          y="88"
          width="48"
          height="14"
          rx="2.5"
          fill={fillStyle(11, '#DB2777')}
          stroke={outlineColor(11)}
          strokeWidth={strokeWidth(11)}
          strokeDasharray={dashArray(11)}
          className={!isBuilt(11) ? 'fill-light-surface-container/50 dark:fill-dark-surface-container/50' : undefined}
        />
        {isBuilt(11) && (
          <path d="M74 95H106" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        )}
      </g>

      {/* STAGE 3: Upper Walls, Side Turrets & Central Keep (indices 12..17) */}
      {/* 12: Left turret upper */}
      <g>
        <rect
          x="20"
          y="82"
          width="26"
          height="22"
          rx="2.5"
          fill={fillStyle(12, '#16A34A')}
          stroke={outlineColor(12)}
          strokeWidth={strokeWidth(12)}
          strokeDasharray={dashArray(12)}
          className={!isBuilt(12) ? 'fill-light-surface-container/45 dark:fill-dark-surface-container/45' : undefined}
        />
        <rect
          x="30"
          y="87"
          width="6"
          height="10"
          rx="3"
          fill={isBuilt(12) ? '#FFFDF7' : 'transparent'}
          stroke={outlineColor(12)}
          strokeWidth="1.4"
          strokeDasharray={dashArray(12)}
        />
      </g>

      {/* 13: Left wall battlement */}
      <path
        d="M46 104V86H52V92H58V86H66V104Z"
        fill={fillStyle(13, '#EA580C')}
        stroke={outlineColor(13)}
        strokeWidth={strokeWidth(13)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(13)}
        className={!isBuilt(13) ? 'fill-light-surface-container/45 dark:fill-dark-surface-container/45' : undefined}
      />

      {/* 14: Right turret upper */}
      <g>
        <rect
          x="134"
          y="82"
          width="26"
          height="22"
          rx="2.5"
          fill={fillStyle(14, '#0D9488')}
          stroke={outlineColor(14)}
          strokeWidth={strokeWidth(14)}
          strokeDasharray={dashArray(14)}
          className={!isBuilt(14) ? 'fill-light-surface-container/45 dark:fill-dark-surface-container/45' : undefined}
        />
        <rect
          x="144"
          y="87"
          width="6"
          height="10"
          rx="3"
          fill={isBuilt(14) ? '#FFFDF7' : 'transparent'}
          stroke={outlineColor(14)}
          strokeWidth="1.4"
          strokeDasharray={dashArray(14)}
        />
      </g>

      {/* 15: Right wall battlement */}
      <path
        d="M114 104V86H122V92H128V86H134V104Z"
        fill={fillStyle(15, '#4338CA')}
        stroke={outlineColor(15)}
        strokeWidth={strokeWidth(15)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(15)}
        className={!isBuilt(15) ? 'fill-light-surface-container/45 dark:fill-dark-surface-container/45' : undefined}
      />

      {/* 16: Central Keep Tower */}
      <g>
        <rect
          x="68"
          y="58"
          width="44"
          height="30"
          rx="2.5"
          fill={fillStyle(16, '#A21CAF')}
          stroke={outlineColor(16)}
          strokeWidth={strokeWidth(16)}
          strokeDasharray={dashArray(16)}
          className={!isBuilt(16) ? 'fill-light-surface-container/40 dark:fill-dark-surface-container/40' : undefined}
        />
        <path
          d="M84 80V69C84 65.7 86.7 63 90 63C93.3 63 96 65.7 96 69V80Z"
          fill={isBuilt(16) ? '#FFD166' : 'transparent'}
          stroke={outlineColor(16)}
          strokeWidth="1.5"
          strokeDasharray={dashArray(16)}
        />
      </g>

      {/* 17: Central Keep Crown Battlements */}
      <path
        d="M65 58V48H74V53H82V48H98V53H106V48H115V58Z"
        fill={fillStyle(17, '#F2A900')}
        stroke={outlineColor(17)}
        strokeWidth={strokeWidth(17)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(17)}
        className={!isBuilt(17) ? 'fill-light-surface-container/40 dark:fill-dark-surface-container/40' : undefined}
      />

      {/* STAGE 4: Side Caps, Pointed Roofs, Grand Spire & Royal Flag (indices 18..23) */}
      {/* 18: Left turret crenellation */}
      <path
        d="M17 82V74H24V78H30V74H36V78H42V74H49V82Z"
        fill={fillStyle(18, '#0284C7')}
        stroke={outlineColor(18)}
        strokeWidth={strokeWidth(18)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(18)}
        className={!isBuilt(18) ? 'fill-light-surface-container/35 dark:fill-dark-surface-container/35' : undefined}
      />

      {/* 19: Right turret crenellation */}
      <path
        d="M131 82V74H138V78H144V74H150V78H156V74H163V82Z"
        fill={fillStyle(19, '#16A34A')}
        stroke={outlineColor(19)}
        strokeWidth={strokeWidth(19)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(19)}
        className={!isBuilt(19) ? 'fill-light-surface-container/35 dark:fill-dark-surface-container/35' : undefined}
      />

      {/* 20: Left conical turret roof */}
      <path
        d="M16 74L33 48L50 74Z"
        fill={fillStyle(20, '#E03E52')}
        stroke={outlineColor(20)}
        strokeWidth={strokeWidth(20)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(20)}
        className={!isBuilt(20) ? 'fill-light-surface-container/30 dark:fill-dark-surface-container/30' : undefined}
      />

      {/* 21: Right conical turret roof */}
      <path
        d="M130 74L147 48L164 74Z"
        fill={fillStyle(21, '#DB2777')}
        stroke={outlineColor(21)}
        strokeWidth={strokeWidth(21)}
        strokeLinejoin="round"
        strokeDasharray={dashArray(21)}
        className={!isBuilt(21) ? 'fill-light-surface-container/30 dark:fill-dark-surface-container/30' : undefined}
      />

      {/* 22: Grand Central Spire Roof */}
      <g>
        <path
          d="M62 48L90 20L118 48Z"
          fill={fillStyle(22, '#6D35D8')}
          stroke={outlineColor(22)}
          strokeWidth={strokeWidth(22)}
          strokeLinejoin="round"
          strokeDasharray={dashArray(22)}
          className={!isBuilt(22) ? 'fill-light-surface-container/30 dark:fill-dark-surface-container/30' : undefined}
        />
        {isBuilt(22) && (
          <circle cx="90" cy="38" r="4" fill="#FFD166" stroke="#1D1A3F" strokeWidth="1.4" />
        )}
      </g>

      {/* 23: Golden Flagpole & Waving Royal Flag */}
      <g>
        <line
          x1="90"
          y1="20"
          x2="90"
          y2="4"
          stroke={outlineColor(23)}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray={dashArray(23)}
        />
        <path
          d="M90 5H112L106 10.5L112 16H90Z"
          fill={fillStyle(23, '#F2A900')}
          stroke={outlineColor(23)}
          strokeWidth={strokeWidth(23)}
          strokeLinejoin="round"
          strokeDasharray={dashArray(23)}
        />
        {isBuilt(23) && (
          <circle cx="90" cy="4" r="2.2" fill="#FFD166" stroke="#1D1A3F" strokeWidth="1.2" />
        )}
      </g>
    </svg>
  );
};
