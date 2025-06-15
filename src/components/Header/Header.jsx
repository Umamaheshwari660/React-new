// import React, { useState } from 'react';
// import './Header.css';
// import { NavLink } from 'react-router-dom';
// import { SiYoutubemusic } from 'react-icons/si';

// const Header = ({ currentTheme, onThemeChange }) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

//   const handleThemeSelect = (theme) => {
//     onThemeChange(theme);
//     setIsDropdownOpen(false);
//   };


//   return (
//     <header className="header">
//       <div className="logo">
//         <SiYoutubemusic className="logo-icon" />
//         <span>tMovies</span>
//       </div>

//       <nav className="nav-links">
//         <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Home</NavLink>
//         <NavLink to="/movies" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Movies</NavLink>
//         <NavLink to="/tv" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>TV Series</NavLink>

//         <div className="theme-switcher-container">
//           <button className="theme-toggle-button" onClick={toggleDropdown}>
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24">
//               <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
//             </svg>
//           </button>


//           {isDropdownOpen && (
//             <div className="theme-dropdown">
//               {['dark', 'light', 'system'].map((mode) => (
//                 <button
//                   key={mode}
//                   className={`dropdown-item ${currentTheme === mode ? 'selected' : ''}`}
//                   onClick={() => handleThemeSelect(mode)}
//                 >
//                   {mode.charAt(0).toUpperCase() + mode.slice(1)}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Header;






import React, { useState, useEffect } from 'react';
import './Header.css';
import { NavLink } from 'react-router-dom';
import { SiYoutubemusic } from 'react-icons/si';

const Header = ({ currentTheme, onThemeChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleThemeSelect = (theme) => {
    onThemeChange(theme);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (currentTheme === 'dark') {
      root.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else if (currentTheme === 'light') {
      root.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      prefersDark ? root.classList.add('dark-theme') : root.classList.remove('dark-theme');
      localStorage.removeItem('theme');
    }
  }, [currentTheme]);

  return (
    <header className="header">
      <div className="logo">
        <SiYoutubemusic className="logo-icon" />
        <span>tMovies</span>
      </div>

      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Home</NavLink>
        <NavLink to="/movies" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Movies</NavLink>
        <NavLink to="/tvseries" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>TV Series</NavLink>

        <div className="theme-switcher-container">
          <button className="theme-toggle-button" onClick={toggleDropdown}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="theme-dropdown">
              {['dark', 'light', 'system'].map((mode) => (
                <button
                  key={mode}
                  className={`dropdown-item ${currentTheme === mode ? 'selected' : ''}`}
                  onClick={() => handleThemeSelect(mode)}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;


