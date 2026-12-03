import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/slices/cartSlice.js"
import productReducer from "../redux/slices/productSlice.js"
const store = configureStore({
    reducer: {
        cart: cartReducer,
        products: productReducer,
    }
})
export default store