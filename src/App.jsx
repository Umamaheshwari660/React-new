import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDetail from "./components/MovieDetail/MovieDetail";
import Home from "./components/Home/Home";
import Footer from './components/Footer/Footer';
import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
import Header from "./components/Header/Header"; 
import ViewAll from "./components/ViewAll/ViewAll"; 
import "./App.css";

const App = () => {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
           <Route path="/" element={<TrendingMovies />} />
        <Route path="/movies" element={<ViewAll />} /> 

        <Route path="/tv" element={<TVSeries />} />
      </Routes>
        <Footer />
    </Router>
  );
};

// Keep or replace these with real components later
// const Home = () => <div className="page"><h2>Home Page</h2></div>;
const TVSeries = () => (
  <div className="page">
    <div className="banner">
      <h2>TV Series Page</h2>
    </div>
    <div className="search-container">
      <input className="search-input" placeholder="Search TV Series" />
      <button className="search-icon"><FaSearch /></button>
    </div>
  </div>
);

export default App;





