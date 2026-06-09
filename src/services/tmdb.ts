import { env } from "../config/env";

export const fetchMovies = async () => {
  const response = await fetch(`${env.baseUrl}/discover/movie?api_key=${env.apiKey}`)

  console.log('fetching', response)

  if(!response.ok) {
    throw new Error('Failed to fetch movies')
  }

  return response.json()
}