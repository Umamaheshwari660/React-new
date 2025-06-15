// import React, { useState, useEffect } from "react";
// import "./Slideshow.css"; // You'll add styles here




// const images = [
//   {
//     src: "https://i.ytimg.com/vi/0gMJTCuR60U/maxresdefault.jpg",
//     title: "ISHQ",
//     trailerUrl: 'https://www.youtube.com/embed/_eoiB7wq3Kg',
//     posterImage: 'https://images.filmibeat.com/ph-big/2011/12/ishq_13250487818.jpg',
//   },
//   {
//     src: "https://wallpaperaccess.com/full/2784972.jpg",
//     title: "IDDARAMMAYILATHO",
//     trailerUrl: 'https://www.youtube.com/embed/b3Ya6RdGZGc',
//      posterImage: 'http://4.bp.blogspot.com/-YkUZtkU76UQ/UX5dOFSPfQI/AAAAAAAAZv8/lucxgVzoa8w/s1600/Iddarammayilatho+Movie+Audio+Released+Special+Wallpapers+12.jpg',
//   },
//   {
//     src: "https://wallpapercave.com/wp/wp2929413.jpg",
//     title: "PANDAGA CHESKO",
//     trailerUrl: 'https://www.youtube.com/embed/WlhuYvrE3vA',
//     posterImage: 'https://www.chitramala.in/wp-content/uploads/2015/05/Ram-Pandaga-Chesko-Movie-Censor.jpg',
//   },
//    {
//     src: "https://static.moviecrow.com/gallery/20150728/68658-Anushka-Shetty-in-Rudhramadevi-Stills-Images-Photos-Telugu-Movie-2015-Onlookers-Media-12.jpg",
//     title: "RUDGRAMADEVI",
//     trailerUrl: 'https://www.youtube.com/embed/Fc0QmDnNy3U',
//      posterImage: 'http://www.idlebrain.com/images5/still-rudramadevi3.jpg',
    
//   },
//    {
//     src: "https://data1.ibtimes.co.in/en/full/723431/sye-raa-narasimha-reddy.jpg?h=450&l=50&t=40",
//     title: "SYE RAA NARASIMHA REDDY",
//     trailerUrl: 'https://www.youtube.com/embed/KyhrrdpA2YA',
//     posterImage: 'https://www.filmibeat.com/fanimg/movie/16347/sye-raa-narasimha-reddy-photos-images-66127.jpeg',
//   },
// ];

// const Slideshow = () => {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {

//     const interval = setInterval(() => {
//       setIndex((prevIndex) => (prevIndex + 1) % images.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="slideshow">
//       <img src={images[index].src} alt={images[index].title} />
//       <div className="caption">{images[index].title}</div>
//     </div>
//   );
// };

// export default Slideshow;









// const HeroSection = ({ movie, onWatchTrailer }) => (
//   <section className="hero-section" style={{ backgroundImage: `url(${movie.backgroundImage})` }}>
//     <div className="hero-overlay"></div>
//     <div className="hero-content-container">
//       <div className="hero-text-content">
//         <h1 className="hero-title">{movie.title}</h1>
//         <p className="hero-description">{movie.description}</p>
//         <div className="hero-button-group">
//           <Button text="Watch trailer" onClick={() => onWatchTrailer(movie.trailerUrl)} />
//           <Button text="Watch now" type="primary" onClick={() => alert("Now playing!")} />
//         </div>
//       </div>
//       <div className="hero-poster-container">
//         <img
//           src={movie.posterImage}
//           alt={`${movie.title} Poster`}
//           className="hero-poster-image"
//         />
//       </div>
//     </div>
//   </section>
// );




//  {trailerUrl && (
//           <div className="trailer-modal" onClick={() => setTrailerUrl(null)}>
//             <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
//               <iframe
//                 width="800"
//                 height="450"
//                 src={trailerUrl}
//                 title="YouTube Trailer"
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               />
//               <button className="close-button" onClick={() => setTrailerUrl(null)}>×</button>
//             </div>
//           </div>
//         )}









