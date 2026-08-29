import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  fetchDashboardStats,
  fetchAllOrders,
  fetchOrderStats,
} from "../../redux/slices/adminSlice";

import {
  FaUsers,
  FaShoppingBag,
  FaMoneyBillWave,
  FaConciergeBell,
  FaArrowUp,
  FaUserShield,
  FaBoxOpen,
  FaCog,
  FaChartLine,
  FaMapMarkerAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

import "./adminStyles/dashboard.css";

// ==========================================
// SAFE HELPER FUNCTIONS
// ==========================================

// Get pickup address safely
const getPickupAddress = (order) => {
  if (!order) return null;
  
  if (order.pickupAddress && typeof order.pickupAddress === 'object') {
    return order.pickupAddress;
  }
  
  if (typeof order.pickupAddress === 'string') {
    try {
      const parsed = JSON.parse(order.pickupAddress);
      return parsed;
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
  }
  
  return {
    fullName: "Guest",
    phoneNumber: "N/A",
    houseNo: "N/A",
    street: "N/A",
    landmark: "",
    city: "N/A",
    state: "N/A",
    pincode: "N/A",
  };
};

// Get customer name safely
const getCustomerName = (order) => {
  if (!order) return "Guest User";
  if (order.user?.name) return order.user.name;
  const addr = getPickupAddress(order);
  if (addr?.fullName) return addr.fullName;
  return "Guest User";
};

// Get service names safely
const getServiceNames = (order) => {
  if (order?.items && order.items.length > 0) {
    return order.items.map((item) => item.title || item.name || "Service").join(", ");
  }
  return "No Service";
};

// Get order status safely
const getOrderStatus = (order) => {
  return order?.status || "Pending";
};

// Get total price safely
const getTotalPrice = (order) => {
  return order?.totalPrice || order?.totalAmount || 0;
};

// Get address display string safely
const getAddressDisplay = (order) => {
  const addr = getPickupAddress(order);
  if (!addr) return "N/A";
  if (addr.houseNo && addr.street && addr.city) {
    return `${addr.houseNo}, ${addr.street}, ${addr.city}`;
  }
  if (addr.street) return addr.street;
  return "N/A";
};

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const [greeting, setGreeting] = useState("");
  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting("Good Morning");
    } else if (hour >= 12 && hour < 17) {
      setGreeting("Good Afternoon");
    } else if (hour >= 17 && hour < 21) {
      setGreeting("Good Evening");
    } else {
      setGreeting("Good Night");
    }
  }, []);

  const { stats, orders, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchAllOrders());
    dispatch(fetchOrderStats());
  }, [dispatch]);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers || 0,
      icon: <FaUsers />,
      color: "blue-card",
      growth: "+12%",
    },
    {
      title: "Orders",
      value: stats.totalOrders || 0,
      icon: <FaShoppingBag />,
      color: "green-card",
      growth: "+8%",
    },
    {
      title: "Services",
      value: stats.totalServices || 0,
      icon: <FaConciergeBell />,
      color: "purple-card",
      growth: "+5%",
    },
    {
      title: "Revenue",
      value: `₹${stats.totalRevenue || 0}`,
      icon: <FaMoneyBillWave />,
      color: "orange-card",
      growth: "+18%",
    },
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loader"></div>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <section className="dashboard">
      {/* Background */}

      <div className="dashboard-bg"></div>

      <div className="dashboard-container">
        {/* ================= HEADER ================= */}

        <header className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>

            <p>
              Welcome back 👋
              <br />
              Laundry Management System
            </p>
          </div>

          <Link to="/" className="visit-btn">
            Visit Website
          </Link>
        </header>

        {/* ================= HERO ================= */}

        <section className="hero-banner">
          <div className="hero-content">
            <h2>{greeting} Admin 👋</h2>

            <p>
              Monitor customers, orders, revenue and services from one place.
            </p>
          </div>

          <div className="hero-icon">
            <FaChartLine />
          </div>
        </section>

        {/* ================= STATS ================= */}

        <section className="dashboard-grid">
          {cards.map((card) => (
            <div key={card.title} className={`dashboard-card ${card.color}`}>
              <div className="card-top">
                <div className="card-icon">{card.icon}</div>

                <div className="growth">
                  <FaArrowUp />

                  {card.growth}
                </div>
              </div>

              <h3>{card.title}</h3>

              <h2>{card.value}</h2>

              <div className="progress">
                <div className="progress-bar"></div>
              </div>
            </div>
          ))}
        </section>

        {/* ================= OVERVIEW ================= */}

        <section className="overview-section">
          <div className="overview-card">
            <div className="overview-icon blue">
              <FaUsers />
            </div>

            <div>
              <h3>Customers</h3>

              <span>{stats.totalUsers || 0} Registered</span>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon green">
              <FaShoppingBag />
            </div>

            <div>
              <h3>Orders</h3>

              <span>{stats.totalOrders || 0} Orders</span>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon purple">
              <FaConciergeBell />
            </div>

            <div>
              <h3>Services</h3>

              <span>{stats.totalServices || 0} Services</span>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon orange">
              <FaMoneyBillWave />
            </div>

            <div>
              <h3>Revenue</h3>

              <span>₹{stats.totalRevenue || 0}</span>
            </div>
          </div>
        </section>

        {/* ================= ANALYTICS ================= */}

        <section className="analytics-grid">
          <div className="analytics-card">
            <div className="analytics-header">
              <h2>System Overview</h2>
            </div>

            <div className="analytics-body">
              <div className="analytics-item">
                <span>Total Users</span>

                <strong>{stats.totalUsers || 0}</strong>
              </div>

              <div className="analytics-item">
                <span>Total Orders</span>

                <strong>{stats.totalOrders || 0}</strong>
              </div>

              <div className="analytics-item">
                <span>Total Services</span>

                <strong>{stats.totalServices || 0}</strong>
              </div>

              <div className="analytics-item">
                <span>Total Revenue</span>

                <strong>₹{stats.totalRevenue || 0}</strong>
              </div>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-header">
              <h2>Quick Summary</h2>
            </div>

            <div className="summary-list">
              <div className="summary-item">
                <FaUserShield />

                <span>Admin Panel Active</span>
              </div>

              <div className="summary-item">
                <FaBoxOpen />

                <span>Orders Processing</span>
              </div>

              <div className="summary-item">
                <FaCog />

                <span>Services Running</span>
              </div>

              <div className="summary-item">
                <FaMoneyBillWave />

                <span>Revenue Growing</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= RECENT ORDERS ================= */}

        <section className="orders-section">
          <div className="section-header">
            <h2>Recent Orders</h2>

            <Link to="/admin/orders" className="view-all-btn">
              View All
            </Link>
          </div>

          <div className="table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Pickup Address</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {orders && orders.length > 0 ? (
                  orders.slice(0, 8).map((order) => {
                    const addr = getPickupAddress(order);
                    return (
                      <tr key={order._id}>
                        <td>
                          <strong>{getCustomerName(order)}</strong>
                        </td>
                        <td>{getServiceNames(order)}</td>
                        <td>
                          <span className="address-preview">
                            <FaMapMarkerAlt style={{ marginRight: 4, color: "#4f46e5" }} />
                            {getAddressDisplay(order)}
                          </span>
                        </td>
                        <td>₹{getTotalPrice(order)}</td>
                        <td>
                          <span
                            className={`status ${
                              getOrderStatus(order).toLowerCase() || "pending"
                            }`}
                          >
                            {getOrderStatus(order)}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-order">
                      No Orders Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= QUICK ACTIONS ================= */}

        <section className="quick-actions">
          <Link to="/admin/users" className="action-card">
            <FaUsers className="action-icon" />

            <h3>Manage Users</h3>

            <p>View, edit and manage all users.</p>
          </Link>

          <Link to="/admin/orders" className="action-card">
            <FaShoppingBag className="action-icon" />

            <h3>Manage Orders</h3>

            <p>Track customer orders and status.</p>
          </Link>

          <Link to="/admin/services" className="action-card">
            <FaConciergeBell className="action-icon" />

            <h3>Manage Services</h3>

            <p>Create and update laundry services.</p>
          </Link>

          <Link to="/admin/offers" className="action-card">
            <FaMoneyBillWave className="action-icon" />

            <h3>Manage Offers</h3>

            <p>Add discounts and promotional offers.</p>
          </Link>
        </section>

        {/* ================= FOOTER ================= */}

        <footer className="dashboard-footer">
          <div>
            <h3>Laundry Management Dashboard</h3>

            <p>Manage your customers, services and orders efficiently.</p>
          </div>

          <div className="footer-right">
            <span>© {new Date().getFullYear()} Laundry Admin</span>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default AdminDashboard;