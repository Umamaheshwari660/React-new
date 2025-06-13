// import React from "react";
// import Slideshow from "../Slideshow/Slideshow";
// import Movielist from "../Movielist/Movielist";
// // import TrendingMovies from "../TrendingMovies/TrendingMovies";
// // import TrendingMovies from "../TrendingMovies/TrendingMovies";
// // import MovieList from "../MovieCard/MovieCard";
// // import Footer from "../Footer/Footer"
// // import Footer from '../Footer/Footer';

// const Home = () => {
//   return (
//     <>
//       <Slideshow />
//       {/* <TrendingMovies/> */}
//       <Movielist />
//       {/* <Footer /> */}
//     </>
//   );
// };

// export default Home;



import React from "react";
import { useNavigate } from "react-router-dom";
import Slideshow from "../Slideshow/Slideshow";
import MovieCard from "../MovieCard/MovieCard"; // Import your MovieCard
import Movielist from "../Movielist/Movielist";
import "./Home.css"; // optional for styling

const Home = () => {
  const navigate = useNavigate();

  const featuredMovie = {
    id: 1,
    // image: "https://example.com/movie1.jpg",
    title: "Example Movie"
  };

  return (
    <>
      <Slideshow />

        <div className="trending-header1">
          <h2>Trending Movies</h2>
          <button className="view-all" onClick={() => navigate("/movies")}>
            View All
          </button>
        </div>
     

      <Movielist />

        <div className="trending-header2">
          <h2>Top rated movies</h2>
          <button className="view-all" onClick={() => navigate("/movies")}>
            View All
          </button>
        </div>

  <Movielist />

        <div className="trending-header3">
          <h2>Trending series</h2>
          <button className="view-all" onClick={() => navigate("/movies")}>
            View All
          </button>
        </div>

  <Movielist />

        <div className="trending-header4">
          <h2>Top rated series</h2>
          <button className="view-all" onClick={() => navigate("/movies")}>
            View All
          </button>
        </div>

  <Movielist />


    </>
  );
};

export default Home;
