import type { Movie } from '../../types/movie';
import { MovieCard } from '../MovieCard/MovieCard';
import styles from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  viewKey: string;
}

export const MovieGrid = ({ movies, viewKey }: MovieGridProps) => {
  return (
    <section className={styles.grid} aria-label="Movie results">
      {movies.map((movie, idx) => (
        <MovieCard key={`${viewKey}-${movie.id}`} movie={movie} index={idx} />
      ))}
    </section>
  );
};
