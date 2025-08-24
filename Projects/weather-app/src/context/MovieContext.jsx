import React, { createContext, useState } from "react";

// Create Context
export const MovieContext = createContext();

// Provider Component
export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch movies by name
  async function searchMovies(movieName) {
    if (!movieName) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=678319482a6027eba50f9739f692f93d&query=${movieName}`
      );
      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setMovies([]);
    }
    setLoading(false);
  }

  async function addToCart(movie){
    
   setCarts((prev) => {
    const exists = prev.some((item) => item.id === movie.id); // TMDB uses `id`
    return exists ? prev : [...prev, movie];
  });
  }

  async function removeFromCart(id) {
  setCarts((prev) => prev.filter((item) => item.id !== id));
}

  return (
    <MovieContext.Provider value={{ movies, loading, searchMovies, addToCart ,carts ,setCarts , removeFromCart  }}>
      {children}
    </MovieContext.Provider>
  );
};
