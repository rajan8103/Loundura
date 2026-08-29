import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import serviceReducer from "./slices/serviceSlice";
import orderReducer from "./slices/orderSlice";
import offerReducer from "./slices/offerSlice";
import adminReducer from "./slices/adminSlice";
import cartReducer from "./slices/cartSlice";
import contactReducer from "./slices/contactSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,

    services: serviceReducer,

    cart: cartReducer,

    orders: orderReducer,

    offers: offerReducer,

    admin: adminReducer,
    
    contact: contactReducer,
  },

  devTools: import.meta.env.DEV,
});

export default store;
