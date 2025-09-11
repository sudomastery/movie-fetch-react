import { useState } from 'react'
import MovieCard from './components/MovieCard'
import Home from './pages/Home'

import './App.css'

//test push

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Home/>
     {/* <MovieCard /> */}
    </>
  )
}

export default App
