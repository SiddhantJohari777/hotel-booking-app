import React from 'react';
import './Navbar.css';

const Navbar = ({ favoritesCount, viewFavorites, setViewFavorites }) => {
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setViewFavorites(false)}>
        🏨 <span>StayFinder</span>
      </div>
      <div className="nav-links">
        <button 
          className={`nav-btn ${!viewFavorites ? 'active' : ''}`} 
          onClick={() => setViewFavorites(false)}
        >
          Home
        </button>
        <button 
          className={`nav-btn fav-btn ${viewFavorites ? 'active' : ''}`} 
          onClick={() => setViewFavorites(true)}
        >
          ❤️ Bookmarks ({favoritesCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;