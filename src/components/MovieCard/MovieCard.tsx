import type { Movie } from '../../types/movie';
import styles from './MovieCard.module.css';

interface MovieCardProps {
  movie: Movie;
  index: number;
}

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export const MovieCard = ({ movie, index }: MovieCardProps) => {
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const posterUrl = movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null;

  return (
    <article className={styles.card} style={{ animationDelay: `${index * 60}ms` }}>
      <div className={styles.cardInner}>
        {posterUrl ? (
          <img className={styles.poster} src={posterUrl} alt={`${movie.title}`} />
        ) : (
          <div className={styles.posterPlaceholder}>No Poster Available</div>
        )}

        <div className={styles.content}>
          <h2 className={styles.title}>{movie.title}</h2>
          <div className={styles.meta}>
            <span className={styles.rating}>⭐️ {movie.vote_average.toFixed(1)}</span>
            <span>{releaseYear}</span>
          </div>
        </div>
      </div>
    </article>
  );
};
