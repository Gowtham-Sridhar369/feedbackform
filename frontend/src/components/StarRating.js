import React from 'react';

const StarRating = ({ rating, onChange }) => {
  return (
    <div>
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          style={{ cursor: 'pointer', color: star <= rating ? '#ffc107' : '#e4e5e9', fontSize: '24px' }}
          onClick={() => onChange(star)}
          role="button"
          aria-label={`${star} star`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
