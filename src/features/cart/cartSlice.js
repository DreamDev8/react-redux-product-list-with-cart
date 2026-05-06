import { createSlice, current } from "@reduxjs/toolkit";
import { incrementQty, decrementQty, addItem } from "../products/productsSlice";
import { openModal, closeModal } from "../modal/modalSlice";

const initialState = {
  cart: [],
  total: 0,
  totalQty: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    removeItem: (state, { payload }) => {
      state.cart = state.cart.filter((product) => product.id !== payload);
    },
    caltulateTotal: (state, { payload }) => {
      state.total = state.cart.reduce(
        (acc, product) => acc + product.qty * product.price,
        0,
      );
    },
    caltulateTotalQty: (state, action) => {
      state.totalQty = state.cart.reduce(
        (acc, product) => acc + product.qty,
        0,
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addItem, (state, { payload }) => {
        state.cart = [...state.cart, payload];
        state.cart = state.cart.map((product) =>
          product.id === payload.id ? { ...product, qty: 1 } : product,
        );
      })
      .addCase(incrementQty, (state, { payload }) => {
        state.cart = state.cart.map((product) =>
          product.id === payload
            ? { ...product, qty: product.qty + 1 }
            : product,
        );
      })
      .addCase(decrementQty, (state, { payload }) => {
        state.cart = state.cart.map((product) =>
          product.id === payload
            ? { ...product, qty: product.qty - 1 }
            : product,
        );
      })
      .addCase(openModal, (state, action) => {})
      .addCase(closeModal, (state, action) => {
        return initialState;
      });
  },
});

export const { removeItem, caltulateTotal, caltulateTotalQty } =
  cartSlice.actions;

export default cartSlice.reducer;
