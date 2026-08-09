import React from 'react'
import { useContext } from 'react'
import { MoviesContext } from '../context/moves'

const Movies = () => {

    const moviesContext = useContext(MoviesContext)

    console.log(moviesContext)

  return (
    <>
    <div>Movies</div>
    <button onClick={()=> moviesContext.addMovie({name:"good man"})}>Add Movie</button>
    {moviesContext.loading ? <div>Loading...</div> : null}
    <hr/>
    <ul>
        {moviesContext.movies ? 
            moviesContext.movies.map((movie)=> (
                <li key={movie.id}>{movie.name}</li>
            ))
        : null}
    </ul>
    </>
  )
}

export default Movies