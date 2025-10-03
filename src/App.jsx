import { useState } from 'react'
import './App.css'
import Header from "./components/Header.jsx"
import GenreMenu from './components/GenreMenu.jsx'
import MovieCard from './components/MovieCard.jsx'

function App() {

  const [selectedGenre, setSelectedGenre] = useState("");
  
  return (
    <div className='container'>
      <Header/>
      <GenreMenu setSelectedGenre={setSelectedGenre}/>
      <MovieCard selectedGenre={selectedGenre} />
    </div>
  )
}

export default App
