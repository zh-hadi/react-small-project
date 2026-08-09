import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "./movies";
import postReducer from "./reducer/posts";
import usersReducer from "./reducer/users"

export const store = configureStore({
    reducer: {
        movies: moviesReducer,
        posts: postReducer,
        users: usersReducer
    }
});