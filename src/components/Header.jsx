import React from "react";
import { FaSearch } from "react-icons/fa";
import "../styles/Header.css";

function Header() {
  return (
    <header className="header">
      <h1>🎬MovieDatabase</h1>

      <div className="search-container">
        <FaSearch className="search-icon" />
        <input type="search" placeholder="Search movie by title..." />
      </div>
      <p className="fav">💖 Favourites</p>
    </header>
  );
}

export default Header;
