import React, { useState } from 'react';
import AddMovieForm from './components/AddMovieForm';
import MovieList from './components/MovieList';
import './App.css';

function App() {
  // State for movies list
  const [movies, setMovies] = useState([]);

  // Add movie function
  const addMovie = (newMovie) => {
    setMovies([
      ...movies,
      {
        id: Date.now(), // unique id
        ...newMovie,
        rating: Number(newMovie.rating)
      }
    ]);
  };

  // Remove movie function
  const removeMovie = (id) => {
    setMovies(movies.filter(movie => movie.id !== id));
  };

  return (
    <div className="app-container">
      <h1>🎬 Movies Watch List</h1>

      <AddMovieForm addMovie={addMovie} />

      <MovieList
        movies={movies}
        removeMovie={removeMovie}
      />
    </div>
  );
}

export default App;