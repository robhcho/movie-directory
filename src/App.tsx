import { useState, useEffect } from 'react';
import './App.css';
import { fetchMovies } from './services/tmdb';
import type { Movie } from './types/movie';
import { MovieGrid } from './components/MovieGrid/MovieGrid';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await fetchMovies();
        setMovies(data.results);
        console.log(data);
      } catch (error) {
        setError('Oops, unable to load movies. Please try again later');
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (isLoading) return <p>Loading movies..</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="app">
      <section className="movie-list">
        {movies.length > 0 ? <MovieGrid movies={movies} /> : <p>No movies found.</p>}
      </section>
    </main>
  );
}

export default App;
