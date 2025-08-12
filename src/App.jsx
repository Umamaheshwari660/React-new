

import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from './components/Home/Home'
import MovieDetail from "./components/MovieDetail/MovieDetail";
import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
import ViewAll from "./components/ViewAll/ViewAll"
import TvSeries from "./components/MovieSections/TvSeries";
import TopRated from "./components/MovieSections/TopRated";



import "./App.css";
import  Popular  from "./components/MovieSections/Popular";

// import { Popular } from "./components/MovieSections/data";

const App = () => {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
  }, []);

  return (
    
    <Router>
      <Header currentTheme={theme} onThemeChange={setTheme} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<ViewAll />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/trending" element={<TrendingMovies />} />
        {/* <Route path="/movie/:id" element={<MovieDetails />} /> */}
        <Route path="/tvseries" element={<TvSeries />} />
        <Route path="/toprated" element={<TopRated />} />
        <Route path="/popular" element={<Popular/>}/>
      </Routes>

      <Footer />
    </Router>
    
  );
};

export default App;


