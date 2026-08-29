import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  Container,
  Grid,
  Card,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  Paper,
  Image,
  Divider,
  Loader,
  Center,
  SimpleGrid,
  useMantineTheme,
  useMantineColorScheme,
  Modal,
  Textarea,
  Tabs,
  SegmentedControl,
  ThemeIcon,
} from "@mantine/core";

import {
  FaBoxOpen,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaInfoCircle,
  FaTruck,
  FaShoppingBag,
  FaCheckCircle,
  FaUser,
  FaPhone,
  FaBan,
  FaExclamationTriangle,
  FaFilter,
  FaSpinner,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

import {
  fetchOrders,
  cancelOrder,
  clearCancelState,
} from "../redux/slices/orderSlice";

// ==========================================
// HELPER FUNCTIONS
// ==========================================

// Get status color
const getStatusColor = (status) => {
  const map = {
    Pending: "yellow",
    Confirmed: "blue",
    "Picked Up": "grape",
    Washing: "teal",
    Ironing: "green",
    "Out For Delivery": "orange",
    Delivered: "green",
    Cancelled: "red",
  };
  return map[status] || "gray";
};

// Get status icon
const getStatusIcon = (status) => {
  const map = {
    Pending: <FaClock size={12} />,
    Confirmed: <FaCheckCircle size={12} />,
    "Picked Up": <FaTruck size={12} />,
    Washing: <FaInfoCircle size={12} />,
    Ironing: <FaInfoCircle size={12} />,
    "Out For Delivery": <FaTruck size={12} />,
    Delivered: <FaCheckCircle size={12} />,
    Cancelled: <FaBan size={12} />,
  };
  return map[status] || null;
};

// Check if order can be cancelled (Pending or Confirmed only)
const canCancelOrder = (status) => {
  return status === "Pending" || status === "Confirmed";
};

// Check if order is active (not completed or cancelled)
const isActiveOrder = (status) => {
  return status !== "Delivered" && status !== "Cancelled";
};

// Check if order is completed
const isCompletedOrder = (status) => {
  return status === "Delivered";
};

// ==========================================
// GET PICKUP ADDRESS DISPLAY
// ==========================================
const getPickupAddressDisplay = (order) => {
  if (!order) return "N/A";

  if (typeof order.pickupAddress === "string") {
    return order.pickupAddress;
  }

  if (order.pickupAddress && typeof order.pickupAddress === "object") {
    const addr = order.pickupAddress;
    let address = "";

    if (addr.houseNo) address += addr.houseNo;
    if (addr.street) address += address ? `, ${addr.street}` : addr.street;
    if (addr.landmark)
      address += address ? `, ${addr.landmark}` : addr.landmark;
    if (addr.city) address += address ? `, ${addr.city}` : addr.city;
    if (addr.state) address += address ? `, ${addr.state}` : addr.state;
    if (addr.pincode) address += address ? ` - ${addr.pincode}` : addr.pincode;

    return address || "N/A";
  }

  return "N/A";
};

// ==========================================
// GET CUSTOMER NAME
// ==========================================
const getCustomerName = (order) => {
  if (!order) return "Guest";
  if (order.user?.name) return order.user.name;
  if (order.pickupAddress?.fullName) return order.pickupAddress.fullName;
  return "Guest";
};

// ==========================================
// GET CUSTOMER PHONE
// ==========================================
const getCustomerPhone = (order) => {
  if (!order) return "N/A";
  if (order.user?.mobile) return order.user.mobile;
  if (order.user?.phoneNumber) return order.user.phoneNumber;
  if (order.pickupAddress?.phoneNumber) return order.pickupAddress.phoneNumber;
  return "N/A";
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const MyOrders = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { orders, loading, error, cancelLoading, cancelSuccess, cancelError } =
    useSelector((state) => state.orders);

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [filterTab, setFilterTab] = useState("all");

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  // Clear cancel states on unmount
  useEffect(() => {
    return () => {
      dispatch(clearCancelState());
    };
  }, [dispatch]);

  // Handle cancel success/error
  useEffect(() => {
    if (cancelSuccess) {
      toast.success("✅ Order cancelled successfully!");
      dispatch(clearCancelState());
      dispatch(fetchOrders());
      setShowCancelModal(false);
      setCancelReason("");
      setSelectedOrderId(null);
    }
    if (cancelError) {
      toast.error(cancelError || "❌ Failed to cancel order");
      dispatch(clearCancelState());
    }
  }, [cancelSuccess, cancelError, dispatch]);

  const handleCancelClick = (orderId) => {
    setSelectedOrderId(orderId);
    setCancelReason("");
    setShowCancelModal(true);
  };

  const handleCancelOrder = async () => {
    if (!selectedOrderId) return;

    try {
      await dispatch(cancelOrder(selectedOrderId)).unwrap();
      // Success will be handled by useEffect
    } catch (error) {
      // Error will be handled by useEffect
    }
  };

  // ==========================================
  // FILTER ORDERS
  // ==========================================
  const getFilteredOrders = () => {
    switch (filterTab) {
      case "active":
        return orders.filter((order) => isActiveOrder(order.status));
      case "completed":
        return orders.filter((order) => isCompletedOrder(order.status));
      case "cancelled":
        return orders.filter((order) => order.status === "Cancelled");
      default:
        return orders;
    }
  };

  const filteredOrders = getFilteredOrders();

  // Get counts for tabs
  const getCounts = () => {
    const active = orders.filter((o) => isActiveOrder(o.status)).length;
    const completed = orders.filter((o) => isCompletedOrder(o.status)).length;
    const cancelled = orders.filter((o) => o.status === "Cancelled").length;
    return { active, completed, cancelled, total: orders.length };
  };

  const counts = getCounts();

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">
            Loading Orders...
          </Text>
        </Stack>
      </Center>
    );
  }

  if (error) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="red" ta="center" size="lg">
            {error}
          </Text>
        </Paper>
      </Center>
    );
  }

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark ? "#0a0a12" : "#f5f7fb",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>
        {/* ===== HEADER ===== */}
        <Stack align="center" mb="md" gap="xs">
          <Title
            order={1}
            style={{
              fontSize: "clamp(32px, 4vw, 44px)",
              fontWeight: 900,
              color: isDark ? "white" : "#1a1a2e",
            }}
          >
            My Orders
          </Title>
          <Text size="sm" c="dimmed">
            Track all your laundry orders
          </Text>
        </Stack>

        {/* ===== FILTER TABS ===== */}
        <Paper
          radius="xl"
          p="md"
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
          }}
        >
          <Group justify="space-between" align="center" wrap="wrap">
            <SegmentedControl
              value={filterTab}
              onChange={setFilterTab}
              data={[
                {
                  value: "all",
                  label: (
                    <Group gap="xs">
                      <FaBoxOpen size={14} />
                      <Text size="sm" fw={600}>
                        All ({counts.total})
                      </Text>
                    </Group>
                  ),
                },
                {
                  value: "active",
                  label: (
                    <Group gap="xs">
                      <FaSpinner size={14} color="#f59e0b" />
                      <Text size="sm" fw={600}>
                        Active ({counts.active})
                      </Text>
                    </Group>
                  ),
                },
                {
                  value: "completed",
                  label: (
                    <Group gap="xs">
                      <FaCheck size={14} color="#22c55e" />
                      <Text size="sm" fw={600}>
                        Completed ({counts.completed})
                      </Text>
                    </Group>
                  ),
                },
                {
                  value: "cancelled",
                  label: (
                    <Group gap="xs">
                      <FaTimes size={14} color="#ef4444" />
                      <Text size="sm" fw={600}>
                        Cancelled ({counts.cancelled})
                      </Text>
                    </Group>
                  ),
                },
              ]}
              radius="xl"
              size="md"
              color="blue"
              styles={{
                root: {
                  background: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9",
                },
                label: {
                  padding: "8px 16px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                  },
                },
              }}
            />

            <Badge
              size="lg"
              radius="xl"
              variant="light"
              color="blue"
              style={{
                padding: "8px 16px",
              }}
            >
              {filteredOrders.length}{" "}
              {filterTab === "all" ? "Total" : filterTab} Orders
            </Badge>
          </Group>
        </Paper>

        {filteredOrders.length === 0 ? (
          <Paper
            radius="xl"
            p={{ base: 40, md: 60 }}
            ta="center"
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            }}
          >
            <Stack align="center" gap="sm">
              <FaBoxOpen
                size={64}
                style={{ color: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db" }}
              />
              <Title order={2} style={{ fontSize: "clamp(24px, 2.5vw, 32px)" }}>
                No {filterTab !== "all" ? filterTab : ""} Orders Found
              </Title>
              <Text size="sm" c="dimmed">
                {filterTab === "all"
                  ? "You haven't placed any orders yet."
                  : `You don't have any ${filterTab} orders.`}
              </Text>
              {filterTab === "all" && (
                <Button
                  component={Link}
                  to="/services"
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  radius="xl"
                  size="lg"
                  mt="md"
                >
                  Browse Services
                </Button>
              )}
            </Stack>
          </Paper>
        ) : (
          <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg">
            {filteredOrders.map((order) => {
              const addressDisplay = getPickupAddressDisplay(order);
              const customerName = getCustomerName(order);
              const customerPhone = getCustomerPhone(order);
              const orderStatus = order.status || "Pending";
              const isCancellable =
                canCancelOrder(orderStatus) && orderStatus !== "Cancelled";

              return (
                <Card
                  key={order._id}
                  radius="xl"
                  p={0}
                  style={{
                    overflow: "hidden",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    border: `1px solid ${
                      isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"
                    }`,
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-8px) scale(1.02)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 60px rgba(79, 70, 229, 0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* ===== CANCELLED BADGE OVERLAY ===== */}
                  {orderStatus === "Cancelled" && (
                    <Box
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "rgba(0,0,0,0.3)",
                        backdropFilter: "blur(2px)",
                        zIndex: 5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "16px",
                      }}
                    >
                      <Badge
                        size="xl"
                        radius="xl"
                        color="red"
                        variant="filled"
                        style={{
                          fontSize: 24,
                          padding: "12px 30px",
                          fontWeight: 900,
                          textTransform: "uppercase",
                          letterSpacing: 2,
                          boxShadow: "0 4px 30px rgba(239, 68, 68, 0.4)",
                        }}
                      >
                        <FaBan size={20} style={{ marginRight: 10 }} />
                        Cancelled
                      </Badge>
                    </Box>
                  )}

                  {/* ===== ACTIVE BADGE ===== */}
                  {isActiveOrder(orderStatus) && orderStatus !== "Pending" && (
                    <Badge
                      size="md"
                      radius="xl"
                      color="blue"
                      variant="light"
                      style={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        zIndex: 2,
                        fontWeight: 600,
                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                      }}
                    >
                      <FaSpinner size={12} style={{ marginRight: 6 }} />
                      In Progress
                    </Badge>
                  )}

                  <Card.Section style={{ position: "relative" }}>
                    <Image
                      src={
                        order.clothesImage ||
                        order.items?.[0]?.image ||
                        "https://placehold.co/600x400/4f46e5/white?text=No+Image"
                      }
                      alt="Order"
                      height={200}
                      fit="cover"
                      style={{
                        transition: "transform 0.6s ease",
                        filter:
                          orderStatus === "Cancelled"
                            ? "grayscale(100%)"
                            : "none",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    />

                    {/* Status Badge */}
                    <Badge
                      size="lg"
                      radius="xl"
                      color={getStatusColor(orderStatus)}
                      variant="light"
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        padding: "6px 16px",
                        fontWeight: 600,
                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                      }}
                      leftSection={getStatusIcon(orderStatus)}
                    >
                      {orderStatus}
                    </Badge>

                    {/* Price Badge */}
                    <Badge
                      size="lg"
                      radius="xl"
                      variant="gradient"
                      gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                      style={{
                        position: "absolute",
                        bottom: 12,
                        right: 12,
                        padding: "6px 18px",
                        fontSize: 18,
                        fontWeight: 700,
                        boxShadow: "0 4px 15px rgba(79, 70, 229, 0.3)",
                      }}
                    >
                      ₹{order.totalPrice || order.totalAmount || 0}
                    </Badge>
                  </Card.Section>

                  <Box
                    p="md"
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Order Info */}
                    <Group justify="space-between" align="center" mb="xs">
                      <Title
                        order={3}
                        style={{
                          fontSize: "clamp(16px, 1.2vw, 20px)",
                          fontWeight: 700,
                          color: isDark ? "white" : "#1a1a2e",
                        }}
                      >
                        Laundry Order
                      </Title>
                      <Badge size="sm" radius="xl" variant="light" color="blue">
                        #{order._id?.slice(-6) || "N/A"}
                      </Badge>
                    </Group>

                    {/* Customer Info */}
                    <Group gap="xs" mb="xs">
                      <FaUser size={12} color="#4f46e5" />
                      <Text size="xs" c={isDark ? "gray.4" : "gray.7"}>
                        {customerName}
                      </Text>
                      <FaPhone size={12} color="#4f46e5" />
                      <Text size="xs" c={isDark ? "gray.4" : "gray.7"}>
                        {customerPhone}
                      </Text>
                    </Group>

                    <Divider mb="sm" />

                    {/* Services */}
                    <Box mb="sm">
                      <Text size="xs" fw={600} c="dimmed" tt="uppercase" mb={4}>
                        Services
                      </Text>
                      <Stack gap={4}>
                        {order.items?.slice(0, 3).map((item, index) => (
                          <Group key={index} justify="space-between">
                            <Text size="sm" c={isDark ? "gray.4" : "gray.7"}>
                              {item.title}
                            </Text>
                            <Text size="sm" fw={600} c="blue">
                              x{item.quantity}
                            </Text>
                          </Group>
                        ))}
                        {order.items?.length > 3 && (
                          <Text size="xs" c="dimmed">
                            +{order.items.length - 3} more services
                          </Text>
                        )}
                      </Stack>
                    </Box>

                    <Divider mb="sm" />

                    {/* Pickup Details */}
                    <Box mb="sm" style={{ flex: 1 }}>
                      <Group gap="xs" mb={4}>
                        <FaMapMarkerAlt size={12} color="#4f46e5" />
                        <Text size="xs" fw={600} c="dimmed">
                          Pickup Address
                        </Text>
                      </Group>
                      <Text
                        size="xs"
                        c={isDark ? "gray.4" : "gray.7"}
                        style={{ paddingLeft: 20 }}
                      >
                        {addressDisplay}
                      </Text>

                      <Group gap="md" mt={4}>
                        {order.pickupDate && (
                          <Group gap="xs">
                            <FaCalendarAlt size={10} color="#4f46e5" />
                            <Text size="xs" c="dimmed">
                              {order.pickupDate}
                            </Text>
                          </Group>
                        )}
                        {order.pickupTime && (
                          <Group gap="xs">
                            <FaClock size={10} color="#4f46e5" />
                            <Text size="xs" c="dimmed">
                              {order.pickupTime}
                            </Text>
                          </Group>
                        )}
                      </Group>

                      {order.instructions && (
                        <Text
                          size="xs"
                          c="dimmed"
                          mt={4}
                          style={{ paddingLeft: 20 }}
                        >
                          📝 {order.instructions}
                        </Text>
                      )}
                    </Box>

                    <Divider mb="sm" />

                    {/* Date */}
                    <Text size="xs" c="dimmed" mb="sm">
                      Ordered on{" "}
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </Text>

                    {/* Buttons */}
                    <Group gap="sm">
                      <Button
                        component={Link}
                        to={`/orders/${order._id}`}
                        variant="light"
                        color="blue"
                        radius="xl"
                        size="sm"
                        style={{ flex: 1 }}
                        disabled={orderStatus === "Cancelled"}
                      >
                        View Details
                      </Button>

                      {/* ===== CANCEL BUTTON ===== */}
                      {isCancellable && (
                        <Button
                          onClick={() => handleCancelClick(order._id)}
                          variant="gradient"
                          gradient={{ from: "#ef4444", to: "#dc2626" }}
                          radius="xl"
                          size="sm"
                          leftSection={<FaBan size={14} />}
                          style={{ flex: 1 }}
                          disabled={cancelLoading}
                        >
                          {cancelLoading && selectedOrderId === order._id
                            ? "Cancelling..."
                            : "Cancel"}
                        </Button>
                      )}

                      {orderStatus !== "Cancelled" && !isCancellable && (
                        <Button
                          component={Link}
                          to={`/track-order/${order._id}`}
                          variant="gradient"
                          gradient={{ from: "#22c55e", to: "#16a34a" }}
                          radius="xl"
                          size="sm"
                          leftSection={<FaTruck size={14} />}
                          style={{ flex: 1 }}
                        >
                          Track Order
                        </Button>
                      )}
                    </Group>

                    {/* Cancellation Info */}
                    {orderStatus === "Cancelled" && order.cancelledReason && (
                      <Text
                        size="xs"
                        c="dimmed"
                        mt="sm"
                        style={{ fontStyle: "italic" }}
                      >
                        Reason: {order.cancelledReason}
                      </Text>
                    )}
                  </Box>
                </Card>
              );
            })}
          </SimpleGrid>
        )}

        {/* ===== CANCEL CONFIRMATION MODAL ===== */}
        <Modal
          opened={showCancelModal}
          onClose={() => {
            setShowCancelModal(false);
            setCancelReason("");
            setSelectedOrderId(null);
          }}
          title={
            <Group gap="sm">
              <FaExclamationTriangle size={20} color="#ef4444" />
              <Text fw={700} size="lg">
                Cancel Order
              </Text>
            </Group>
          }
          radius="xl"
          size="md"
          centered
          overlayProps={{
            backgroundOpacity: 0.55,
            blur: 3,
          }}
        >
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Are you sure you want to cancel this order? This action cannot be
              undone.
            </Text>

            <Textarea
              label="Reason for cancellation (optional)"
              placeholder="Why are you cancelling this order?"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              minRows={2}
              radius="md"
            />

            <Group gap="sm" mt="md">
              <Button
                variant="subtle"
                color="gray"
                radius="xl"
                onClick={() => {
                  setShowCancelModal(false);
                  setCancelReason("");
                  setSelectedOrderId(null);
                }}
                style={{ flex: 1 }}
              >
                Keep Order
              </Button>
              <Button
                variant="gradient"
                gradient={{ from: "#ef4444", to: "#dc2626" }}
                radius="xl"
                onClick={handleCancelOrder}
                loading={cancelLoading}
                style={{ flex: 1 }}
              >
                Yes, Cancel Order
              </Button>
            </Group>
          </Stack>
        </Modal>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Manage all your laundry orders
          </Text>
          <Text size="xs" c="dimmed">
            {filteredOrders.length} {filterTab} orders • {orders.length} total
          </Text>
        </Group>
      </Container>
    </Box>
  );
};

export default MyOrders;
