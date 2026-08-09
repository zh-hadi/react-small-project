import { createSlice } from "@reduxjs/toolkit";

export const moviesSlice = createSlice({
    name: 'movies',
    initialState: {
        list: [
            {id: 1, title: 'TENET'},
            {id: 2, title: "Avanger End Game"}
        ],
        info: [
            {id: 1, name: "hadiuzzaman"},
            {id: 2, name: "babor"}
        ]
    },
    reducers: {
        addMovie: (state, action)=> {
            // const movie = {id: 3, title: "BatMan"};
            // state.list = [...state.list, movie];
            state.list = [...state.list, action.payload];
        }
    }
});

export const {addMovie} = moviesSlice.actions;
export default moviesSlice.reducer;