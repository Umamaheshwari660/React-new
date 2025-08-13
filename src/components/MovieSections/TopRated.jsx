
// import React, { useState } from "react";
// import { FaSearch } from "react-icons/fa";
// import { useLocation } from "react-router-dom";
// import "./MovieSections.css";
// import { topRatedMovies } from "../AllData/data";
// import MovieCard from "../MovieCard/MovieCard";

// const TopRated = () => {
//   const location = useLocation(); // ✅ Get current route
//   const [search, setSearch] = useState("");

//   const filteredMovies = topRatedMovies.filter((movie) =>
//     movie.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="toprated-container">
//       {/* ✅ Show banner + search only if on /toprated */}
//       {location.pathname === "/toprated" && (
//         <div className="page">
//           <div className="banner">
//             <h2>Top Rated Movies</h2>
//             <div className="search-container">
//               <input
//                 type="text"
//                 className="search-input"
//                 placeholder="Search movies"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//               />
//               <button className="search-icon">
//                 <FaSearch />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Movie List */}
//       <div className="toprated-movie-list">
//         {filteredMovies.map((movie) => (
//           <MovieCard key={movie.id} movie={movie} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TopRated;



import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import "./MovieSections.css";
import { topRatedMovies } from "../AllData/data";
import MovieCard from "../MovieCard/MovieCard";

const TopRated = () => {
  const location = useLocation(); // ✅ Get current route
  const [search, setSearch] = useState("");

  const filteredMovies = topRatedMovies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="toprated-container">
      {/* ✅ Show banner + search only if on /toprated */}
      {location.pathname === "/toprated" && (
        <div className="page">
          <div className="banner">
            <h2>Top Rated Movies</h2>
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
      <div className="toprated-scroll-container">
        <div className="toprated-movie-list">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopRated;
