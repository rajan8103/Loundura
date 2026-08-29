import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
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
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Stepper,
  Progress,
  SimpleGrid,
} from "@mantine/core";

import {
  FaTruck,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaShoppingBag,
  FaRupeeSign,
  FaArrowLeft,
  FaBoxOpen,
  FaUser,
  FaPhone,
} from "react-icons/fa";

import { fetchOrderById } from "../redux/slices/orderSlice";

const steps = [
  "Pending",
  "Confirmed",
  "Picked Up",
  "Washing",
  "Ironing",
  "Out For Delivery",
  "Delivered",
];

const getStatusColor = (status) => {
  const map = {
    Pending: "yellow",
    Confirmed: "blue",
    "Picked Up": "grape",
    Washing: "indigo",
    Ironing: "pink",
    "Out For Delivery": "orange",
    Delivered: "green",
    Cancelled: "red",
  };
  return map[status] || "gray";
};

const getStatusIcon = (status) => {
  const map = {
    Pending: <FaClock size={14} />,
    Confirmed: <FaCheckCircle size={14} />,
    "Picked Up": <FaTruck size={14} />,
    Washing: <FaBoxOpen size={14} />,
    Ironing: <FaBoxOpen size={14} />,
    "Out For Delivery": <FaTruck size={14} />,
    Delivered: <FaCheckCircle size={14} />,
    Cancelled: <FaClock size={14} />,
  };
  return map[status] || null;
};

// ==========================================
// HELPER FUNCTIONS - FIXED
// ==========================================

// Format pickup address object to string
const getAddressDisplay = (order) => {
  if (!order) return "N/A";
  
  // If pickupAddress is a string, return it directly
  if (typeof order.pickupAddress === 'string') {
    return order.pickupAddress;
  }
  
  // If pickupAddress is an object, format it
  if (order.pickupAddress && typeof order.pickupAddress === 'object') {
    const addr = order.pickupAddress;
    let address = "";
    
    if (addr.fullName) address += addr.fullName;
    if (addr.phoneNumber) address += address ? `, ${addr.phoneNumber}` : addr.phoneNumber;
    if (addr.houseNo) address += address ? `, ${addr.houseNo}` : addr.houseNo;
    if (addr.street) address += address ? `, ${addr.street}` : addr.street;
    if (addr.landmark) address += address ? `, ${addr.landmark}` : addr.landmark;
    if (addr.city) address += address ? `, ${addr.city}` : addr.city;
    if (addr.state) address += address ? `, ${addr.state}` : addr.state;
    if (addr.pincode) address += address ? ` - ${addr.pincode}` : addr.pincode;
    
    return address || "N/A";
  }
  
  return "N/A";
};

// Get customer name
const getCustomerName = (order) => {
  if (!order) return "Guest";
  if (order.user?.name) return order.user.name;
  if (order.pickupAddress?.fullName) return order.pickupAddress.fullName;
  return "Guest";
};

// Get customer phone
const getCustomerPhone = (order) => {
  if (!order) return "N/A";
  if (order.user?.mobile) return order.user.mobile;
  if (order.user?.phoneNumber) return order.user.phoneNumber;
  if (order.pickupAddress?.phoneNumber) return order.pickupAddress.phoneNumber;
  return "N/A";
};