// import React, { useState, useEffect } from "react";
// import "./Slideshow.css";

// const images = [
//   {
//     src: "https://i.ytimg.com/vi/0gMJTCuR60U/maxresdefault.jpg",
//     title: "ISHQ",
//     trailerUrl: 'https://www.youtube.com/embed/_eoiB7wq3Kg',
//     posterImage: 'https://images.filmibeat.com/ph-big/2011/12/ishq_13250487818.jpg',
//     description: "A romantic thriller starring Nithiin and Nithya Menen.",
//   },
//   {
//     src: "https://wallpaperaccess.com/full/2784972.jpg",
//     title: "IDDARAMMAYILATHO",
//     trailerUrl: 'https://www.youtube.com/embed/b3Ya6RdGZGc',
//     posterImage: 'http://4.bp.blogspot.com/-YkUZtkU76UQ/UX5dOFSPfQI/AAAAAAAAZv8/lucxgVzoa8w/s1600/Iddarammayilatho+Movie+Audio+Released+Special+Wallpapers+12.jpg',
//     description: "A stylish romantic entertainer directed by Puri Jagannadh.",
//   },
//   {
//     src: "https://wallpapercave.com/wp/wp2929413.jpg",
//     title: "PANDAGA CHESKO",
//     trailerUrl: 'https://www.youtube.com/embed/WlhuYvrE3vA',
//     posterImage: 'https://www.chitramala.in/wp-content/uploads/2015/05/Ram-Pandaga-Chesko-Movie-Censor.jpg',
//     description: "A comedy-drama film starring Ram Pothineni.",
//   },
//   {
//     src: "https://static.moviecrow.com/gallery/20150728/68658-Anushka-Shetty-in-Rudhramadevi-Stills-Images-Photos-Telugu-Movie-2015-Onlookers-Media-12.jpg",
//     title: "RUDGRAMADEVI",
//     trailerUrl: 'https://www.youtube.com/embed/Fc0QmDnNy3U',
//     posterImage: 'http://www.idlebrain.com/images5/still-rudramadevi3.jpg',
//     description: "An epic historical film featuring Anushka Shetty as Queen Rudrama Devi.",
//   },
//   {
//     src: "https://data1.ibtimes.co.in/en/full/723431/sye-raa-narasimha-reddy.jpg?h=450&l=50&t=40",
//     title: "SYE RAA NARASIMHA REDDY",
//     trailerUrl: 'https://www.youtube.com/embed/KyhrrdpA2YA',
//     posterImage: 'https://www.filmibeat.com/fanimg/movie/16347/sye-raa-narasimha-reddy-photos-images-66127.jpeg',
//     description: "A patriotic biopic of freedom fighter Uyyalawada Narasimha Reddy.",
//   },
// ];

// const Slideshow = () => {
//   const [index, setIndex] = useState(0);
//   const [showTrailer, setShowTrailer] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prevIndex) => (prevIndex + 1) % images.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const current = images[index];

//   return (
//     <div className="slideshow-container">
//       <img src={current.src} alt={current.title} className="background-img" />
//       <div className="overlay">
//         <div className="content-box">
//           <img src={current.posterImage} alt="Poster" className="poster-img" />
//           <div className="movie-info">
//             <h2>{current.title}</h2>
//             <p>{current.description}</p>
//             <button className="trailer-btn" onClick={() => setShowTrailer(true)}>
//               ▶ Watch Trailer
//             </button>
//           </div>
//         </div>
//       </div>

//       {showTrailer && (
//         <div className="modal">
//           <div className="modal-content">
//             <span className="close" onClick={() => setShowTrailer(false)}>&times;</span>
//             <iframe
//               width="100%"
//               height="400"
//               src={current.trailerUrl}
//               title={current.title}
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             ></iframe>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Slideshow;




import React from 'react';
import './Slideshow.css';

