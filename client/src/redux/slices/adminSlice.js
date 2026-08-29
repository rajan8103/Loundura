import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as adminService from "../../services/adminService";

const initialState = {
  stats: {
    totalUsers: 0,
    totalOrders: 0,
    totalServices: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
    byStatus: [],
  },
  users: [],
  orders: [],
  revenue: [],
  loading: false,
  success: false,
  error: null,
};

// ======================================
// Dashboard Stats
// ======================================
export const fetchDashboardStats = createAsyncThunk(
  "admin/dashboardStats",
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getDashboardStats();
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Order Statistics - NEW
// ======================================
export const fetchOrderStats = createAsyncThunk(
  "admin/orderStats",
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getOrderStats();
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Users
// ======================================
export const fetchAllUsers = createAsyncThunk(
  "admin/users",
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getAllUsers();
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Orders - FIXED with Location Support
// ======================================
export const fetchAllOrders = createAsyncThunk(
  "admin/orders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminService.getAllOrders();
      
      // Handle different response formats
      let orders = [];
      if (response?.orders) {
        orders = response.orders;
      } else if (Array.isArray(response)) {
        orders = response;
      } else if (response?.data?.orders) {
        orders = response.data.orders;
      }

      // Normalize each order to handle both string and object pickupAddress
      const normalizedOrders = orders.map((order) => ({
        ...order,
        // If pickupAddress is a string, try to parse it, otherwise keep as is
        pickupAddress: typeof order.pickupAddress === 'string' 
          ? (() => {
              try {
                return JSON.parse(order.pickupAddress);
              } catch {
                return {
                  fullName: "Guest",
                  phoneNumber: "N/A",
                  houseNo: "N/A",
                  street: order.pickupAddress || "N/A",
                  landmark: "",
                  city: "N/A",
                  state: "N/A",
                  pincode: "N/A",
                };
              }
            })()
          : order.pickupAddress || {
              fullName: "Guest",
              phoneNumber: "N/A",
              houseNo: "N/A",
              street: "N/A",
              landmark: "",
              city: "N/A",
              state: "N/A",
              pincode: "N/A",
            },
        // Ensure pickupLocation exists
        pickupLocation: order.pickupLocation || null,
        // Ensure user exists
        user: order.user || { name: "Guest", email: "N/A", phoneNumber: "N/A" },
        // Ensure items exists
        items: order.items || [],
        // Ensure totalPrice or totalAmount exists
        totalPrice: order.totalPrice || order.totalAmount || 0,
        totalAmount: order.totalAmount || order.totalPrice || 0,
      }));

      return { orders: normalizedOrders };
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Orders by Status - NEW
// ======================================
export const fetchOrdersByStatus = createAsyncThunk(
  "admin/ordersByStatus",
  async (status, { rejectWithValue }) => {
    try {
      return await adminService.getOrdersByStatus(status);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Orders by Date Range - NEW
// ======================================
export const fetchOrdersByDateRange = createAsyncThunk(
  "admin/ordersByDateRange",
  async ({ startDate, endDate }, { rejectWithValue }) => {
    try {
      return await adminService.getOrdersByDateRange(startDate, endDate);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Revenue
// ======================================
export const fetchRevenue = createAsyncThunk(
  "admin/revenue",
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getRevenueAnalytics();
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Update User Status - NEW
// ======================================
export const updateUserStatus = createAsyncThunk(
  "admin/updateUserStatus",
  async ({ userId, status }, { rejectWithValue }) => {
    try {
      return await adminService.updateUserStatus(userId, status);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Delete User - NEW
// ======================================
export const deleteUser = createAsyncThunk(
  "admin/deleteUser",
  async (userId, { rejectWithValue }) => {
    try {
      return await adminService.deleteUser(userId);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ======================================
// Recent Orders - NEW
// ======================================
export const fetchRecentOrders = createAsyncThunk(
  "admin/recentOrders",
  async (limit = 5, { rejectWithValue }) => {
    try {
      return await adminService.getRecentOrders(limit);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    resetAdminState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
    clearOrders: (state) => {
      state.orders = [];
    },
    clearUsers: (state) => {
      state.users = [];
    },
    clearStats: (state) => {
      state.stats = {
        totalUsers: 0,
        totalOrders: 0,
        totalServices: 0,
        totalRevenue: 0,
        pendingOrders: 0,
        completedOrders: 0,
        cancelledOrders: 0,
        byStatus: [],
      };
    },
  },
  extraReducers: (builder) => {
    builder

      // ==========================
      // Dashboard Stats
      // ==========================
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.stats = { ...state.stats, ...action.payload };
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Order Statistics
      // ==========================
      .addCase(fetchOrderStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderStats.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.stats = { ...state.stats, ...action.payload?.stats };
      })
      .addCase(fetchOrderStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Users
      // ==========================
      .addCase(fetchAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.users = Array.isArray(action.payload)
          ? action.payload
          : action.payload?.users || [];
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Orders - FIXED
      // ==========================
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload?.orders || [];
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Orders by Status
      // ==========================
      .addCase(fetchOrdersByStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersByStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload?.orders || [];
      })
      .addCase(fetchOrdersByStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Orders by Date Range
      // ==========================
      .addCase(fetchOrdersByDateRange.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersByDateRange.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload?.orders || [];
        state.revenue = action.payload?.summary || [];
      })
      .addCase(fetchOrdersByDateRange.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Revenue
      // ==========================
      .addCase(fetchRevenue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.revenue = action.payload || [];
      })
      .addCase(fetchRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Update User Status
      // ==========================
      .addCase(updateUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        const updatedUser = action.payload?.user || action.payload;
        if (updatedUser) {
          state.users = state.users.map((user) =>
            user._id === updatedUser._id ? updatedUser : user
          );
        }
      })
      .addCase(updateUserStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Delete User
      // ==========================
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        const deletedUserId = action.payload?.user?._id || action.meta?.arg;
        state.users = state.users.filter((user) => user._id !== deletedUserId);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // Recent Orders
      // ==========================
      .addCase(fetchRecentOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecentOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.orders = action.payload?.orders || [];
      })
      .addCase(fetchRecentOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// ===== EXPORT ACTIONS =====
export const { 
  resetAdminState, 
  clearOrders, 
  clearUsers, 
  clearStats 
} = adminSlice.actions;

// ===== EXPORT SELECTORS =====
export const selectAdminStats = (state) => state.admin.stats;
export const selectAdminUsers = (state) => state.admin.users;
export const selectAdminOrders = (state) => state.admin.orders;
export const selectAdminRevenue = (state) => state.admin.revenue;
export const selectAdminLoading = (state) => state.admin.loading;
export const selectAdminSuccess = (state) => state.admin.success;
export const selectAdminError = (state) => state.admin.error;

export default adminSlice.reducer;