// Get total price safely
const getTotalPrice = (order) => {
  return order?.totalPrice || order?.totalAmount || 0;
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const TrackOrder = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const {
    selectedOrder: order,
    loading,
    error,
  } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrderById(id));
  }, [dispatch, id]);

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">
            Loading Order...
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

  if (!order) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="dimmed" ta="center" size="lg">
            Order not found.
          </Text>
        </Paper>
      </Center>
    );
  }

  const currentIndex = steps.indexOf(order.status);
  const addressDisplay = getAddressDisplay(order);
  const customerName = getCustomerName(order);
  const customerPhone = getCustomerPhone(order);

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
        <Paper
          radius="xl"
          p={{ base: 20, md: 30 }}
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
          }}
        >
          <Group justify="space-between" align="center" wrap="wrap">
            <Stack gap={4}>
              <Group gap="sm">
                <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                  <FaTruck size={16} />
                </ThemeIcon>
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(24px, 3vw, 36px)",
                    fontWeight: 900,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Track Your Order
                </Title>
              </Group>
              <Group gap="sm" align="center">
                <Text size="sm" c="dimmed">
                  Order ID:
                </Text>
                <Badge size="md" radius="xl" variant="light" color="blue">
                  {order._id}
                </Badge>
              </Group>
            </Stack>

            <Badge
              size="xl"
              radius="xl"
              color={getStatusColor(order.status)}
              variant="light"
              leftSection={getStatusIcon(order.status)}
              style={{
                padding: "8px 24px",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              {order.status}
            </Badge>
          </Group>
        </Paper>

        {/* ===== TIMELINE ===== */}
        <Paper
          radius="xl"
          p={{ base: 24, md: 35 }}
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            style={{
              position: "absolute",
              top: -100,
              right: -100,
              width: 300,
              height: 300,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(79, 70, 229, 0.02) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <Title
            order={3}
            mb="xl"
            style={{
              fontSize: "clamp(18px, 1.3vw, 24px)",
              fontWeight: 700,
              color: isDark ? "white" : "#1a1a2e",
            }}
          >
            <Group gap="sm">
              <FaClock size={18} color="#4f46e5" />
              Order Progress
            </Group>
          </Title>

          <Stepper
            active={currentIndex}
            orientation="vertical"
            color="green"
            iconSize={40}
            styles={{
              stepBody: {
                marginLeft: 8,
              },
              stepIcon: {
                borderWidth: 3,
                borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e9ecef",
                backgroundColor: isDark ? "rgba(255,255,255,0.03)" : "white",
                transition: "all 0.4s ease",
              },
              step: {
                padding: "8px 0",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateX(4px)",
                },
              },
              separator: {
                marginLeft: 18,
                width: 2,
                background: isDark ? "rgba(255,255,255,0.05)" : "#e9ecef",
              },
              separatorActive: {
                background: "linear-gradient(180deg, #22c55e, #16a34a)",
              },
            }}
          >
            {steps.map((step, index) => {
              const isCompleted = index < currentIndex;
              const isActive = index === currentIndex;

              return (
                <Stepper.Step
                  key={step}
                  label={
                    <Text
                      fw={isActive ? 700 : isCompleted ? 600 : 500}
                      size={isActive ? "md" : "sm"}
                      style={{
                        color: isCompleted
                          ? "#22c55e"
                          : isActive
                            ? "#4f46e5"
                            : isDark
                              ? "rgba(255,255,255,0.5)"
                              : "#6b7280",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {step}
                    </Text>
                  }
                  description={
                    isActive ? (
                      <Text
                        size="xs"
                        style={{
                          color: "#4f46e5",
                          animation: "fadeIn 0.5s ease",
                        }}
                      >
                        <Group gap="xs">
                          <FaTruck size={12} color="#4f46e5" />
                          <span>Current Status</span>
                        </Group>
                      </Text>
                    ) : null
                  }
                  completed={isCompleted}
                  icon={
                    isCompleted ? (
                      <ThemeIcon
                        size={36}
                        radius="xl"
                        color="green"
                        variant="filled"
                      >
                        <FaCheckCircle size={18} />
                      </ThemeIcon>
                    ) : isActive ? (
                      <ThemeIcon
                        size={36}
                        radius="xl"
                        color="blue"
                        variant="filled"
                      >
                        <FaTruck size={18} />
                      </ThemeIcon>
                    ) : (
                      <Text size="sm" fw={700} c="dimmed">
                        {index + 1}
                      </Text>
                    )
                  }
                />
              );
            })}
          </Stepper>

          <style>
            {`
              @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}
          </style>

          <Box mt="xl">
            <Group justify="space-between" mb="xs">
              <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                Progress
              </Text>
              <Text size="sm" fw={700} c="blue">
                {Math.round((currentIndex / (steps.length - 1)) * 100)}%
              </Text>
            </Group>
            <Progress
              value={(currentIndex / (steps.length - 1)) * 100}
              size="md"
              radius="xl"
              color="green"
              style={{
                background: isDark ? "rgba(255,255,255,0.05)" : "#e9ecef",
                transition: "all 0.5s ease",
              }}
            />
          </Box>
        </Paper>

        {/* ===== TWO COLUMN LAYOUT ===== */}
        <Grid gutter="xl">
          {/* ===== LEFT COLUMN - Pickup & Services ===== */}
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              {/* Pickup Details */}
              <Paper
                radius="xl"
                p={{ base: 20, md: 28 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 8px 30px rgba(79, 70, 229, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Group gap="sm" mb="md">
                  <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                    <FaMapMarkerAlt size={16} />
                  </ThemeIcon>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 22px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                    }}
                  >
                    Pickup Information
                  </Title>
                </Group>

                <Divider mb="md" />

                <Stack gap="sm">
                  {/* Customer Name */}
                  <Box
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                    }}
                  >
                    <Group gap="xs" mb={2}>
                      <FaUser size={14} color="#4f46e5" />
                      <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                        Customer
                      </Text>
                    </Group>
                    <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                      {customerName}
                    </Text>
                  </Box>

                  {/* Phone */}
                  <Box
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                    }}
                  >
                    <Group gap="xs" mb={2}>
                      <FaPhone size={14} color="#4f46e5" />
                      <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                        Phone
                      </Text>
                    </Group>
                    <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                      {customerPhone}
                    </Text>
                  </Box>

                  {/* Address */}
                  <Box
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                    }}
                  >
                    <Group gap="xs" mb={2}>
                      <FaMapMarkerAlt size={14} color="#4f46e5" />
                      <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                        Address
                      </Text>
                    </Group>
                    <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                      {addressDisplay}
                    </Text>
                  </Box>

                  <Group grow>
                    <Box
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        background: isDark
                          ? "rgba(255,255,255,0.02)"
                          : "#f8f9fa",
                      }}
                    >
                      <Group gap="xs" mb={2}>
                        <FaCalendarAlt size={14} color="#4f46e5" />
                        <Text
                          size="sm"
                          fw={600}
                          c={isDark ? "white" : "#1a1a2e"}
                        >
                          Date
                        </Text>
                      </Group>
                      <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                        {order.pickupDate || "N/A"}
                      </Text>
                    </Box>

                    <Box
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        background: isDark
                          ? "rgba(255,255,255,0.02)"
                          : "#f8f9fa",
                      }}
                    >
                      <Group gap="xs" mb={2}>
                        <FaClock size={14} color="#4f46e5" />
                        <Text
                          size="sm"
                          fw={600}
                          c={isDark ? "white" : "#1a1a2e"}
                        >
                          Time
                        </Text>
                      </Group>
                      <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                        {order.pickupTime || "N/A"}
                      </Text>
                    </Box>
                  </Group>

                  {order.instructions && (
                    <Box
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        background: isDark
                          ? "rgba(255,255,255,0.02)"
                          : "#f8f9fa",
                      }}
                    >
                      <Group gap="xs" mb={2}>
                        <FaBoxOpen size={14} color="#4f46e5" />
                        <Text
                          size="sm"
                          fw={600}
                          c={isDark ? "white" : "#1a1a2e"}
                        >
                          Instructions
                        </Text>
                      </Group>
                      <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                        {order.instructions}
                      </Text>
                    </Box>
                  )}
                </Stack>
              </Paper>

              {/* Ordered Services */}
              <Paper
                radius="xl"
                p={{ base: 20, md: 28 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 8px 30px rgba(79, 70, 229, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Group gap="sm" mb="md">
                  <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                    <FaShoppingBag size={16} />
                  </ThemeIcon>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 22px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                    }}
                  >
                    Ordered Services
                  </Title>
                  <Badge size="sm" radius="xl" variant="light" color="blue">
                    {order.items?.length || 0}
                  </Badge>
                </Group>

                <Divider mb="md" />

                <Stack gap="sm">
                  {order.items?.map((item, index) => (
                    <Paper
                      key={item.service || index}
                      radius="md"
                      p="sm"
                      style={{
                        background: isDark
                          ? "rgba(255,255,255,0.02)"
                          : "#f8f9fa",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"}`,
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(79, 70, 229, 0.2)";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = isDark
                          ? "rgba(255,255,255,0.03)"
                          : "rgba(0,0,0,0.04)";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      <Group gap="md" align="center" wrap="nowrap">
                        {/* ===== IMAGE ===== */}
                        <Box
                          style={{
                            width: "30%",
                            maxWidth: 100,
                            minWidth: 60,
                            flexShrink: 0,
                            borderRadius: 8,
                            overflow: "hidden",
                            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                            aspectRatio: "1/1",
                            position: "relative",
                          }}
                        >
                          <Image
                            src={
                              item.image ||
                              "https://placehold.co/200/4f46e5/white?text=No+Image"
                            }
                            alt={item.title}
                            width="100%"
                            height="100%"
                            fit="cover"
                            style={{
                              transition: "transform 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = "scale(1.08)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = "scale(1)";
                            }}
                          />
                        </Box>

                        {/* ===== DETAILS ===== */}
                        <Box style={{ flex: 1, minWidth: 0 }}>
                          <Text
                            fw={600}
                            size="sm"
                            c={isDark ? "white" : "#1a1a2e"}
                            style={{
                              fontSize: "clamp(14px, 0.9vw, 16px)",
                              marginBottom: 2,
                              lineHeight: 1.3,
                            }}
                          >
                            {item.title}
                          </Text>
                          <Group gap="xs" wrap="wrap">
                            <Text size="xs" c="dimmed">
                              ₹{item.price}
                            </Text>
                            <Text size="xs" c="dimmed">
                              ×
                            </Text>
                            <Text size="xs" c="dimmed">
                              {item.quantity}
                            </Text>
                            <Text
                              size="xs"
                              c="dimmed"
                              style={{ marginLeft: 4 }}
                            >
                              =
                            </Text>
                            <Text
                              size="sm"
                              fw={700}
                              style={{
                                color: "#4f46e5",
                                fontSize: "clamp(14px, 0.9vw, 16px)",
                              }}
                            >
                              ₹{item.price * item.quantity}
                            </Text>
                          </Group>
                        </Box>
                      </Group>
                    </Paper>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          </Grid.Col>

          {/* ===== RIGHT COLUMN - Image & Total ===== */}
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap="lg">
              {/* Clothes Image */}
              {order.clothesImage && (
                <Paper
                  radius="xl"
                  p={{ base: 20, md: 28 }}
                  style={{
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  }}
                >
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 22px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                      marginBottom: 16,
                    }}
                  >
                    <Group gap="sm">
                      <FaBoxOpen size={18} color="#4f46e5" />
                      Clothes Image
                    </Group>
                  </Title>

                  <Divider mb="md" />

                  <Image
                    src={order.clothesImage}
                    alt="Clothes"
                    radius="md"
                    fit="cover"
                    style={{
                      maxHeight: 280,
                      width: "100%",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                      transition: "transform 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.02)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  />
                </Paper>
              )}

              {/* Total Amount */}
              <Paper
                radius="xl"
                p={{ base: 20, md: 28 }}
                style={{
                  background:
                    "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Box
                  style={{
                    position: "absolute",
                    top: -50,
                    right: -50,
                    width: 150,
                    height: 150,
                    borderRadius: "50%",
                    background: "rgba(79, 70, 229, 0.05)",
                    pointerEvents: "none",
                  }}
                />
                <Box
                  style={{
                    position: "absolute",
                    bottom: -50,
                    left: -50,
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: "rgba(124, 58, 237, 0.04)",
                    pointerEvents: "none",
                  }}
                />

                <Stack
                  align="center"
                  gap={4}
                  style={{ position: "relative", zIndex: 1 }}
                >
                  <Text size="sm" c="rgba(255,255,255,0.7)" fw={500}>
                    Total Amount
                  </Text>
                  <Text
                    fw={900}
                    style={{
                      fontSize: "clamp(36px, 4vw, 48px)",
                      background:
                        "linear-gradient(135deg, #4f46e5, #7c3aed, #a78bfa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    ₹{getTotalPrice(order)}
                  </Text>
                  <Badge
                    size="sm"
                    radius="xl"
                    variant="white"
                    color="blue"
                    style={{ fontWeight: 600 }}
                  >
                    {order.items?.length || 0} Services
                  </Badge>
                </Stack>
              </Paper>

              {/* Buttons */}
              <Paper
                radius="xl"
                p="md"
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                }}
              >
                <Stack gap="sm">
                  <Button
                    component={Link}
                    to={`/orders/${order._id}`}
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    radius="xl"
                    size="lg"
                    fullWidth
                    leftSection={<FaBoxOpen size={18} />}
                    style={{
                      fontWeight: 600,
                      boxShadow: "0 4px 25px rgba(79, 70, 229, 0.35)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(-3px) scale(1.02)";
                      e.currentTarget.style.boxShadow =
                        "0 8px 35px rgba(79, 70, 229, 0.45)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(0) scale(1)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 25px rgba(79, 70, 229, 0.35)";
                    }}
                  >
                    View Details
                  </Button>

                  <Button
                    component={Link}
                    to="/orders"
                    variant="outline"
                    color="blue"
                    radius="xl"
                    fullWidth
                    leftSection={<FaArrowLeft size={16} />}
                  >
                    Back to Orders
                  </Button>
                </Stack>
              </Paper>
            </Stack>
          </Grid.Col>
        </Grid>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Tracking Order #{order._id}
          </Text>
          <Text size="xs" c="dimmed">
            Status: {order.status} •{" "}
            {Math.round((currentIndex / (steps.length - 1)) * 100)}% Complete
          </Text>
        </Group>
      </Container>
    </Box>
  );
};

export default TrackOrder;