const movies1 = [
  {
    title: 'ISHQ',
    description: '“Ishq” is a feel-good romantic thriller...',
    backgroundImage: 'https://i.ytimg.com/vi/0gMJTCuR60U/maxresdefault.jpg',
    posterImage: 'https://images.filmibeat.com/ph-big/2011/12/ishq_13250487818.jpg',
    trailerUrl: 'https://www.youtube.com/embed/_eoiB7wq3Kg',
  },
  {
    title: 'IDDARAMMAYILATHO',
    description: '“Iddarammayilatho” is a stylish romantic action...',
    backgroundImage: 'https://wallpaperaccess.com/full/2784972.jpg',
    posterImage: 'http://4.bp.blogspot.com/-YkUZtkU76UQ/UX5dOFSPfQI/AAAAAAAAZv8/lucxgVzoa8w/s1600/Iddarammayilatho+Movie+Audio+Released+Special+Wallpapers+12.jpg',
    trailerUrl: 'https://www.youtube.com/embed/b3Ya6RdGZGc',
  },
  {
    title: 'PANDAGA CHESKO',
    description: 'Pandaga Chesko is a high-energy Telugu action-comedy...',
    backgroundImage: 'https://wallpapercave.com/wp/wp2929413.jpg',
    posterImage: 'https://www.chitramala.in/wp-content/uploads/2015/05/Ram-Pandaga-Chesko-Movie-Censor.jpg',
    trailerUrl: 'https://www.youtube.com/embed/WlhuYvrE3vA',
  },
  {
    title: 'RUDHRAMADEVI',
    description: '"Rudhramadevi" is a historical Telugu epic...',
    backgroundImage: 'https://www.wallpaperbetter.com/wallpaper/608/759/788/anushka-shetty-in-rudramadevi-movie-2K-wallpaper.jpg',
    posterImage: 'http://www.idlebrain.com/images5/still-rudramadevi3.jpg',
    trailerUrl: 'https://www.youtube.com/embed/Fc0QmDnNy3U',
  },
  {
    title: 'SYE RAA NARASIMHA REDDY',
    description: '"Sye Raa Narasimha Reddy" is a historical action drama...',
    backgroundImage: 'https://www.socialnews.xyz/wp-content/uploads/2019/09/29/Megastar-Chiranjeevi-Ultra-HD-Stills-from-Sye-Raa-Narasimha-Reddy-Movie-.jpg',
    posterImage: 'https://www.filmibeat.com/fanimg/movie/16347/sye-raa-narasimha-reddy-photos-images-66127.jpeg',
    trailerUrl: 'https://www.youtube.com/embed/KyhrrdpA2YA',
  }
];

const Button = ({ text, type = 'default', onClick }) => {
  const buttonClass = type === 'primary' ? 'button-primary' : 'button-default';
  return (
    <button className={`button ${buttonClass}`} onClick={onClick}>
      {text}
    </button>
  );
};

const HeroSection = ({ movie, onWatchTrailer }) => (
  <section className="hero-section" style={{ backgroundImage: `url(${movie.backgroundImage})` }}>
    <div className="hero-overlay"></div>
    <div className="hero-content-container">
      <div className="hero-text-content">
        <h1 className="hero-title">{movie.title}</h1>
        <p className="hero-description">{movie.description}</p>
        <div className="hero-button-group">
          <Button text="Watch trailer" onClick={() => onWatchTrailer(movie.trailerUrl)} />
          <Button text="Watch now" type="primary" onClick={() => alert("Now playing!")} />
        </div>
      </div>
      <div className="hero-poster-container">
        <img
          src={movie.posterImage}
          alt={`${movie.title} Poster`}
          className="hero-poster-image"
        />
      </div>
    </div>
  </section>
);

const Slideshow = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [trailerUrl, setTrailerUrl] = React.useState(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies1.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <HeroSection movie={movies1[currentIndex]} onWatchTrailer={setTrailerUrl} />

      {trailerUrl && (
        <div className="trailer-modal" onClick={() => setTrailerUrl(null)}>
          <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
            <iframe
              width="800"
              height="450"
              src={trailerUrl}
              title="YouTube Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button className="close-button" onClick={() => setTrailerUrl(null)}>×</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Slideshow;
