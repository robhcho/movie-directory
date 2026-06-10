import { useEffect, useState } from 'react';
import { fetchMovies } from '../services/tmdb';
import type { Movie } from '../types/movie';

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedSort, setSelectedSort] = useState('popularity.desc');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const viewKey = `${selectedGenre}-${selectedSort}`;
  const featuredMovie = movies[0];

  return {
    movies,
    featuredMovie,
    selectedGenre,
    selectedSort,
    isLoading,
    error,
    viewKey,
    setSelectedGenre,
    setSelectedSort,
  };
};
