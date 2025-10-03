import React, { useEffect } from "react";
import "../styles/MovieCard.css";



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

export default Card;