import React, { useState } from 'react';

const ImageWithSkeleton = ({ src, alt, className = '', wrapperClassName = '', onLoad, ...props }) => {
  const [loaded, setLoaded] = useState(false);

  const handleLoad = (e) => {
    setLoaded(true);
    if (onLoad) onLoad(e);
  };

  return (
    <div className={`relative w-full h-full ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        onLoad={handleLoad}
        className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
        {...props}
      />
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true" />
      )}
    </div>
  );
};

export default ImageWithSkeleton;
