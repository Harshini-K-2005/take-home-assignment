import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data.data))
      .catch((err) => console.error(err));
  }, []);

  // Movie Details Page
  if (selectedMovie) {
    return (
      <div className="container">
        <button onClick={() => setSelectedMovie(null)}>
          Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => (
          <p key={key}>
            <strong>{key}:</strong>{" "}
            {key === "runtime"
              ? `${value} minutes`
              : key === "release_date"
              ? new Date(value).toLocaleDateString()
              : String(value)}
          </p>
        ))}
      </div>
    );
  }

  // Movie List Page
  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => {
              fetch(`/api/movies/${movie.id}`)
                .then((res) => res.json())
                .then((data) => setSelectedMovie(data));
            }}
          >
            <h2>{movie.title}</h2>
            <p>{movie.tagline}</p>
            <p>
              <strong>Rating:</strong> {movie.vote_average}/10
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
