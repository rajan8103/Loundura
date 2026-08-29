import User from "../models/User.js";
import Order from "../models/Order.js";
import Service from "../models/Service.js";

// ==========================================
// ADMIN DASHBOARD STATS
// ==========================================
export const getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const orders = await Order.countDocuments();
    const services = await Service.countDocuments();

    const revenueData = await Order.find();
    const totalRevenue = revenueData.reduce(
      (acc, order) => acc + (order.totalPrice || order.totalAmount || 0),
      0,
    );

    res.json({
      success: true,
      totalUsers: users,
      totalOrders: orders,
      totalServices: services,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// GET ALL USERS (ADMIN)
// ==========================================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// GET ALL ORDERS (ADMIN)
// ==========================================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email mobile")
      .populate("items.service")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// REVENUE REPORT
// ==========================================
export const getRevenue = async (req, res) => {
  try {
    const orders = await Order.find();

    const totalRevenue = orders.reduce(
      (sum, order) => sum + (order.totalPrice || order.totalAmount || 0),
      0,
    );

    const totalOrders = orders.length;
    const averageOrder =
      totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

    // Monthly Revenue
    const monthMap = {};
    orders.forEach((order) => {
      const date = new Date(order.createdAt);
      const month = date.toLocaleString("en-IN", {
        month: "short",
        year: "numeric",
      });

      if (!monthMap[month]) {
        monthMap[month] = 0;
      }
      monthMap[month] += order.totalPrice || order.totalAmount || 0;
    });

    const monthly = Object.keys(monthMap).map((month) => ({
      month,
      amount: monthMap[month],
    }));

    res.json({
      success: true,
      totalRevenue,
      totalOrders,
      averageOrder,
      monthly,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
