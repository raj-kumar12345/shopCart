import { createSlice } from "@reduxjs/toolkit";

const likeSlice =  createSlice({

    name:"like",
    initialState: {
        likedItem: JSON.parse(localStorage.getItem('like')) || [] ,
    },
    reducers:{
        addToLike: (state,action)=>{
            const exists = state.likedItem.find((item) => item.id === action.payload.id);
            
            if (!exists) {
                state.likedItem.push(action.payload);
                localStorage.setItem("like", JSON.stringify(state.likedItem));
            }
        },
        removeFromLike: (state,action)=>{
            const getItem = JSON.parse(localStorage.getItem("like") || "[]");
            const idToRemove = action.payload; 
            const filteredItems = getItem.filter( (item) => item.id !== idToRemove.id);
            state.likedItem = filteredItems;
            localStorage.setItem("like", JSON.stringify(filteredItems));
        }
    }
})

export const {addToLike,removeFromLike} = likeSlice.actions;

export default likeSlice.reducer