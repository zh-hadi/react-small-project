import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const URL_SERV = 'http://localhost:3005';

export const fetchPosts = createAsyncThunk(
    'posts/fetchPosts',
    async ({page=1, per_page=10,sort='id'}, {getState, rejectWithValue}) => {
        try {
            const res = await axios.get(`${URL_SERV}/posts?_page=${page}&_per_page=${per_page}&_sort=${sort}`);

            const preState = getState().posts;
  
            console.log(res.data)
            return {
                items: [...preState.articles.items, ...res.data.data],
                page: page
            }


        } catch (error) {
            console.log(error)
            return rejectWithValue("Oops! try again letter");
        }
    }
);

export const fetchPostById =createAsyncThunk(
    'posts/fetchPostById',
    async (id, {getState}) => {
        try {
            const response =await axios.get(`${URL_SERV}/posts/${id}`);
            console.log(response.data);
            return response.data;
        }catch{
            return rejectWithValue('Oops! try again later')
        }
    }
);

export const sendMessage = createAsyncThunk(
    'users/sendMessage',
    async (data) => {
        console.log('---data---')
        console.log(data)
        await axios({
            method: 'POST',
            url: `${URL_SERV}/contact`,
            data
        });

        return true;
        // try{

        // }catch(error){
        //     throw error
        // }
    }
);