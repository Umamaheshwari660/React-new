// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./MovieCard.css";

// const MovieCard = ({ movie }) => {
//   const navigate = useNavigate();

//   return (

    
//     <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
//         {/* <img src="movie.jpg" alt="Movie Title" /> */}
//       <img src={movie.image} alt={movie.title} />
//       <div className="overlay">
//         <i className="fab fa-youtube"></i>
//       </div>   
//        <div className="overlay-title">{movie.title}</div>
//     </div>
 
//   );
// };


// export default MovieCard;





import React from "react";
import { useNavigate } from "react-router-dom";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <div className="image-wrapper">
        <img src={movie.image} alt={movie.title} />
        <div className="overlay">
          <i className="fab fa-youtube"></i>
        </div>
      </div>
      <div className="overlay-title">{movie.title}</div>
    </div>
  );
};

export default MovieCard;















// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./MovieCard.css";

// const MovieCard = ({ movie }) => {
//   const navigate = useNavigate();

//   const handleClick = () => {
//     if (movie?.id) {
//       navigate(`/movie/${movie.id}`);
//     } else {
//       console.warn("Invalid movie id:", movie);
//     }
//   };

//   return (
//     <div className="movie-card" onClick={handleClick}>
//       <div className="image-wrapper">
//         <img src={movie.image} alt={movie.title} />
//         <div className="overlay">
//           <i className="fab fa-youtube"></i>
//         </div>
//       </div>
//       <div className="overlay-title">{movie.title}</div>
//     </div>
//   );
// };

// export default MovieCard;



