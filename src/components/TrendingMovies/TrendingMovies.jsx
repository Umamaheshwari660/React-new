import React from "react";
// import MovieCard from "../MovieCard/MovieCard"; // Adjust path as needed
import "./TrendingMovies.css";

const TrendingMovies = ({ movie }) => {
  return (
    <div className="trending-container">
      {/* Single featured movie card */}
      

      {/* Header below the card */}
      <div className="trending-header">
        <h2>Trending Movies</h2>
        <button className="view-all">View All</button>
      </div>
    </div>
  );
};

export default TrendingMovies;
