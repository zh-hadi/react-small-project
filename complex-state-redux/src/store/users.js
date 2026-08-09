import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async (obj, {rejectWithValue}) => {

        // console.log(obj)
        // console.log(thunkApi)

        // thunkApi.dispatch(testAsyncDispatch())

        try {
            const res = await  axios(`https://jsonplaceholder.typicode.com/users`);
            return res.data;
        } catch (error) {
            return rejectWithValue('Opps! something wrong here!')
        }
    }
);

export const usersSlice = createSlice({
    name: 'users',
    initialState: {
        type: "guest",
        users: [],
        loading: false,
    },
    reducers: {
        setType: (state, action)=> {
            state.type = action.payload ?? 'guest'
            state.users = [ "hadiuzzaman"];
        },
        testAsyncDispatch: (state) => {
            state.test = "test"
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state)=> {
                console.log('users pendings')
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action)=> {
                console.log('user fulfiled')
                state.loading = false;
                state.users = action.payload
                console.log(action.payload)
            })
            .addCase(fetchUsers.rejected, (state, action)=> {
                state.loading = false;
                console.log(action.payload)
                console.log('user rejected')
            })
    }
});


export const { setType, testAsyncDispatch} = usersSlice.actions
export default usersSlice.reducer