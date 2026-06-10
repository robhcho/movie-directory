import type { Movie } from "../../types/movie"
import styles from './Hero.module.css'

interface HeroProps {
  featuredMovie?: Movie;
}

const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/original/'

export const Hero = ({
  featuredMovie  
}: HeroProps) => {
  const backdropUrl = featuredMovie?.backdrop_path 
    ? `${TMDB_BACKDROP_BASE}${featuredMovie.backdrop_path}`
    : undefined
  
  return (
    <header
      className={styles.hero}
      style={{backgroundImage: backdropUrl 
        ? `linear-gradient(to bottom, rgb(9 9 11 / 20%), rgb(9 9 11 / 97%)), url(${backdropUrl})`
        : undefined
      }}
    >
      <div className={styles.content}>
        <h1 className={styles.eyebrow}>Find your next movie</h1>
        {featuredMovie && (
          <div className={styles.featured}>
            <span className={styles.label}>
              Featured Movie
            </span>
            <h2 className={styles.movieTitle}>
              {featuredMovie.title}
            </h2>
            <p className={styles.overview}>{featuredMovie.overview}</p>
            <div className={styles.movieMeta}>
              <span>
                ⭐️ {featuredMovie.vote_average.toFixed(1)}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}