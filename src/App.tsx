import { useState, useEffect } from 'react';
import './App.css';
import { fetchMovies } from './services/tmdb';

function App() {  
  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await fetchMovies()
        console.log(data)
      } catch (error) {
        console.error(error)
      }
    }

    loadMovies()
  }, [])
  
  return (
    <>
      
    </>
  );
}

export default App;
