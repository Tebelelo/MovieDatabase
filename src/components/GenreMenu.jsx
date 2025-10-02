import React from "react";
import { FaSearch } from "react-icons/fa";
import "../styles/GenreMenu.css";

function GenreMenu() {
  return (
    <div className="genreMenu">
      <label for="genre">Choose a genre:</label>
      <select id="genre" name="genre">
        <option value="">-- Select Genre --</option>
        <option value="action">Action</option>
        <option value="comedy">Comedy</option>
        <option value="drama">Drama</option>
        <option value="horror">Horror</option>
        <option value="sci-fi">Sci-Fi</option>
      </select>
    </div>
  );
}

export default GenreMenu;
