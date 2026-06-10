import './App.css';
import { MovieGrid } from './components/MovieGrid/MovieGrid';
import { MovieControls } from './components/MovieControls/MovieControls';
import { Hero } from './components/Hero/Hero';
import { useMovies } from './hooks/useMovies';

function App() {
  const {
    movies,
    featuredMovie,
    selectedGenre,
    selectedSort,
    isLoading,
    error,
    viewKey,
    setSelectedGenre,
    setSelectedSort,
  } = useMovies();

  if (error) return <p>{error}</p>;

  return (
    <main className="app">
      <Hero featuredMovie={featuredMovie} />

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
