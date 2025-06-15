import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDetail from "./components/MovieDetail/MovieDetail";
import Home from "./components/Home/Home";
import Footer from './components/Footer/Footer';
import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
import Header from "./components/Header/Header"; 
import ViewAll from "./components/ViewAll/ViewAll"; 
import "./App.css";
import Tvseries from "./components/TVseries/Tvseries";


const App = () => {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/" element={<TrendingMovies />} /> */}
        <Route path="/movies" element={<ViewAll />} /> 
        <Route path="/tvseries" element={<Tvseries />} /> 

         <Route path="/movie/:id" element={<MovieDetail />} /> {/* Movie detail */}

        {/* <Route path="/movies" element={<TVSeries />} /> */}
      </Routes>

        <Footer />
    </Router>
  );
};



export default App;





