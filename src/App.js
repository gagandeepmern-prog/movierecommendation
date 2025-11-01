

import React, { useState, useEffect } from "react";
import "./App.css";

function App() 
{
  const [search, setSearch] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const API_KEY = "ff28194f";
  

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`)
      .then((res)  => res.json()) // lauga response json ch lauga
      .then((data) => setMovies(data.Search || [])) //  data array state ch lawaga
      .catch((err) => console.error("Error fetching movies:", err)); // error console ch lawaga
  }, [search]);    

  return (
    <div className="App">
      <h1>  🎬 MOVIE  RECOMMENDATION  APP  </h1>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search for a movie..." className="search-box" />
      
      <div id="movielist">
        {movies.length > 0 ? (
          movies.map((movie) => (   //    data comes within setMovies or then comes in movies so we modify state Movies by map function
            <div id="poster" key={movie.imdbID}>
              <img src={ movie.Poster !== "N/A" ? movie.Poster: "https://via.placeholder.com/180x250?text=No+Image"} alt={movie.Title}/>
              <h4>  {movie.Title}  </h4>
              <p>   {movie.Year}   </p> 
            </div>
          ))
        ) : (
          <p>  No movies found  </p>
        )}
      </div>
    </div>
  );
}


//       K  E  Y    ->     👉 This key helps React identify which items changed, were added, or removed between renders.

// 2️⃣ const [movies, setMovies] = useState([]);
// ✅ Purpose:    To store the list of movies returned by the OMDb API.
//                Initially, it’s an empty array [], meaning — no movies before fetching.

export default App;
