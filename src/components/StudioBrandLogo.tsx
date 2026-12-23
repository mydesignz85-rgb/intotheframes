import { useState } from 'react';
import { Film } from 'lucide-react';
import { STUDIO_LOGO_URL } from '../data/studioData';

interface StudioBrandLogoProps {
  size?: 'sm' | 'md';
}

export function StudioBrandLogo({ size = 'md' }: StudioBrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  if (failed) {
    return (
      <span
        className={`${dim} rounded-md border border-outline-variant/70 bg-surface-lowest text-primary inline-flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <Film className="w-5 h-5" />
      </span>
    );
  }

  return (
    <img
      src={STUDIO_LOGO_URL}
      alt="Into the Frames Camera Logo"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${dim} rounded-md object-cover border border-outline-variant/70 bg-white shrink-0`}
    />
  );
}
