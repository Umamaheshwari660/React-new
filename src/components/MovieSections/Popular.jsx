


import React from "react";
import { Popular as popularData } from "../AllData/data"; // ✅ Renamed the data import
import MovieCard from "../MovieCard/MovieCard";
import "./MovieSections.css";


const Popular = () => {
  return (
   <>

    <div className="popularsection-scroll-container">
    
      {/* <h2 className="popularsection-heading">Popular Movies</h2> */}
      <div className="popularsection-list">
   
        {popularData.map((popular) => (
          <MovieCard key={popular.id} movie={popular} />
        ))}
      </div>
    </div>
   
   </>
  );
};

export default Popular;
