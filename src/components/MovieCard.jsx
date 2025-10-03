import React, { useEffect, useState } from "react";
import "../styles/MovieCard.css";
import movies from "../data/movies-2020s.json";
import Card from "./Card"



function MovieCard({selectedGenre, searchInput}) {
  //Looping through Json file to display the card.
  
  //can be fitered by search or genre
  const filteredMovies =
    selectedGenre || searchInput
      ? movies.filter(
          (movie) =>
            movie.genres.some(
              (genre) => genre.toLowerCase() === selectedGenre.toLowerCase()
            ) ||
            movie.title.toLowerCase() === searchInput.toLowerCase()
        )
      : movies;

    // const filteredBySearch = searchInput?movie.filter((movie) =>(
    //   movie.title.some((title) => title.toLowerCase() === searchInput.toLowerCase())
    // )):movies

  return (
    <div className="movies">
      {filteredMovies.slice(0, 27).map((movie) => (
        <Card
          title={movie.title}
          imageUrl={movie.thumbnail}
          genre={movie.genres.join(",")}
          year={movie.year}
          key={movie.title}
        />
      ))}
    </div>
  );
}

export default MovieCard;
