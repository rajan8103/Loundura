import API from "./api.js";

// =============================
// Dashboard Statistics
// =============================
export const getDashboardStats = async () => {
  try {
    const response = await API.get("/admin/stats");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch dashboard statistics."
    );
  }
};

// =============================
// Get All Users
// =============================
export const getAllUsers = async () => {
  try {
    const response = await API.get("/admin/users");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch users."
    );
  }
};

// =============================
// Get All Orders
// =============================
export const getAllOrders = async () => {
  try {
    const response = await API.get("/admin/orders");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch orders."
    );
  }
};

// =============================
// Revenue Analytics
// =============================
export const getRevenueAnalytics = async () => {
  try {
    const response = await API.get("/admin/revenue");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch revenue analytics."
    );
  }
};

// =============================
// Get Recent Orders (Admin)
// =============================
export const getRecentOrders = async (limit = 5) => {
  try {
    const response = await API.get(`/admin/orders/recent?limit=${limit}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch recent orders."
    );
  }
};

// =============================
// Update User Status (Admin)
// =============================
export const updateUserStatus = async (userId, status) => {
  try {
    const response = await API.put(`/admin/users/${userId}/status`, { status });
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to update user status."
    );
  }
};

// =============================
// Delete User (Admin)
// =============================
export const deleteUser = async (userId) => {
  try {
    const response = await API.delete(`/admin/users/${userId}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to delete user."
    );
  }
};

// =============================
// Get Order Statistics (Admin)
// =============================
export const getOrderStats = async () => {
  try {
    // Using existing /admin/stats endpoint which already has all data
    const response = await API.get("/admin/stats");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch order statistics."
    );
  }
};

// =============================
// Get Orders by Status (Admin)
// =============================
export const getOrdersByStatus = async (status) => {
  try {
    // First get all orders, then filter on frontend
    const response = await API.get("/admin/orders");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch orders by status."
    );
  }
};

// =============================
// Get Orders by Date Range (Admin)
// =============================
export const getOrdersByDateRange = async (startDate, endDate) => {
  try {
    // First get all orders, then filter on frontend
    const response = await API.get("/admin/orders");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch orders by date range."
    );
  }
};

// =============================
// Update Order Status (Admin)
// =============================
export const updateOrderStatus = async (orderId, status) => {
  try {
    const response = await API.put(`/orders/status/${orderId}`, { status });
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to update order status."
    );
  }
};

// =============================
// Delete Order (Admin)
// =============================
export const deleteOrder = async (orderId) => {
  try {
    const response = await API.delete(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to delete order."
    );
  }
};