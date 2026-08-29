import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchAllOrders, fetchOrderStats } from "../../redux/slices/adminSlice";
import {
  updateStatus,
  cancelOrder,
  // deleteOrder, // ✅ COMMENTED OUT - Delete functionality disabled
  clearCancelState,
} from "../../redux/slices/orderSlice";
import {
  FaEye,
  FaTrash,
  FaBan,
  FaCheck,
  FaTruck,
  FaMapMarkerAlt,
  FaPhone,
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaClock,
  FaInfoCircle,
  FaRupeeSign,
  FaBoxes,
  FaSync,
  FaFilter,
  FaTimes,
  FaExclamationTriangle,
  FaLocationArrow,
  FaFileAlt,
  FaFire,
} from "react-icons/fa";

import "./adminStyles/manageOrders.css";

// ✅ FIXED: Match Backend Status Values (Capitalized with spaces)
const statuses = [
  "Pending",
  "Confirmed",
  "Picked Up",
  "Washing",
  "Ironing",
  "Out For Delivery",
  "Delivered",
  "Cancelled",
];

const statusLabels = {
  Pending: "Pending",
  Confirmed: "Confirmed",
  "Picked Up": "Picked Up",
  Washing: "Washing",
  Ironing: "Ironing",
  "Out For Delivery": "Out For Delivery",
  Delivered: "Delivered",
  Cancelled: "Cancelled",
};

const statusColors = {
  Pending: "#f59e0b",
  Confirmed: "#3b82f6",
  "Picked Up": "#8b5cf6",
  Washing: "#ec4899",
  Ironing: "#f97316",
  "Out For Delivery": "#06b6d4",
  Delivered: "#22c55e",
  Cancelled: "#ef4444",
};

const statusIcons = {
  Pending: <FaClock />,
  Confirmed: <FaCheck />,
  "Picked Up": <FaTruck />,
  Washing: <FaBoxes />,
  Ironing: <FaBoxes />,
  "Out For Delivery": <FaTruck />,
  Delivered: <FaCheck />,
  Cancelled: <FaBan />,
};

// ==========================================
// SAFE HELPER FUNCTIONS
// ==========================================

