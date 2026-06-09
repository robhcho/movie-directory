import { useState, useEffect } from 'react';
import './App.css';
import { fetchMovies } from './services/tmdb';
import type { Movie } from './types/movie';
import { MovieGrid } from './components/MovieGrid/MovieGrid';
import { MovieControls } from './components/MovieControls/MovieControls';
import { Hero } from './components/Hero/Hero';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedSort, setSelectedSort] = useState('popularity.desc');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const viewKey = `${selectedGenre}-${selectedSort}`;
  const featuredMove = movies[0];

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await fetchMovies({
          genreId: selectedGenre,
          sortBy: selectedSort,
        });
        setMovies(data.results);
      } catch (error) {
        setError('Oops, unable to load movies. Please try again later');
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();
  }, [selectedGenre, selectedSort]);

  if (error) return <p>{error}</p>;

  return (
    <main className="app">
      <Hero featuredMovie={featuredMove} />

      <MovieControls
        selectedGenre={selectedGenre}
        selectedSort={selectedSort}
        onGenreChange={setSelectedGenre}
        onSortChange={setSelectedSort}
        isLoading={isLoading}
      />
      <section className="movie-list">
        {movies.length > 0 ? (
          <div className={isLoading ? 'movie-results is-updating' : 'movie-results'}>
            <MovieGrid movies={movies} viewKey={viewKey} />
          </div>
        ) : isLoading ? (
          <div className="loader" aria-label="Loading movies" />
        ) : (
          <p>No movies found.</p>
        )}
      </section>
    </main>
  );
}

export default App;
