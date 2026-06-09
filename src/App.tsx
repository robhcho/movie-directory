import { useState, useEffect } from 'react';
import './App.css';
import { fetchMovies } from './services/tmdb';
import type { Movie } from './types/movie';

function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  
  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await fetchMovies()
        setMovies(data.results)
      } catch (error) {
        console.error(error)
      }
    }

    loadMovies()
  }, [])
  
  return (
    <>
      <section className="movie-list">
        {movies.map((movie) => (
          <p key={movie.id}>{movie.title}</p>
        ))}
      </section>
    </>
  );
}

export default App;
