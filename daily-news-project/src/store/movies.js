import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchMovies = createAsyncThunk(
    'movies/fetchMovies',
    async () => {
        const res = await axios('http://localhost:8000/api/movies');
        return res.data.data;
    }
);

export const moviesSlice = createSlice({
    name: 'movies',
    initialState: {
        name: "hadiuzzaman",
        title: "Blockbuster Movies 2025",
        list: [],
    },
    reducers: {
        titleChange: (state, action) => {
            state.title = "Is 2026 BlockBuster Movies list"
        },
        getMovies: (state) => {
            axios('http://localhost:8000/api/movies')
                .then((res) => {
                    console.log(res.data)
                    state.list = res.data.data
                })
                .catch(error => {
                    console.log(error)
                });
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending, (state)=> {
                console.log("pending")
            })
            .addCase(fetchMovies.fulfilled, (state, action) => {
                console.log("fulfilled")
                console.log(action.payload)
                state.list = action.payload
            })
            .addCase(fetchMovies.rejected, (state)=> {
                console.log("rejected")
            })
    }
});


export const { titleChange, getMovies } =  moviesSlice.actions
export default moviesSlice.reducer