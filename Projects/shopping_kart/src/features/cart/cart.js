import { createSlice , nanoid } from "@reduxjs/toolkit";

const initialState = {
    cart : [{id : 1 , product : "Watch"}]
}

export const TodoSlice = createSlice({
    name : "cart",
    initialState,
    reducers : {
        AddToCart(state,action){
            const cart = {
                id : nanoid(),
                product : action.payload
            }
            state.cart.push(cart)
        },
        DeleteCart(state,action){

        },
    }
})