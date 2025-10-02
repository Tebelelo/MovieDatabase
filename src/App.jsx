import { useState } from 'react'
import './App.css'
import Header from "./components/Header.jsx"
import GenreMenu from './components/GenreMenu.jsx'
import MovieCard from './components/MovieCard.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <Header/>
      <GenreMenu/>
      <MovieCard/>
    </div>
  )
}

export default App
