import { useState } from 'react';

const PLACEHOLDER = '/images/placeholder.svg';

export default function ProductImage({ src, alt, className = '', width, height }) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER);
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? PLACEHOLDER : imgSrc}
      alt={alt || 'Product'}
      className={className}
      width={width}
      height={height}
      onError={() => {
        if (!failed) {
          setFailed(true);
          setImgSrc(PLACEHOLDER);
        }
      }}
      loading="lazy"
    />
  );
}
