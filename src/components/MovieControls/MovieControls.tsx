import { GENRE_OPTIONS, SORT_OPTIONS } from '../../constants/moviesOptions';
import styles from './MovieControls.module.css';

interface MovieControlsProps {
  selectedGenre: string;
  selectedSort: string;
  onGenreChange: (genreId: string) => void;
  onSortChange: (sortBy: string) => void;
  isLoading: boolean;
}

export const MovieControls = ({
  selectedGenre,
  selectedSort,
  onGenreChange,
  onSortChange,
  isLoading,
}: MovieControlsProps) => {
  return (
    <section className={styles.controls} aria-label="Movie filters and sorting">
      {isLoading && <span className={styles.loader} aria-label="Loading movies" />}
      <div className={styles.controlGroup}>
        <div className={styles.selectWrapper}>
          <select
            value={selectedGenre}
            className={styles.select}
            onChange={(e) => onGenreChange(e.target.value)}
          >
            <option value="">All Genres</option>
            {GENRE_OPTIONS.map((genre) => (
              <option key={genre.value} value={genre.value}>
                {genre.label}
              </option>
            ))}
          </select>

        </div>

        <div className={styles.selectWrapper}>
          <select
            value={selectedSort}
            className={styles.select}
            onChange={(e) => onSortChange(e.target.value)}
          >
            {SORT_OPTIONS.map((sort) => (
              <option key={sort.value} value={sort.value}>
                {sort.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};
