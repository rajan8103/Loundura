import { createSlice } from "@reduxjs/toolkit";

// =====================================
// Load Cart From LocalStorage
// =====================================

const cartItems = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];

const initialState = {
  items: cartItems,
};

// =====================================
// Cart Slice
// =====================================

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    // =============================
    // Add Item
    // =============================
    addToCart: (state, action) => {
      const item = action.payload;

      const existItem = state.items.find((x) => x.service === item.service);

      if (existItem) {
        existItem.quantity += item.quantity;
      } else {
        state.items.push(item);
      }

      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    // =============================
    // Remove Item
    // =============================
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.service !== action.payload,
      );

      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    // =============================
    // Increase Quantity
    // =============================
    increaseQuantity: (state, action) => {
      const item = state.items.find((x) => x.service === action.payload);

      if (item) {
        item.quantity += 1;
      }

      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    // =============================
    // Decrease Quantity
    // =============================
    decreaseQuantity: (state, action) => {
      const item = state.items.find((x) => x.service === action.payload);

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    // =============================
    // Clear Cart
    // =============================
    clearCart: (state) => {
      state.items = [];

      localStorage.removeItem("cartItems");
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
