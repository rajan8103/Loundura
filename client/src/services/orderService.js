import API from "./api";

// ==========================================
// CREATE ORDER - WITH COMPLETE ADDRESS & LOCATION
// ==========================================
export const createOrder = async (orderData) => {
  try {
    const formData = new FormData();

    // ===== SERVICES =====
    // Items array with full details
    formData.append("items", JSON.stringify(orderData.items));

    // ===== PICKUP ADDRESS (Complete) =====
    if (orderData.pickupAddress) {
      formData.append("pickupAddress[fullName]", orderData.pickupAddress.fullName || "");
      formData.append("pickupAddress[phoneNumber]", orderData.pickupAddress.phoneNumber || "");
      formData.append("pickupAddress[houseNo]", orderData.pickupAddress.houseNo || "");
      formData.append("pickupAddress[street]", orderData.pickupAddress.street || "");
      formData.append("pickupAddress[landmark]", orderData.pickupAddress.landmark || "");
      formData.append("pickupAddress[city]", orderData.pickupAddress.city || "");
      formData.append("pickupAddress[state]", orderData.pickupAddress.state || "");
      formData.append("pickupAddress[pincode]", orderData.pickupAddress.pincode || "");
    }

    // ===== PICKUP LOCATION (Latitude/Longitude) =====
    if (orderData.pickupLocation) {
      formData.append("pickupLocation[latitude]", orderData.pickupLocation.latitude || "");
      formData.append("pickupLocation[longitude]", orderData.pickupLocation.longitude || "");
    }

    // ===== PICKUP DATE & TIME =====
    formData.append("pickupDate", orderData.pickupDate || "");
    formData.append("pickupTime", orderData.pickupTime || "");

    // ===== INSTRUCTIONS =====
    formData.append("instructions", orderData.instructions || "");

    // ===== TOTAL AMOUNT =====
    formData.append("totalAmount", orderData.totalAmount || 0);

    // ===== PAYMENT METHOD (Optional) =====
    if (orderData.paymentMethod) {
      formData.append("paymentMethod", orderData.paymentMethod);
    }

    // ===== NOTES (Optional) =====
    if (orderData.notes) {
      formData.append("notes", orderData.notes);
    }

    // ===== CLOTHES IMAGE (Optional) =====
    if (orderData.clothesImage) {
      formData.append("clothesImage", orderData.clothesImage);
    }

    // ===== SEND REQUEST =====
    const { data } = await API.post("/orders", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data;

  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to create order."
    );
  }
};

// ==========================================
// GET MY ORDERS
// ==========================================
export const getOrders = async () => {
  try {
    const { data } = await API.get("/orders");
    return data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch orders."
    );
  }
};

// ==========================================
// GET SINGLE ORDER
// ==========================================
export const getOrderById = async (id) => {
  try {
    const { data } = await API.get(`/orders/${id}`);
    return data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch order."
    );
  }
};

// ==========================================
// UPDATE ORDER STATUS
// ==========================================
export const updateOrderStatus = async (id, status) => {
  try {
    const { data } = await API.put(`/orders/status/${id}`, {
      status,
    });
    return data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to update order."
    );
  }
};

// ==========================================
// DELETE ORDER
// ==========================================
export const deleteOrder = async (id) => {
  try {
    const { data } = await API.delete(`/orders/${id}`);
    return data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to delete order."
    );
  }
};

// ==========================================
// CANCEL ORDER - NEW
// ==========================================
export const cancelOrder = async (id, reason = "") => {
  try {
    const { data } = await API.put(`/orders/cancel/${id}`, {
      reason,
    });
    return data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to cancel order."
    );
  }
};