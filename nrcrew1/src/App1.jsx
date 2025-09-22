import React, { useState, useEffect } from "react";

// ⚠️ Replace with your real OMDb API key
const API_URL = "https://www.omdbapi.com/?apikey=YOUR_API_KEY";

function App1() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem("favorites"));
    if (savedFavs) {
      setFavorites(savedFavs);
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Fetch movies
  const searchMovies = async (title) => {
    if (!title) return; // prevent empty search
    try {
      const res = await fetch(`${API_URL}&s=${title}`);
      const data = await res.json();

      console.log("API Data:", data);

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]); // clear results if no movies found
        console.error("API Error:", data.Error);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  // Add to favorites
  const addToFavorites = (movie) => {
    if (!favorites.some((fav) => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  // Remove from favorites
  const removeFromFavorites = (id) => {
    setFavorites(favorites.filter((movie) => movie.imdbID !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎬 Movie Search App</h1>

      {/* Search Input */}
      <div>
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "10px", width: "300px" }}
        />
        <button
          onClick={() => searchMovies(searchTerm)}
          style={{ marginLeft: "10px", padding: "10px" }}
        >
          Search
        </button>
      </div>

      {/* Movies Results */}
      <h2 style={{ marginTop: "20px" }}>Results</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {Array.isArray(movies) && movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.imdbID}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                width: "200px",
                textAlign: "center",
              }}
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/150"
                }
                alt={movie.Title}
                style={{ width: "100%", borderRadius: "4px" }}
              />
              <h4>{movie.Title}</h4>
              <p>{movie.Year}</p>
              <button onClick={() => addToFavorites(movie)}>
                ⭐ Add to Favourites
              </button>
            </div>
          ))
        ) : (
          <p>No movies found. Try searching for something else.</p>
        )}
      </div>

      {/* Favourites Section */}
      <h2 style={{ marginTop: "20px" }}>My Favourites</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {Array.isArray(favorites) && favorites.length > 0 ? (
          favorites.map((movie) => (
            <div
              key={movie.imdbID}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                width: "200px",
                textAlign: "center",
              }}
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/150"
                }
                alt={movie.Title}
                style={{ width: "100%", borderRadius: "4px" }}
              />
              <h4>{movie.Title}</h4>
              <p>{movie.Year}</p>
              <button onClick={() => removeFromFavorites(movie.imdbID)}>
                 Remove
              </button>
            </div>
          ))
        ) : (
          <p>No favourites yet. Add some movies!</p>
        )}
      </div>
    </div>
  );
}

export default App1;
