import React from 'react';

export default function PortraitFrame({
  src,
  alt,
  className = 'w-full h-full object-cover',
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
    />
  );
}
