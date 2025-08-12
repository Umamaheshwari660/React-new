
import React from "react";
import { tvSeries } from "../AllData/data";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieSections.css";


const TvSeries = () => {
  return (
 <>

    <div className="tvseries-scroll-container">
      {/* <h2 className="tvseries-heading">Top TV Series</h2> */}
      <div className="tvseries-list">
        {tvSeries.map((series) => (
          <MovieCard key={series.id} movie={series} />
        ))}
      </div>
    </div>
 </>
  );
};

export default TvSeries;


