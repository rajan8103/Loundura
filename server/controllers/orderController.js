import Order from "../models/Order.js";
import Service from "../models/Service.js";

// ==========================================
// CREATE ORDER - WITH LOCATION SUPPORT
// ==========================================
export const createOrder = async (req, res) => {
  try {
    console.log("\n========== CREATE ORDER ==========");
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      items,
      pickupAddress,
      pickupLocation,
      pickupDate,
      pickupTime,
      instructions,
      totalAmount,
      paymentMethod,
    } = req.body;

    if (!items) {
      return res.status(400).json({
        success: false,
        message: "No services selected.",
      });
    }

    const parsedItems = typeof items === "string" ? JSON.parse(items) : items;

    // ===== PARSE PICKUP ADDRESS =====
    let parsedPickupAddress = {};
    if (typeof pickupAddress === "string") {
      try {
        parsedPickupAddress = JSON.parse(pickupAddress);
      } catch (e) {
        // If it's a plain string, use it as street
        parsedPickupAddress = { street: pickupAddress };
      }
    } else if (pickupAddress && typeof pickupAddress === 'object') {
      parsedPickupAddress = pickupAddress;
    }

    // ===== PARSE PICKUP LOCATION =====
    let parsedPickupLocation = {};
    if (typeof pickupLocation === "string") {
      try {
        parsedPickupLocation = JSON.parse(pickupLocation);
      } catch (e) {
        parsedPickupLocation = {};
      }
    } else if (pickupLocation && typeof pickupLocation === 'object') {
      parsedPickupLocation = pickupLocation;
    }

    // ===== PROCESS ORDER ITEMS =====
    let orderItems = [];
    let totalPrice = 0;

    for (const item of parsedItems) {
      const serviceId = item.service || item.serviceId;

      if (!serviceId) {
        return res.status(400).json({
          success: false,
          message: "Service ID Missing",
        });
      }

      const service = await Service.findById(serviceId);

      if (!service) {
        return res.status(404).json({
          success: false,
          message: "Service not found.",
          serviceId,
        });
      }

      const quantity = Number(item.quantity) || 1;
      const price = Number(service.price);
      const itemTotal = price * quantity;

      orderItems.push({
        service: service._id,
        name: service.title,
        title: service.title,
        image: service.image || "",
        price: price,
        quantity: quantity,
        totalPrice: itemTotal,
      });

      totalPrice += itemTotal;
    }

    const clothesImage = req.file?.path || req.file?.secure_url || "";
    const finalTotal = totalAmount || totalPrice;

    // ===== CREATE ORDER =====
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalPrice: finalTotal,
      totalAmount: finalTotal,
      pickupAddress: parsedPickupAddress,
      pickupLocation: parsedPickupLocation,
      pickupDate: pickupDate || "",
      pickupTime: pickupTime || "",
      instructions: instructions || "",
      clothesImage: clothesImage,
      paymentMethod: paymentMethod || "cash",
      status: "Pending",
    });

    const populatedOrder = await Order.findById(order._id)
      .populate("user", "name email mobile")
      .populate("items.service");

    return res.status(201).json({
      success: true,
      order: populatedOrder,
    });

  } catch (error) {
    console.log("\n========== ERROR ==========");
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create order",
    });
  }
};

// ==========================================
// GET MY ORDERS
// ==========================================
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("items.service")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET SINGLE ORDER
// ==========================================
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email mobile")
      .populate("items.service");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE STATUS (ADMIN)
// ==========================================
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    if (order.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Cannot update status of cancelled order.",
      });
    }

    order.status = status;
    await order.save();

    const populatedOrder = await Order.findById(order._id)
      .populate("user", "name email mobile")
      .populate("items.service");

    res.json({
      success: true,
      order: populatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// CANCEL ORDER (USER & ADMIN)
// ==========================================
export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const userId = req.user._id;
    const userRole = req.user.role;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const isOwner = order.user.toString() === userId.toString();
    const isAdmin = userRole === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this order.",
      });
    }

    if (!order.isCancellable) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled. Current status: ${order.status}`,
      });
    }

    const cancelledBy = isAdmin ? "admin" : "user";
    await order.cancelOrder(reason || "Order cancelled by user", cancelledBy);

    const populatedOrder = await Order.findById(order._id)
      .populate("user", "name email mobile")
      .populate("items.service");

    res.json({
      success: true,
      message: "Order cancelled successfully",
      order: populatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// DELETE ORDER (ADMIN ONLY)
// ==========================================
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    await order.deleteOne();

    res.json({
      success: true,
      message: "Order deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ALL ORDERS (ADMIN)
// ==========================================
export const getAllOrdersAdmin = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const orders = await Order.find()
      .populate("user", "name email mobile")
      .populate("items.service")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};