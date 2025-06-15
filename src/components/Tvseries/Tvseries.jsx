import React from "react";
import { FaSearch } from "react-icons/fa";
// import "../ViewAll/ViewAll.css";
import './Tvseries.css'
import MovieList from "../Movielist/Movielist";




const Tvseries = () => {
  return (

    <>
    <div className="page">
      <div className="banner">
        <h2>TVseries</h2>
        <div className="search-container">
          <input className="search-input" placeholder="Search TVseries" />
          <button className="search-icon"><FaSearch /></button>
        </div>
      </div>
    </div>


<MovieList/>
    </>
  );
};

export default Tvseries;
