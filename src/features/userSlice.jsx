import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        users: JSON.parse(localStorage.getItem("users")) || [],
        currentUser: JSON.parse(localStorage.getItem('loggedUser')) || null ,
    },
    reducers:{
        setUser: (state,action)=>{
            state.users.push(action.payload);

            localStorage.setItem("users",JSON.stringify(state.users));
        },
        removeUser: (state)=>{
            state.users = [];

            localStorage.removeItem('users');
        },

        logInUser:(state,action)=>{
            state.currentUser = action.payload;
            localStorage.setItem("loggedUser",JSON.stringify(action.payload))
        },
        logoutUser: (state,action)=>{
            state.currentUser = null;
            localStorage.removeItem('loggedUser');
        }
    }
})

export const {setUser,removeUser,logInUser,logoutUser} = userSlice.actions;

export default userSlice.reducer;