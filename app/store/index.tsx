import { configureStore, createSlice } from "@reduxjs/toolkit";

const postSlice = createSlice({
    name:"post",
    initialState:{
        posts:[],
    },
    reducers:{
        setPosts: (state,action) =>{
            state.posts= action.payload;
        }
    }
})

const userSlice = createSlice({
    name:"user",
    initialState:{
        user:{},
        followers:[],
        followings:[]
    },
    reducers:{
        setUser: (state, action) => {
            state.user = action.payload;
        },
        setFollowers: (state,action) =>{
            state.followers= action.payload;
        },
        setFollowings: (state,action) =>{
            state.followings = action.payload;
        }
    }
})

const store = configureStore({
    reducer:{
        user : userSlice.reducer,
        post:postSlice.reducer
    }
})

export const {setFollowers,setFollowings,setUser} = userSlice.actions;
export const {setPosts} = postSlice.actions;

export default store;