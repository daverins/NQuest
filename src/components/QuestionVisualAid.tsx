import React from 'react';
import type { QuestionVisual } from '../types/quest';

interface QuestionVisualAidProps {
  visual: QuestionVisual;
}

export const QuestionVisualAid: React.FC<QuestionVisualAidProps> = ({ visual }) => {
  if (visual.kind === 'fraction') {
    const { numerator, denominator, label } = visual;
    const radius = 44;
    const cx = 56;
    const cy = 56;
    const slices = Array.from({ length: denominator }).map((_, i) => {
      const startAngle = (i / denominator) * 2 * Math.PI - Math.PI / 2;
      const endAngle = ((i + 1) / denominator) * 2 * Math.PI - Math.PI / 2;
      const x1 = cx + radius * Math.cos(startAngle);
      const y1 = cy + radius * Math.sin(startAngle);
      const x2 = cx + radius * Math.cos(endAngle);
      const y2 = cy + radius * Math.sin(endAngle);
      const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      return { d, shaded: i < numerator };
    });

    return (
      <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center gap-gutter-md">
        <svg className="w-24 h-24 shrink-0" viewBox="0 0 112 112" role="img" aria-label={label ?? `${numerator} of ${denominator} equal slices shaded`}>
          {slices.map((s, idx) => (
            <path
              key={idx}
              d={s.d}
              fill={s.shaded ? '#C2255C' : '#FFFFFF'}
              stroke="#1D1A3F"
              strokeWidth="2.5"
            />
          ))}
        </svg>
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            {label ?? `${denominator} equal slices`}
          </span>
          <span className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {numerator} shaded out of {denominator}
          </span>
        </div>
      </div>
    );
  }

  if (visual.kind === 'clock') {
    const { hours, minutes } = visual;
    const minuteAngle = (minutes / 60) * 360;
    const hourAngle = ((hours % 12) + minutes / 60) * 30;
    return (
      <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center gap-gutter-md">
        <svg className="w-28 h-28 shrink-0" viewBox="0 0 120 120" role="img" aria-label={`Analog clock showing ${hours}:${String(minutes).padStart(2, '0')}`}>
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#1864AB" strokeWidth="4" />
          {Array.from({ length: 12 }).map((_, i) => {
            const num = i + 1;
            const angle = (num / 12) * 2 * Math.PI - Math.PI / 2;
            const tx = 60 + 39 * Math.cos(angle);
            const ty = 60 + 39 * Math.sin(angle) + 4;
            return (
              <text
                key={num}
                x={tx}
                y={ty}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#1D1A3F"
              >
                {num}
              </text>
            );
          })}
          {/* Hour hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="34"
            stroke="#1D1A3F"
            strokeWidth="4.5"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 60 60)`}
          />
          {/* Minute hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="20"
            stroke="#1864AB"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 60 60)`}
          />
          <circle cx="60" cy="60" r="4" fill="#F2A900" stroke="#1D1A3F" strokeWidth="1.5" />
        </svg>
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Short hand = Hours
          </span>
          <span className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Long blue hand = Minutes
          </span>
        </div>
      </div>
    );
  }

  if (visual.kind === 'array') {
    const { rows, cols, label } = visual;
    return (
      <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center gap-gutter-md">
        <div
          className="flex flex-col gap-1.5 p-2 rounded-md bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline"
          role="img"
          aria-label={label ?? `${rows} rows of ${cols}`}
        >
          {Array.from({ length: rows }).map((_, r) => (
            <div key={r} className="flex items-center gap-1.5">
              {Array.from({ length: cols }).map((__, c) => (
                <span
                  key={c}
                  className="w-4 h-4 rounded-full bg-land-times border border-light-on-surface/20 inline-block"
                />
              ))}
            </div>
          ))}
        </div>
        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
          {label ?? `${rows} rows × ${cols} in each row`}
        </span>
      </div>
    );
  }

  if (visual.kind === 'naira') {
    const noteStyles: Record<number, string> = {
      20: 'bg-land-times text-on-success',
      50: 'bg-land-plus text-on-success',
      100: 'bg-land-fraction text-on-success',
      200: 'bg-land-number text-on-success',
      500: 'bg-land-naira text-on-success',
      1000: 'bg-land-sharing text-on-success',
    };
    return (
      <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center gap-gutter-sm">
        {visual.notes.map((val, idx) => (
          <div
            key={idx}
            className={`px-3 py-2 rounded-sm border-2 border-light-on-surface/25 font-headline text-headline-md tabular-nums ${
              noteStyles[val] ?? 'bg-land-naira text-on-success'
            }`}
          >
            ₦{val}
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === 'barchart') {
    const maxVal = Math.max(...visual.bars.map((b) => b.value), 1);
    const barColors = ['bg-land-number', 'bg-land-plus', 'bg-land-times', 'bg-land-shape'];
    return (
      <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-col gap-2">
        {visual.bars.map((bar, idx) => (
          <div key={bar.label} className="flex items-center gap-gutter-sm">
            <span className="w-20 sm:w-24 font-label text-sm sm:text-label-md text-light-on-surface dark:text-dark-on-surface shrink-0 truncate">
              {bar.label}
            </span>
            <div className="flex-1 h-6 rounded-sm bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline overflow-hidden">
              <div
                className={`h-full ${barColors[idx % barColors.length]} rounded-sm`}
                style={{ width: `${(bar.value / maxVal) * 100}%` }}
              />
            </div>
            <span className="w-7 text-right font-headline text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums shrink-0">
              {bar.value}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === 'shape') {
    const polygonPoints = (sides: number, r = 42) =>
      Array.from({ length: sides })
        .map((_, i) => {
          const angle = (i / sides) * 2 * Math.PI - Math.PI / 2;
          return `${(56 + r * Math.cos(angle)).toFixed(1)},${(56 + r * Math.sin(angle)).toFixed(1)}`;
        })
        .join(' ');

    return (
      <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center gap-gutter-md">
        <svg className="w-24 h-24 shrink-0" viewBox="0 0 112 112" role="img" aria-label={`2D ${visual.shape} diagram`}>
          {visual.shape === 'circle' && (
            <circle cx="56" cy="56" r="42" fill="#EFE7FD" stroke="#9C36B5" strokeWidth="4" />
          )}
          {visual.shape === 'square' && (
            <rect x="18" y="18" width="76" height="76" fill="#EFE7FD" stroke="#9C36B5" strokeWidth="4" />
          )}
          {visual.shape === 'triangle' && (
            <polygon points={polygonPoints(3)} fill="#EFE7FD" stroke="#9C36B5" strokeWidth="4" />
          )}
          {visual.shape === 'pentagon' && (
            <polygon points={polygonPoints(5)} fill="#EFE7FD" stroke="#9C36B5" strokeWidth="4" />
          )}
          {visual.shape === 'hexagon' && (
            <polygon points={polygonPoints(6)} fill="#EFE7FD" stroke="#9C36B5" strokeWidth="4" />
          )}
          {visual.shape === 'octagon' && (
            <polygon points={polygonPoints(8)} fill="#EFE7FD" stroke="#9C36B5" strokeWidth="4" />
          )}
          {visual.showSymmetry && (
            <line
              x1="56"
              y1="8"
              x2="56"
              y2="104"
              stroke="#F2A900"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}
        </svg>
        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
          Count the sides carefully!
        </span>
      </div>
    );
  }

  return null;
};
