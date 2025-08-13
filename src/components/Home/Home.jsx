
import React from "react";
import { useNavigate } from "react-router-dom";
import Slideshow from "../Slideshow/Slideshow";
import Movielist from "../Movielist/Movielist";
import TopRated from "../MovieSections/TopRated";
import TvSeries from "../MovieSections/TvSeries";
import Popular from "../MovieSections/Popular";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <Slideshow />

      {/* Trending Movies Section */}
      <div className="trending-header1">
        <h2>Trending Movies</h2>
        <button className="view-all" onClick={() => navigate("/movies")}>
          View All
        </button>
      </div>
      <Movielist />

      {/* Top Rated Movies Section */}
      <div className="trending-header2">
        <h2>Top Rated Movies</h2>
        <button className="view-all" onClick={() => navigate("/toprated")}>
          View All
        </button>
      </div>
      <TopRated />
      

      {/* TV Series Section */}
      <div className="trending-header2">
        <h2>TV Series</h2>
        <button className="view-all" onClick={() => navigate("/tvseries")}>
          View All
        </button>
      </div>
      <TvSeries />

      {/* Popular Section */}
      <div className="trending-header2">
        <h2>Popular books</h2>
        <button className="view-all" onClick={() => navigate("/popular")}>
          View All
        </button>
      </div>
      <Popular />
    </>
  );
};

export default Home;
