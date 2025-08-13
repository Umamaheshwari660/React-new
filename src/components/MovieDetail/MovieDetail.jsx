

import React from "react";
import { useParams } from "react-router-dom";
import { movies } from "../../data/movies";
import { topRatedMovies } from "../AllData/data";
import { tvSeries} from "../AllData/data";
import { Popular } from "../AllData/data";
import "./MovieDetail.css";

const MovieDetail = () => {
  const { id } = useParams();

  // Merge all movie arrays into one
  const allMovies = [
    ...movies,
    ...topRatedMovies,
    ...tvSeries,
    ...Popular
  ];

  const movie = allMovies.find((m) => m.id === parseInt(id));

  if (!movie) return <div>Movie not found</div>;

  return (
    <div className="movie-detail">
      <div className="banner">
        <img src={movie.banner} alt={movie.title} className="banner-img" />
        <div className="main-content">
          <div className="left">
            <img src={movie.image} alt={movie.title} className="poster-img" />
          </div>
          <div className="right">
            <h1>{movie.title}</h1>
            <p className="genre">Family • Comedy • Adventure • Fantasy</p>
            <p className="description">{movie.description}</p>
            <h2>Top Casts</h2>
            <div className="casts">
              <p>Jason Momoa</p>
              <p>Jack Black</p>
              <p>Sebastian Eugene Hansen</p>
              <p>Emma Myers</p>
            </div>
          </div>
        </div>
      </div>


       <div className="trailer-with-text">
      <div className="trailer">
        <h2>Trailer</h2>
        <iframe
          width="70%"
          height="500"
          src={`https://www.youtube.com/embed/${movie.youtubeTrailerId}`}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

     
     {/* ✅ 3D Rotating Text */}
    <div className="rotating-text">
    <span>WATCH THE TRAILER</span>
    </div>
    </div>
    </div>

  );
};

export default MovieDetail;









