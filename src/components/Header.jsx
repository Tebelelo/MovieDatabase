import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "../styles/Header.css";

function Header({setSearchInput}) {

  function handleSearchInput(event){
    setSearchInput(event.target.value)
  }

  return (
    <header className="header">
      <h1>🎬MovieDatabase</h1>
      <div className="search-container">
        <FaSearch className="search-icon" />
        <input type="search" placeholder="Search movie by title..." onChange={handleSearchInput} />
      </div>
      <p className="fav">💖 Favourites</p>
    </header>
  );
}

export default Header;
