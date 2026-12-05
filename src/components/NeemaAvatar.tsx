import React, { useState } from 'react';

interface NeemaAvatarProps {
  className?: string;
}

export const NeemaAvatar: React.FC<NeemaAvatarProps> = ({
  className = 'w-20 h-20 rounded-full object-cover border-2 border-light-primary dark:border-dark-primary shrink-0',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        role="img"
        aria-label="Neema avatar in her rainbow dress"
        className={`${className} bg-light-primary-container dark:bg-dark-primary-container flex items-center justify-center`}
      >
        <span className="font-display text-headline-lg text-light-primary dark:text-dark-primary">
          N
        </span>
      </div>
    );
  }

  return (
    <img
      src="/assets/aistudio/Neema_Tube_PBG_03d62d70.png"
      alt="Neema avatar in her rainbow dress"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={className}
    />
  );
};
