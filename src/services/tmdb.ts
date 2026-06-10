import { env } from '../config/env';
import type { DiscoverMoviesResponse } from '../types/movie';

interface FetchMoviesOptions {
  genreId?: string;
  sortBy?: string;
}

export const fetchMovies = async ({
  genreId,
  sortBy = 'popularity.desc',
}: FetchMoviesOptions = {}): Promise<DiscoverMoviesResponse> => {
  const params = new URLSearchParams({
    api_key: env.apiKey,
    sort_by: sortBy,
  });

  if (genreId) params.set('with_genres', genreId);

  const response = await fetch(`${env.baseUrl}/discover/movie?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Failed to fetch movies');
  }

  return response.json();
};
