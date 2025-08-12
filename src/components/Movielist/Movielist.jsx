
import React from "react";
import { movies } from "../../data/movies";

import MovieCard from "../MovieCard/MovieCard";
import "./MovieList.css";

const MovieList = () => {
  return (
<>   
 <div className="movie-scroll-container">
      <div className="movie-list">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
    



    </>
  );
};

export default MovieList;

