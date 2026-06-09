import { useState, useEffect } from 'react';
import './App.css';
import { fetchMovies } from './services/tmdb';
import type { Movie } from './types/movie';
import { MovieCard } from './components/MovieCard/MovieCard';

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
        console.log(data)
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
    <main>
      <section className="movie-list">
        {movies.length > 0 ? (
          movies.map((movie) => 
            <MovieCard 
              key={movie.id}
              movie={movie}
            />
          )
        ) : (
          <p>No movies found.</p>
        )}
      </section>
    </main>
  );
}

export default App;
