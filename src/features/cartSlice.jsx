import js from "@eslint/js";
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:"cart",
    initialState:{
        cartsItem : JSON.parse(localStorage.getItem('carts')) || [] 
    },
    reducers:{
        addToCart:(state,action)=>{

            const exists = state.cartsItem.find((item) => item.id === action.payload.id);
            
            if (!exists) {
                state.cartsItem.push(action.payload);
                localStorage.setItem("carts", JSON.stringify(state.cartsItem));
            }
        },
        removeFromCart:(state,action)=>{
            const getItem = JSON.parse(localStorage.getItem("carts") || "[]");
            const idToRemove = action.payload; 
            const filteredItems = getItem.filter( (item) => item.id !== idToRemove.id);
            state.cartsItem = filteredItems;
            localStorage.setItem("carts", JSON.stringify(filteredItems));
        }

    }
})

export const {addToCart,removeFromCart} = cartSlice.actions;

export default cartSlice.reducer
