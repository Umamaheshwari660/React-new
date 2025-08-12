


import React from "react";
import "./MovieSections.css"; // ✅ Same as TrendingMovies.css equivalent
import { topRatedMovies } from "../AllData/data"; // ✅ Correct import
import MovieCard from "../MovieCard/MovieCard";

const TopRated = () => {
  return (
    <div className="toprated-container">
      <div className="toprated-header">
        {/* <h2>Top Rated Movies</h2> */}
        {/* <button className="view-all">View All</button> */}
      </div>

      <div className="toprated-movie-list">
        {topRatedMovies.map((topRatedMovies) => (
          <MovieCard key={topRatedMovies.id} movie={topRatedMovies} />
        ))}
      </div>
    </div>
  );
};

export default TopRated;

