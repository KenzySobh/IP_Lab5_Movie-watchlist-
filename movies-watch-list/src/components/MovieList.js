import React from 'react';
import MovieItem from './Movieitems.js';
import '../style/MovieList.css';

function MovieList({ movies, removeMovie }) {
  return (
    <div className="movie-list">
      <h3>My Movies ({movies.length})</h3>

      {movies.length === 0 ? (
        <p className="empty-message">No movies added yet. Add your first movie!</p>
      ) : (
        movies.map(movie => (
          <MovieItem
            key={movie.id}
            movie={movie}
            removeMovie={removeMovie}
          />
        ))
      )}
    </div>
  );
}

export default MovieList;