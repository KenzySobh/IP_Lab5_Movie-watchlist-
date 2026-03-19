import React, { useState } from 'react';
import '../style/AddMovieForm.css'; // Optional: separate CSS for this component

function AddMovieForm({ addMovie }) {
  // State for form inputs
  const [newMovie, setNewMovie] = useState({
    name: '',
    comment: '',
    rating: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    if (newMovie.name.trim() === '') {
      alert('Please enter a movie name');
      return;
    }

    addMovie(newMovie);

    // Reset form
    setNewMovie({ name: '', comment: '', rating: 0 });
  };

  return (
    <div className="add-movie-form">
      <h3>Add New Movie</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie name"
          value={newMovie.name}
          onChange={(e) => setNewMovie({...newMovie, name: e.target.value})}
          className="form-input"
        />

        <textarea
          placeholder="Your comment (optional)"
          value={newMovie.comment}
          onChange={(e) => setNewMovie({...newMovie, comment: e.target.value})}
          className="form-input"
          rows="3"
        />

        <select
          value={newMovie.rating}
          onChange={(e) => setNewMovie({...newMovie, rating: e.target.value})}
          className="form-input"
        >
          <option value="0">Select rating</option>
          <option value="1">⭐ 1 star</option>
          <option value="2">⭐⭐ 2 stars</option>
          <option value="3">⭐⭐⭐ 3 stars</option>
          <option value="4">⭐⭐⭐⭐ 4 stars</option>
          <option value="5">⭐⭐⭐⭐⭐ 5 stars</option>
        </select>

        <button type="submit" className="btn btn-add">
          Add Movie
        </button>
      </form>
    </div>
  );
}

export default AddMovieForm;