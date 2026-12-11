import { useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1B1B1D"/>
          <stop offset="55%" stop-color="#382F49"/>
          <stop offset="100%" stop-color="#500B20"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <text x="60" y="730" fill="#FFFFFF" fill-opacity="0.35" font-family="sans-serif" font-size="28" font-weight="700" letter-spacing="6">VYBE EXPERIENCE</text>
    </svg>`
  );

export function SmartImage({
  src,
  alt,
  className = '',
  eager = false,
  fallback = FALLBACK_SVG,
}) {
  const [imgSrc, setImgSrc] = useState(src || fallback);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
        setLoaded(true);
      }}
      className={`object-cover transition-opacity duration-500 ${
        loaded ? 'opacity-100' : 'opacity-80'
      } ${className}`}
    />
  );
}
