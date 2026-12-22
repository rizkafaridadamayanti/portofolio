import React, { useState } from 'react';
import { PROFILE_PHOTO, PERSONAL_INFO } from '../data/profile';

interface ProfileImageProps {
  className?: string;
  rounded?: string;
  alt?: string;
}

/**
 * Menampilkan foto pribadi Rizka dari public/assets/rizka.webp.
 * Bila file belum tersedia (404 / gagal load), otomatis menampilkan
 * avatar inisial "RFD" pada blok biru gelap.
 */
export const ProfileImage: React.FC<ProfileImageProps> = ({
  className = '',
  rounded = '',
  alt = `Foto ${PERSONAL_INFO.name}`,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${rounded} ${className}`}
        style={{ background: 'linear-gradient(135deg, #1f6feb 0%, #0d419d 70%, #0a2d6e 100%)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,.16) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />
        <span className="relative font-heading font-bold text-white tracking-[-0.04em] text-[clamp(2rem,7vw,4rem)]">
          {PERSONAL_INFO.initials}
        </span>
      </div>
    );
  }

  return (
    <img
      src={PROFILE_PHOTO}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${rounded} ${className}`}
    />
  );
};
