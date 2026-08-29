import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as orderService from "../../services/orderService";

const initialState = {
  orders: [],
  selectedOrder: null,
  loading: false,
  success: false,
  error: null,
  cancelLoading: false,
  cancelSuccess: false,
  cancelError: null,
};

// ======================================
// CREATE ORDER
// ======================================
export const createOrder = createAsyncThunk(
  "orders/create",
  async (orderData, { rejectWithValue }) => {
    try {
      return await orderService.createOrder(orderData);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// GET MY ORDERS
// ======================================
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await orderService.getOrders();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// GET SINGLE ORDER
// ======================================
export const fetchOrderById = createAsyncThunk(
  "orders/fetchOrderById",
  async (id, { rejectWithValue }) => {
    try {
      return await orderService.getOrderById(id);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// UPDATE STATUS
// ======================================
export const updateStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      return await orderService.updateOrderStatus(id, status);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// CANCEL ORDER - NEW
// ======================================
export const cancelOrder = createAsyncThunk(
  "orders/cancelOrder",
  async (id, { rejectWithValue }) => {
    try {
      return await orderService.cancelOrder(id);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// DELETE ORDER - NEW (Admin)
// ======================================
export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async (id, { rejectWithValue }) => {
    try {
      return await orderService.deleteOrder(id);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    resetOrderState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.cancelLoading = false;
      state.cancelSuccess = false;
      state.cancelError = null;
    },
    clearCancelState: (state) => {
      state.cancelLoading = false;
      state.cancelSuccess = false;
      state.cancelError = null;
    },
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ======================================
      // CREATE ORDER
      // ======================================
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        if (action.payload?.order) {
          state.orders.unshift(action.payload.order);
        }
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ======================================
      // FETCH ORDERS
      // ======================================
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload?.orders || [];
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.orders = [];
      })

      // ======================================
      // FETCH SINGLE ORDER
      // ======================================
      .addCase(fetchOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.selectedOrder = action.payload?.order || action.payload;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ======================================
      // UPDATE STATUS
      // ======================================
      .addCase(updateStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        
        const updatedOrder = action.payload?.order || action.payload;
        if (updatedOrder) {
          state.orders = state.orders.map((order) =>
            order._id === updatedOrder._id ? updatedOrder : order
          );

          if (state.selectedOrder && state.selectedOrder._id === updatedOrder._id) {
            state.selectedOrder = updatedOrder;
          }
        }
      })
      .addCase(updateStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ======================================
      // CANCEL ORDER - NEW
      // ======================================
      .addCase(cancelOrder.pending, (state) => {
        state.cancelLoading = true;
        state.cancelError = null;
        state.cancelSuccess = false;
        state.loading = true;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.cancelLoading = false;
        state.cancelSuccess = true;
        state.loading = false;
        
        const cancelledOrder = action.payload?.order || action.payload;
        if (cancelledOrder) {
          state.orders = state.orders.map((order) =>
            order._id === cancelledOrder._id ? cancelledOrder : order
          );

          if (state.selectedOrder && state.selectedOrder._id === cancelledOrder._id) {
            state.selectedOrder = cancelledOrder;
          }
        }
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.cancelLoading = false;
        state.cancelError = action.payload;
        state.loading = false;
        state.cancelSuccess = false;
      })

      // ======================================
      // DELETE ORDER - NEW (Admin)
      // ======================================
      .addCase(deleteOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        
        const deletedId = action.payload?.order?._id || action.meta?.arg;
        state.orders = state.orders.filter((order) => order._id !== deletedId);
        
        if (state.selectedOrder && state.selectedOrder._id === deletedId) {
          state.selectedOrder = null;
        }
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// ===== EXPORT ACTIONS =====
export const { 
  resetOrderState, 
  clearCancelState, 
  clearSelectedOrder 
} = orderSlice.actions;

// ===== EXPORT SELECTORS =====
export const selectAllOrders = (state) => state.orders.orders;
export const selectSelectedOrder = (state) => state.orders.selectedOrder;
export const selectOrdersLoading = (state) => state.orders.loading;
export const selectOrdersError = (state) => state.orders.error;
export const selectOrdersSuccess = (state) => state.orders.success;
export const selectCancelLoading = (state) => state.orders.cancelLoading;
export const selectCancelSuccess = (state) => state.orders.cancelSuccess;
export const selectCancelError = (state) => state.orders.cancelError;

export default orderSlice.reducer;