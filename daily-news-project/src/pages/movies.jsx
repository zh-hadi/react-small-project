import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchMovies, getMovies, titleChange } from '../store/movies'


const Movies = () => {
    const movies = useSelector((state)=> state.movies)
    const dispatch = useDispatch();

    useEffect(()=> {
        dispatch(getMovies())
        dispatch(fetchMovies())
    }, []);


    console.log(movies)
  return (
    <>
        <h2>{movies.title}</h2>

        <button onClick={()=> dispatch(titleChange())}>Title Chanage</button>


        <hr/>

        <ul>
            {movies.list ?
                movies.list.map((movie)=> {
                  return  <li key={movie.id}>{movie.name}</li>
                })
            : null}
        </ul>
    </>
  )
}



export default Movies