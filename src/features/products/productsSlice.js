import { createSlice, current } from "@reduxjs/toolkit";
import productsData from "../../data";
import { caltulateTotal, caltulateTotalQty, removeItem } from "../cart/cartSlice";
import { closeModal } from "../modal/modalSlice";

const initialState = {
  products: productsData.map((product) => ({ ...product, qty: 0})),
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addItem: (state, { payload }) => {
      state.products = state.products.map((product, index) =>
        product.id === payload.id ? { ...product, qty: 1, isProductSelected: true } : product,
      );
    },
    incrementQty: (state, { payload }) => {
      state.products = state.products.map((product, index) =>
        product.id === payload ? { ...product, qty: product.qty + 1 } : product,
      );
    },
    decrementQty: (state, { payload }) => {
      state.products = state.products.map((product, index) =>
        product.id === payload ? { ...product, qty: product.qty - 1 } : product,
      );
      //console.log(current(state))
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(removeItem, (state, { payload }) => {
        state.products = state.products.map((product) =>
          product.id === payload ? { ...product, qty: 0 } : product,
        );
        //console.log(current(state))
      })
      .addCase(caltulateTotal, (state, { payload }) => {})
      .addCase(caltulateTotalQty, (state, { payload }) => {})
      .addCase(closeModal, (state, { payload }) => {
        return initialState;
      });
  },
});

export const { incrementQty, decrementQty, addItem } = productsSlice.actions;

export default productsSlice.reducer;
