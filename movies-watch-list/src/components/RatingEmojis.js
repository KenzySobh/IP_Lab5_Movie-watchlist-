import React from 'react';

function RatingEmojis({ rating }) {
  // Function to display rating as emojis
  const renderRatingEmojis = (rating) => {
    return '⭐'.repeat(rating);
  };

  return (
    <span className="rating-emojis">
      {renderRatingEmojis(rating)}
      {rating === 0 && 'No rating yet'}
    </span>
  );
}

export default RatingEmojis;