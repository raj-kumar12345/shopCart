import { configureStore } from "@reduxjs/toolkit";
import cartSlice from '../features/cartSlice'
import userSlice from '../features/userSlice'
import likeSlice from '../features/likeSlice'
import orderSlice from '../features/orderSlice'

export const store = configureStore({
    reducer: {
        cart : cartSlice,
        user: userSlice,
        like : likeSlice,
        order: orderSlice,
    }
})