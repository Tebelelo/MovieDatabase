import React, { useEffect, useState } from "react";
import "../styles/MovieCard.css";
import movies from "../data/movies-2020s.json";
import Card from "./Card"



function MovieCard({selectedGenre}) {
  //Looping through Json file to display the card.

  const filteredMovies = selectedGenre
    ? movies.filter((movie) =>
        movie.genres.some((genre) =>
          genre.toLowerCase() === selectedGenre.toLowerCase()
        )
      )
    : movies;
 
 
  return (

    <div className="movies">
      {filteredMovies.slice(0,27).map((movie) => (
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

export default MovieCard;