const getPickupAddress = (order) => {
  if (!order) return null;

  if (order.pickupAddress && typeof order.pickupAddress === "object") {
    return order.pickupAddress;
  }

  if (typeof order.pickupAddress === "string") {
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

const getCustomerName = (order) => {
  if (!order) return "Guest User";
  if (order.user?.name) return order.user.name;
  const addr = getPickupAddress(order);
  if (addr?.fullName) return addr.fullName;
  return "Guest User";
};

const getCustomerPhone = (order) => {
  if (!order) return "N/A";
  if (order.user?.phoneNumber) return order.user.phoneNumber;
  if (order.user?.mobile) return order.user.mobile;
  const addr = getPickupAddress(order);
  if (addr?.phoneNumber) return addr.phoneNumber;
  return "N/A";
};

const getCustomerEmail = (order) => {
  if (!order) return "N/A";
  if (order.user?.email) return order.user.email;
  return "N/A";
};

const getPickupLocation = (order) => {
  if (!order) return null;
  if (order.pickupLocation && typeof order.pickupLocation === "object") {
    return order.pickupLocation;
  }
  if (typeof order.pickupLocation === "string") {
    try {
      return JSON.parse(order.pickupLocation);
    } catch {
      return null;
    }
  }
  return null;
};

const getOrderStatus = (order) => {
  return order?.status || "Pending";
};

const getTotalPrice = (order) => {
  return order?.totalAmount || order?.totalPrice || 0;
};

const getClothesImage = (order) => {
  return order?.clothesImage || null;
};

const getPickupDate = (order) => {
  return order?.pickupDate || "N/A";
};

const getPickupTime = (order) => {
  return order?.pickupTime || "N/A";
};

const getInstructions = (order) => {
  return order?.instructions || "";
};

const isNewOrder = (order) => {
  if (!order?.createdAt) return false;
  const now = new Date();
  const created = new Date(order.createdAt);
  const diffInHours = (now - created) / (1000 * 60 * 60);
  return diffInHours <= 24;
};

const getStatusCount = (orders, status) => {
  return orders.filter((o) => getOrderStatus(o) === status).length;
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ManageOrders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.admin);
  const { cancelLoading, cancelSuccess, cancelError } = useSelector(
    (state) => state.orders,
  );

  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [showOrderDetail, setShowOrderDetail] = useState(false);

  useEffect(() => {
    dispatch(fetchAllOrders());
    dispatch(fetchOrderStats());
  }, [dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearCancelState());
    };
  }, [dispatch]);

  useEffect(() => {
    if (cancelSuccess) {
      toast.success("Order cancelled successfully!");
      dispatch(clearCancelState());
      dispatch(fetchAllOrders());
      dispatch(fetchOrderStats());
    }
    if (cancelError) {
      toast.error(cancelError || "Failed to cancel order");
      dispatch(clearCancelState());
    }
  }, [cancelSuccess, cancelError, dispatch]);

  const filteredOrders = orders.filter((order) => {
    const orderStatus = getOrderStatus(order);
    const matchesFilter = filter === "all" || orderStatus === filter;
    const searchLower = searchTerm.toLowerCase();
    const addr = getPickupAddress(order);
    const matchesSearch =
      order._id?.toLowerCase().includes(searchLower) ||
      getCustomerName(order).toLowerCase().includes(searchLower) ||
      getCustomerEmail(order).toLowerCase().includes(searchLower) ||
      addr?.city?.toLowerCase().includes(searchLower) ||
      addr?.pincode?.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const changeStatus = async (id, status) => {
    if (status === "Cancelled") {
      setSelectedOrder(orders.find((o) => o._id === id));
      setShowCancelModal(true);
      return;
    }

    try {
      await dispatch(updateStatus({ id, status })).unwrap();
      toast.success(`Order status updated to ${status}`);
      dispatch(fetchAllOrders());
      dispatch(fetchOrderStats());
    } catch (error) {
      toast.error(error || "Failed to update status");
    }
  };

  const handleCancelOrder = async () => {
    if (!selectedOrder) return;

    try {
      await dispatch(cancelOrder(selectedOrder._id)).unwrap();
      setShowCancelModal(false);
      setCancelReason("");
      setSelectedOrder(null);
      dispatch(fetchAllOrders());
      dispatch(fetchOrderStats());
    } catch (error) {
      toast.error(error || "Failed to cancel order");
    }
  };

  // ==========================================
  // ⛔ DELETE FUNCTION - COMMENTED OUT
  // ==========================================
  /*
  const handleDeleteOrder = async () => {
    if (!selectedOrder) return;

    try {
      await dispatch(deleteOrder(selectedOrder._id)).unwrap();
      toast.success("Order deleted successfully!");
      setShowDeleteModal(false);
      setSelectedOrder(null);
      dispatch(fetchAllOrders());
      dispatch(fetchOrderStats());
    } catch (error) {
      toast.error(error || "Failed to delete order");
    }
  };
  */

  const openLocation = (latitude, longitude) => {
    if (latitude && longitude) {
      window.open(
        `https://www.google.com/maps?q=${latitude},${longitude}`,
        "_blank",
      );
    } else {
      toast.error("Location coordinates not available");
    }
  };

  const calculateRevenue = () => {
    return orders
      .filter((o) => getOrderStatus(o) !== "Cancelled")
      .reduce((sum, o) => sum + getTotalPrice(o), 0);
  };

  if (loading && orders.length === 0) {
    return (
      <div className="orders-loading">
        <div className="loading-spinner"></div>
        <p>Loading Orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-error">
        <FaExclamationTriangle />
        <p>{error}</p>
        <button onClick={() => dispatch(fetchAllOrders())}>Try Again</button>
      </div>
    );
  }

  return (
    <section className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <div>
            <h1>Manage Orders</h1>
            <p>Manage all customer laundry orders</p>
          </div>

          <div className="orders-actions">
            <button
              className="refresh-btn"
              onClick={() => {
                dispatch(fetchAllOrders());
                dispatch(fetchOrderStats());
              }}
            >
              <FaSync /> Refresh
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon">
              <FaBoxes />
            </div>
            <div className="stat-info">
              <h3>{orders.length}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          <div className="stat-card pending">
            <div className="stat-icon">
              <FaClock />
            </div>
            <div className="stat-info">
              <h3>{getStatusCount(orders, "Pending")}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card completed">
            <div className="stat-icon">
              <FaCheck />
            </div>
            <div className="stat-info">
              <h3>{getStatusCount(orders, "Delivered")}</h3>
              <p>Delivered</p>
            </div>
          </div>
          <div className="stat-card revenue">
            <div className="stat-icon">
              <FaRupeeSign />
            </div>
            <div className="stat-info">
              <h3>₹{calculateRevenue().toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="orders-filters">
          <div className="filter-group">
            <FaFilter className="filter-icon" />
            <select
              className="status-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Orders ({orders.length})</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status} ({getStatusCount(orders, status)})
                </option>
              ))}
            </select>
          </div>

          <div className="search-group">
            <input
              type="text"
              className="search-input"
              placeholder="Search by order ID, customer, city, pincode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                <FaTimes />
              </button>
            )}
          </div>
        </div>

        <div className="orders-grid">
          {filteredOrders.length === 0 ? (
            <div className="no-orders">
              <FaBoxes size={48} />
              <h3>No orders found</h3>
              <p>Try changing your filters or search term</p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const orderStatus = getOrderStatus(order);
              const pickupAddress = getPickupAddress(order);
              const pickupLocation = getPickupLocation(order);
              const customerName = getCustomerName(order);
              const customerPhone = getCustomerPhone(order);
              const customerEmail = getCustomerEmail(order);
              const isNew = isNewOrder(order);

              return (
                <div
                  className={`admin-order-card ${isNew ? "new-order" : ""}`}
                  key={order._id}
                >
                  {isNew && (
                    <div className="new-badge">
                      <FaFire className="new-icon" />
                      <span>NEW</span>
                    </div>
                  )}

                  <div className="order-header">
                    <div className="order-id">
                      <span className="id-label">Order #</span>
                      <span className="id-value">
                        {order._id?.slice(-8) || "N/A"}
                      </span>
                    </div>
                    <div
                      className="order-status-badge"
                      style={{
                        backgroundColor: statusColors[orderStatus] || "#6b7280",
                      }}
                    >
                      {statusIcons[orderStatus] || <FaClock />}
                      {orderStatus}
                    </div>
                  </div>

                  <div className="customer-section">
                    <div className="customer-info">
                      <FaUser className="info-icon" />
                      <div>
                        <h2>{customerName}</h2>
                        <p>
                          <FaEnvelope className="icon-small" /> {customerEmail}
                        </p>
                        <p>
                          <FaPhone className="icon-small" /> {customerPhone}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pickup-section">
                    <h3>
                      <FaMapMarkerAlt className="section-icon" /> Pickup Address
                    </h3>

                    {pickupAddress ? (
                      <div className="address-details">
                        <p className="address-name">
                          <FaUser className="icon-small" />{" "}
                          {pickupAddress.fullName || customerName}
                        </p>
                        <p className="address-phone">
                          <FaPhone className="icon-small" />
                          {pickupAddress.phoneNumber || customerPhone}
                        </p>
                        <p className="address-line">
                          <FaMapMarkerAlt className="icon-small" />
                          {pickupAddress.houseNo || "N/A"},{" "}
                          {pickupAddress.street || "N/A"}
                        </p>
                        {pickupAddress.landmark && (
                          <p className="address-landmark">
                            <FaInfoCircle className="icon-small" />
                            Landmark: {pickupAddress.landmark}
                          </p>
                        )}
                        <p className="address-location">
                          {pickupAddress.city || "N/A"},{" "}
                          {pickupAddress.state || "N/A"} -{" "}
                          {pickupAddress.pincode || "N/A"}
                        </p>

                        {pickupLocation &&
                          pickupLocation.latitude &&
                          pickupLocation.longitude && (
                            <button
                              className="location-btn"
                              onClick={() =>
                                openLocation(
                                  pickupLocation.latitude,
                                  pickupLocation.longitude,
                                )
                              }
                            >
                              <FaLocationArrow /> Open in Maps
                            </button>
                          )}
                      </div>
                    ) : (
                      <p className="no-address">No address available</p>
                    )}

                    {getPickupDate(order) !== "N/A" && (
                      <p className="pickup-info">
                        <FaCalendarAlt className="icon-small" />
                        <strong>Date:</strong> {getPickupDate(order)}
                      </p>
                    )}
                    {getPickupTime(order) !== "N/A" && (
                      <p className="pickup-info">
                        <FaClock className="icon-small" />
                        <strong>Time:</strong> {getPickupTime(order)}
                      </p>
                    )}
                    {getInstructions(order) && (
                      <p className="pickup-info instructions">
                        <FaInfoCircle className="icon-small" />
                        <strong>Instructions:</strong> {getInstructions(order)}
                      </p>
                    )}
                  </div>

                  {getClothesImage(order) && (
                    <div className="cloth-image-box">
                      <img
                        src={getClothesImage(order)}
                        alt="Clothes"
                        className="cloth-image"
                      />
                    </div>
                  )}

                  <div className="services-box">
                    <h3>
                      <FaBoxes className="section-icon" /> Ordered Services
                    </h3>
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <div key={index} className="service-item">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="service-image"
                            />
                          )}
                          <div className="service-details">
                            <h4>{item.title || item.name || "Service"}</h4>
                            <p className="service-price">₹{item.price || 0}</p>
                            <p className="service-quantity">
                              Quantity: {item.quantity || 1}
                            </p>
                            <p className="service-total">
                              Total: ₹{(item.price || 0) * (item.quantity || 1)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>No services in this order</p>
                    )}
                    <div className="order-total">
                      <span>Total Amount:</span>
                      <span className="total-amount">
                        ₹{getTotalPrice(order)}
                      </span>
                    </div>
                  </div>

                  <div className="order-footer">
                    <div className="order-summary">
                      <span className="item-count">
                        {order.items?.length || 0} Services
                      </span>
                    </div>

                    <div className="order-actions">
                      <select
                        value={orderStatus}
                        onChange={(e) =>
                          changeStatus(order._id, e.target.value)
                        }
                        className="status-select"
                        style={{
                          borderColor: statusColors[orderStatus] || "#6b7280",
                        }}
                        disabled={orderStatus === "Cancelled"}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      <button
                        className="action-btn view-btn"
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowOrderDetail(true);
                        }}
                        title="View Details"
                      >
                        <FaEye />
                      </button>

                      {orderStatus !== "Cancelled" && (
                        <button
                          className="action-btn cancel-btn"
                          onClick={() => {
                            setSelectedOrder(order);
                            setShowCancelModal(true);
                            setCancelReason("");
                          }}
                          title="Cancel Order"
                        >
                          <FaBan />
                        </button>
                      )}

                      {/* ========================================== */}
                      {/* ⛔ DELETE BUTTON - COMMENTED OUT */}
                      {/* ========================================== */}
                      {/*
                      <button
                        className="action-btn delete-btn"
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowDeleteModal(true);
                        }}
                        title="Delete Order"
                      >
                        <FaTrash />
                      </button>
                      */}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && selectedOrder && (
        <div
          className="modal-overlay"
          onClick={() => setShowCancelModal(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                <FaExclamationTriangle className="modal-icon" /> Cancel Order
              </h2>
              <button
                className="modal-close"
                onClick={() => setShowCancelModal(false)}
              >
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to cancel order #
                {selectedOrder._id?.slice(-8)}?
              </p>
              <p className="modal-warning">This action cannot be undone.</p>
              <div className="modal-input">
                <label>Reason for cancellation (optional):</label>
                <textarea
                  placeholder="Enter reason..."
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  rows="3"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="modal-btn cancel"
                onClick={() => setShowCancelModal(false)}
              >
                No, Keep Order
              </button>
              <button
                className="modal-btn confirm danger"
                onClick={handleCancelOrder}
                disabled={cancelLoading}
              >
                {cancelLoading ? "Cancelling..." : "Yes, Cancel Order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* ⛔ DELETE MODAL - COMMENTED OUT */}
      {/* ========================================== */}
      {/*
      {showDeleteModal && selectedOrder && (
        <div
          className="modal-overlay"
          onClick={() => setShowDeleteModal(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                <FaTrash className="modal-icon" /> Delete Order
              </h2>
              <button
                className="modal-close"
                onClick={() => setShowDeleteModal(false)}
              >
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to permanently delete order #
                {selectedOrder._id?.slice(-8)}?
              </p>
              <p className="modal-warning">
                This action cannot be undone and will remove all order data.
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="modal-btn cancel"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button
                className="modal-btn confirm danger"
                onClick={handleDeleteOrder}
                disabled={cancelLoading}
              >
                {cancelLoading ? "Deleting..." : "Yes, Delete Order"}
              </button>
            </div>
          </div>
        </div>
      )}
      */}

      {/* Order Detail Modal */}
      {showOrderDetail && selectedOrder && (
        <div
          className="modal-overlay"
          onClick={() => setShowOrderDetail(false)}
        >
          <div
            className="modal-content large"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>
                <FaFileAlt className="modal-icon" /> Order Details
              </h2>
              <button
                className="modal-close"
                onClick={() => setShowOrderDetail(false)}
              >
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-section">
                  <h3>Order Information</h3>
                  <p>
                    <strong>Order ID:</strong> {selectedOrder._id}
                  </p>
                  <p>
                    <strong>Status:</strong> {getOrderStatus(selectedOrder)}
                  </p>
                  <p>
                    <strong>Created:</strong>{" "}
                    {new Date(selectedOrder.createdAt).toLocaleString()}
                  </p>
                  <p>
                    <strong>Total:</strong> ₹{getTotalPrice(selectedOrder)}
                  </p>
                </div>

                <div className="detail-section">
                  <h3>Customer Information</h3>
                  <p>
                    <strong>Name:</strong> {getCustomerName(selectedOrder)}
                  </p>
                  <p>
                    <strong>Email:</strong> {getCustomerEmail(selectedOrder)}
                  </p>
                  <p>
                    <strong>Phone:</strong> {getCustomerPhone(selectedOrder)}
                  </p>
                </div>

                <div className="detail-section full">
                  <h3>Pickup Address</h3>
                  {(() => {
                    const addr = getPickupAddress(selectedOrder);
                    if (addr) {
                      return (
                        <>
                          <p>
                            <strong>Name:</strong> {addr.fullName || "N/A"}
                          </p>
                          <p>
                            <strong>Phone:</strong> {addr.phoneNumber || "N/A"}
                          </p>
                          <p>
                            <strong>Address:</strong> {addr.houseNo || "N/A"},{" "}
                            {addr.street || "N/A"}
                          </p>
                          {addr.landmark && (
                            <p>
                              <strong>Landmark:</strong> {addr.landmark}
                            </p>
                          )}
                          <p>
                            <strong>City:</strong> {addr.city || "N/A"}
                          </p>
                          <p>
                            <strong>State:</strong> {addr.state || "N/A"}
                          </p>
                          <p>
                            <strong>Pincode:</strong> {addr.pincode || "N/A"}
                          </p>
                        </>
                      );
                    }
                    return <p>No address available</p>;
                  })()}
                  {(() => {
                    const loc = getPickupLocation(selectedOrder);
                    if (loc && loc.latitude && loc.longitude) {
                      return (
                        <button
                          className="location-btn"
                          onClick={() =>
                            openLocation(loc.latitude, loc.longitude)
                          }
                        >
                          <FaLocationArrow /> View Location on Map
                        </button>
                      );
                    }
                    return null;
                  })()}
                </div>

                <div className="detail-section full">
                  <h3>Ordered Services</h3>
                  {selectedOrder.items && selectedOrder.items.length > 0 ? (
                    selectedOrder.items.map((item, index) => (
                      <div key={index} className="detail-item">
                        <span>{item.title || item.name || "Service"}</span>
                        <span>
                          ₹{item.price || 0} × {item.quantity || 1} = ₹
                          {(item.price || 0) * (item.quantity || 1)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p>No services in this order</p>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="modal-btn confirm"
                onClick={() => setShowOrderDetail(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ManageOrders;
