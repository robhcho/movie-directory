import { useState, useEffect } from 'react';
import './App.css';
import { fetchMovies } from './services/tmdb';
import type { Movie } from './types/movie';
import { MovieGrid } from './components/MovieGrid/MovieGrid';
import { genreOptions } from './constants/moviesOptions';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedGenre, setSelectedGenre] = useState('')
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await fetchMovies({genreId: selectedGenre});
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
  }, [selectedGenre]);

  if (isLoading) return <p>Loading movies..</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="app">
      <div>
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          {genreOptions.map((genre) => (
            <option key={genre.label} value={genre.value}>
              {genre.label}
            </option>
          ))}
        </select>
      </div>
      <section className="movie-list">
        {movies.length > 0 ? <MovieGrid movies={movies} /> : <p>No movies found.</p>}
      </section>
    </main>
  );
}

export default App;
