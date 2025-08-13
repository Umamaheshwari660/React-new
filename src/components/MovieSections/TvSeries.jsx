
// import React, { useState } from "react";
// import { FaSearch } from "react-icons/fa";
// import { useLocation } from "react-router-dom";
// import { tvSeries } from "../AllData/data";
// import MovieCard from "../MovieCard/MovieCard";
// import "./MovieSections.css";

// const TvSeries = () => {
//   const location = useLocation(); // ✅ Get current route
//   const [search, setSearch] = useState("");

//   const filteredSeries = tvSeries.filter((series) =>
//     series.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="tvseries-container">
//       {/* ✅ Show banner + search only if on /tvseries */}
//       {location.pathname === "/tvseries" && (
//         <div className="page">
//           <div className="banner">
//             <h2>Top TV Series</h2>
//             <div className="search-container">
//               <input
//                 type="text"
//                 className="search-input"
//                 placeholder="Search TV Series"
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

//       {/* TV Series List */}
//       <div className="tvseries-list">
//         {filteredSeries.map((series) => (
//           <MovieCard key={series.id} movie={series} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TvSeries;



import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { tvSeries } from "../AllData/data";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieSections.css";

const TvSeries = () => {
  const location = useLocation();
  const [search, setSearch] = useState("");

  const filteredSeries = tvSeries.filter((series) =>
    series.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tvseries-container">
      {/* ✅ Show banner + search only if on /tvseries */}
      {location.pathname === "/tvseries" && (
        <div className="page">
          <div className="banner">
            <h2>Top TV Series</h2>
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search TV Series"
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

      {/* TV Series List - Scrollable */}
      <div className="tvseries-scroll-container">
        <div className="tvseries-list">
          {filteredSeries.map((series) => (
            <MovieCard key={series.id} movie={series} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TvSeries;
