import { createSlice } from "@reduxjs/toolkit";
import { fetchPosts, fetchPostById } from "../utilty/thank";

export const postsSlite = createSlice({
    name: "posts",
    initialState: {
        loading: true,
        articles: {
            items: []
        }
    },
    reducers: {
        clearPostById: (state) => {
            state.postById = {}
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state)=> {
                state.loading = true;
                console.log("pending")
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                console.log("fullfild")
                console.log(action.payload)
                state.articles = action.payload
                state.loading = false;
            })
            .addCase(fetchPosts.rejected, (state, action)=> {
                console.log("rejected")
                console.log(action)
                state.loading = false;
            })
            .addCase(fetchPostById.pending, (state)=> {
                state.loading = true;
                console.log("pending")
            })
            .addCase(fetchPostById.fulfilled, (state, action) => {
                state.loading = false;
                state.postById = action.payload
            })
            .addCase(fetchPostById.rejected, (state, action)=> {
                console.log("rejected")
                state.loading = false;
            })
    }
});


export const {clearPostById} = postsSlite.actions
export default postsSlite.reducer