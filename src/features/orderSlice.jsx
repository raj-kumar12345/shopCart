import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({

    name:"order",
    initialState:{
        orderedItem: JSON.parse(localStorage.getItem("orders")) || [],
    },
    reducers:{
        addToOrder:(state,action)=>{
            const exists = state.orderedItem.find((item) => item.id === action.payload.id);

            if (!exists) {
                state.orderedItem.push(action.payload);
                localStorage.setItem("orders", JSON.stringify(state.orderedItem));
            }

        },
        removeFromOrder: (state,action)=>{
            const getItem = JSON.parse(localStorage.getItem("orders") || "[]");
            const idToRemove = action.payload; 
            const filteredItems = getItem.filter( (item) => item.id !== idToRemove.id);
            state.orderedItem = filteredItems;
            localStorage.setItem("orders", JSON.stringify(filteredItems));
        }
    }
})

export const {addToOrder,removeFromOrder} = orderSlice.actions;

export default orderSlice.reducer