import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-40 max-w-[calc(100vw-8.5rem)] flex items-center gap-1.5 rounded-xl bg-[#D97706] px-3 py-2 text-xs font-label text-white shadow-lg border-2 border-[#FDE68A]"
    >
      <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
        wifi_off
      </span>
      <span className="truncate">
        Offline Mode
        <span className="hidden sm:inline"> — Levels play from device cache</span>
      </span>
    </div>
  );
};
