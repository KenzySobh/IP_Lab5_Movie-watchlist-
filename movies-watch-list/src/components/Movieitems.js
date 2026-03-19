import React from 'react';
import RatingEmojis from './RatingEmojis';
import '../style/MovieItem.css';

function MovieItem({ movie, removeMovie }) {
  return (
    <div className="movie-item">
      <div className="movie-header">
        <h4 className="movie-title">{movie.name}</h4>
        <button
          onClick={() => removeMovie(movie.id)}
          className="btn btn-remove"
        >
          Remove
        </button>
      </div>

      <div className="movie-rating">
        <strong>Rating:</strong> <RatingEmojis rating={movie.rating} />
      </div>

      {movie.comment && (
        <div className="movie-comment">
          <strong>Comment:</strong>
          <p className="comment-text">{movie.comment}</p>
        </div>
      )}
    </div>
  );
}

export default MovieItem;