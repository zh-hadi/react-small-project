import { createContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

const MoviesContext = createContext();



const MoviesContextProvider = (props) => {


    const [loading, setLoading] = useState(false);
    const [movies, setMovies] = useState([]);

    const fetchMovies = async () => {
        setLoading(true);
        let res = await axios(`http://localhost:8000/api/movies`);
        setMovies(()=> {
            return res.data.data;
        });
        setLoading(false)
    }

    const addMovie = async (movie) => {
        let res = await axios.post(`http://localhost:8000/api/movies`, movie)
        console.log(res.data.movie)
        setMovies((preState => {
            return [...preState, res.data.movie];
        }))
    }

    useEffect(()=> {
        fetchMovies();
    }, []);


    return (
        <MoviesContext.Provider value={{
            loading: loading,
            movies: movies,
            addMovie: addMovie
        }}>
            {props.children}
        </MoviesContext.Provider>
    )
}

export {MoviesContext, MoviesContextProvider}