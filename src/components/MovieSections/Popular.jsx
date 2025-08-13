
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { Popular as popularData } from "../AllData/data"; // ✅ Data import
import MovieCard from "../MovieCard/MovieCard";
import "./MovieSections.css";

const Popular = () => {
  const location = useLocation(); // ✅ Get current route
  const [search, setSearch] = useState("");

  const filteredPopular = popularData.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="popularsection-container">
      {/* ✅ Show banner + search only if on /popular */}
      {location.pathname === "/popular" && (
        <div className="page">
          <div className="banner">
            <h2>Popular Movies</h2>
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search movies"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="search-icon">
                <FaSearch />
              </button>
            </div>
          </div>
        </div>
      )}

         {/* Movie List - Scrollable */}
       <div className="popularsection-scroll-container">
      <div className="popularsection-list">
        {filteredPopular.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
    </div>
  );
};

export default Popular;
