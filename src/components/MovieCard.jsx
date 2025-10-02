import React, { useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import "../styles/MovieCard.css";
import movies from "../data/movies-2020s.json";

function MovieCard() {
  //Looping through Json file to display the card.
  //Grid layout
//   useEffect(() => {
//     movies.forEach((movie) => console.log(movie.title));
//   }, []);

  return (
    <div className="movies">
      {movies.slice(0,27).map((movie) => (
        <Card
          title={movie.title}
          imageUrl={movie.thumbnail}
          genre={movie.genres.join(",")}
          year={movie.year}
        />
      ))}
    </div>
  );
}

function Card({ imageUrl, title, year, genre }) {
  return (
    <div className="card">
      <img src={imageUrl} alt={title} />
      <div className="info">
        <p className="title">{title}</p>
        <p className="year">{year}</p>
      </div>
      <p className="genre">{genre}</p>
    </div>
  );
}

export default MovieCard;
