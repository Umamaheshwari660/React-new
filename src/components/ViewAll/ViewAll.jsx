import React from "react";
import { FaSearch } from "react-icons/fa";
import "./ViewAll.css";
import MovieList from "../Movielist/Movielist";



const ViewAll = () => {
  return (

    <>
    <div className="page">
      <div className="banner">
        <h2>Movies</h2>
        <div className="search-container">
          <input className="search-input" placeholder="Search movies" />
          <button className="search-icon"><FaSearch /></button>
        </div>
      </div>
    </div>
<MovieList/>


    </>

  );
};

export default ViewAll;


