import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

export const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    AddToCart: (state, action) => {
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
   increase: (state, action) => {
      const item_ = state.cart.find((item) => item.id === action.payload);
      if (item_) {
        item_.quantity += 1;
      }
    },
    decrease: (state, action) => {
      const decre = state.cart.find((item) => item.id === action.payload);
      if (decre) {
        if (decre.quantity === 1) {
          state.cart = state.cart.filter((item) => item.id !== action.payload);
        } else {
          decre.quantity -= 1;
        }
      }
    },
    DeleteCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    clear_cart: (state) => {
      state.cart = [];
    },
  },
});

export const { AddToCart, DeleteCart, clear_cart , decrease , increase } = CartSlice.actions;
export default CartSlice.reducer;
