import React from 'react';

// Five stars for a 0–5 rating, rounded to the nearest half star.
const StarRating = ({ rating, className = '' }) => {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  const rounded = Math.round(value * 2) / 2;
  const full = Math.floor(rounded);
  const half = rounded - full === 0.5;

  return (
    <span
      role="img"
      aria-label={`Rated ${value} out of 5`}
      className={`inline-flex gap-0.5 text-gold-500 ${className}`}
    >
      {Array.from({ length: 5 }, (_, i) => {
        let icon = 'far fa-star text-gray-300';
        if (i < full) icon = 'fas fa-star';
        else if (i === full && half) icon = 'fas fa-star-half-alt';
        return <i key={i} aria-hidden="true" className={icon}></i>;
      })}
    </span>
  );
};

export default StarRating;
