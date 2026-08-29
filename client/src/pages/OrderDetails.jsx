import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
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
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Skeleton,
  Avatar,
} from "@mantine/core";

import {
  FaArrowLeft,
  FaTruck,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaInfoCircle,
  FaShoppingBag,
  FaRupeeSign,
  FaCheckCircle,
  FaBoxOpen,
  FaImage,
} from "react-icons/fa";

import { fetchOrderById } from "../redux/slices/orderSlice";

const getStatusColor = (status) => {
  const map = {
    "Pending": "yellow",
    "Confirmed": "blue",
    "Picked Up": "grape",
    "Washing": "teal",
    "Ironing": "green",
    "Out For Delivery": "orange",
    "Delivered": "green",
  };
  return map[status] || "gray";
};

const getStatusIcon = (status) => {
  const map = {
    "Pending": <FaClock size={14} />,
    "Confirmed": <FaCheckCircle size={14} />,
    "Picked Up": <FaTruck size={14} />,
    "Washing": <FaInfoCircle size={14} />,
    "Ironing": <FaInfoCircle size={14} />,
    "Out For Delivery": <FaTruck size={14} />,
    "Delivered": <FaCheckCircle size={14} />,
  };
  return map[status] || null;
};

const OrderDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { selectedOrder: order, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrderById(id));
  }, [dispatch, id]);

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Order...</Text>
        </Stack>
      </Center>
    );
  }

  if (error) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="red" ta="center" size="lg">{error}</Text>
        </Paper>
      </Center>
    );
  }

  if (!order) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="dimmed" ta="center" size="lg">Order not found.</Text>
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

        {/* ===== BACK BUTTON ===== */}
        <Button
          component={Link}
          to="/orders"
          variant="subtle"
          color="blue"
          radius="xl"
          leftSection={<FaArrowLeft size={16} />}
          mb="lg"
          style={{ fontWeight: 500 }}
        >
          Back to Orders
        </Button>

        {/* ===== HEADER ===== */}
        <Paper
          radius="xl"
          p={{ base: 20, md: 30 }}
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
          }}
        >
          <Group justify="space-between" align="center" wrap="wrap">
            <Stack gap={4}>
              <Group gap="sm">
                <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                  <FaBoxOpen size={16} />
                </ThemeIcon>
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(24px, 3vw, 36px)",
                    fontWeight: 900,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Order Details
                </Title>
              </Group>
              <Group gap="sm">
                <Text size="sm" c="dimmed">Order ID:</Text>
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

        {/* ===== MAIN CONTENT ===== */}
        <Grid gutter="xl">
          {/* ===== LEFT COLUMN - Services & Pickup ===== */}
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              {/* Services - UPDATED WITH FIXED IMAGE SIZE */}
              <Paper
                radius="xl"
                p={{ base: 20, md: 28 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(79, 70, 229, 0.06)";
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
                    {order.items?.length || 0} items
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
                        background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"}`,
                        transition: "all 0.3s ease",
                        overflow: "hidden",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(79, 70, 229, 0.2)";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      <Group gap="md" align="center" wrap="nowrap">
                        {/* ===== IMAGE - 35% ===== */}
                        <Box
                          style={{
                            width: "35%",
                            flexShrink: 0,
                            maxWidth: 120,
                            minWidth: 80,
                            borderRadius: 8,
                            overflow: "hidden",
                            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                            aspectRatio: "1/1",
                            position: "relative",
                          }}
                        >
                          <Image
                            src={item.image || "https://placehold.co/200/4f46e5/white?text=No+Image"}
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

                        {/* ===== DETAILS - 65% ===== */}
                        <Box style={{ flex: 1, minWidth: 0 }}>
                          <Text
                            fw={600}
                            size="sm"
                            c={isDark ? "white" : "#1a1a2e"}
                            style={{
                              fontSize: "clamp(14px, 1vw, 16px)",
                              marginBottom: 2,
                              lineHeight: 1.2,
                            }}
                          >
                            {item.title}
                          </Text>
                          <Group gap="xs" wrap="wrap">
                            <Text size="xs" c="dimmed">₹{item.price}</Text>
                            <Text size="xs" c="dimmed">×</Text>
                            <Text size="xs" c="dimmed">{item.quantity}</Text>
                            <Text size="xs" c="dimmed" ml={4}>→</Text>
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
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(79, 70, 229, 0.06)";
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
                    Pickup Details
                  </Title>
                </Group>

                <Divider mb="md" />

                <Stack gap="sm">
                  <Box
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : "#e9ecef";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa";
                    }}
                  >
                    <Group gap="xs" mb={4}>
                      <FaMapMarkerAlt size={14} color="#4f46e5" />
                      <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>Address</Text>
                    </Group>
                    <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                      {order.pickupAddress}
                    </Text>
                  </Box>

                  <Group grow>
                    <Box
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : "#e9ecef";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa";
                      }}
                    >
                      <Group gap="xs" mb={4}>
                        <FaCalendarAlt size={14} color="#4f46e5" />
                        <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>Date</Text>
                      </Group>
                      <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                        {order.pickupDate}
                      </Text>
                    </Box>

                    <Box
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : "#e9ecef";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa";
                      }}
                    >
                      <Group gap="xs" mb={4}>
                        <FaClock size={14} color="#4f46e5" />
                        <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>Time</Text>
                      </Group>
                      <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                        {order.pickupTime}
                      </Text>
                    </Box>
                  </Group>

                  {order.instructions && (
                    <Box
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : "#e9ecef";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa";
                      }}
                    >
                      <Group gap="xs" mb={4}>
                        <FaInfoCircle size={14} color="#4f46e5" />
                        <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>Instructions</Text>
                      </Group>
                      <Text size="sm" c="dimmed" style={{ paddingLeft: 26 }}>
                        {order.instructions}
                      </Text>
                    </Box>
                  )}
                </Stack>
              </Paper>
            </Stack>
          </Grid.Col>

          {/* ===== RIGHT COLUMN - Summary ===== */}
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
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 30px rgba(79, 70, 229, 0.06)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Group gap="sm" mb="md">
                    <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                      <FaImage size={16} />
                    </ThemeIcon>
                    <Title
                      order={3}
                      style={{
                        fontSize: "clamp(18px, 1.3vw, 22px)",
                        fontWeight: 700,
                        color: isDark ? "white" : "#1a1a2e",
                      }}
                    >
                      Clothes Image
                    </Title>
                  </Group>

                  <Divider mb="md" />

                  <Image
                    src={order.clothesImage}
                    alt="Clothes"
                    radius="md"
                    fit="cover"
                    style={{
                      maxHeight: 250,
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

              {/* Order Summary */}
              <Paper
                radius="xl"
                p={{ base: 20, md: 28 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  position: "sticky",
                  top: 20,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(79, 70, 229, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Group gap="sm" mb="md">
                  <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                    <FaRupeeSign size={16} />
                  </ThemeIcon>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 22px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                    }}
                  >
                    Order Summary
                  </Title>
                </Group>

                <Divider mb="md" />

                <Stack gap="sm">
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Subtotal</Text>
                    <Text fw={600} c={isDark ? "white" : "#1a1a2e"}>
                      ₹{order.totalPrice}
                    </Text>
                  </Group>

                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Delivery Charges</Text>
                    <Badge size="sm" radius="xl" color="green" variant="light">
                      Free
                    </Badge>
                  </Group>

                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Service Fee</Text>
                    <Badge size="sm" radius="xl" color="blue" variant="light">
                      Included
                    </Badge>
                  </Group>

                  <Divider />

                  <Group justify="space-between">
                    <Text fw={700} size="lg" c={isDark ? "white" : "#1a1a2e"}>
                      Total Amount
                    </Text>
                    <Text
                      fw={900}
                      size="xl"
                      style={{
                        fontSize: "clamp(28px, 2.5vw, 36px)",
                        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      ₹{order.totalPrice}
                    </Text>
                  </Group>
                </Stack>

                <Divider my="md" />

                <Stack gap="sm">
                  <Button
                    component={Link}
                    to={`/track-order/${order._id}`}
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    radius="xl"
                    size="lg"
                    fullWidth
                    leftSection={<FaTruck size={18} />}
                    style={{
                      fontWeight: 600,
                      boxShadow: "0 4px 25px rgba(79, 70, 229, 0.35)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                      e.currentTarget.style.boxShadow = "0 8px 35px rgba(79, 70, 229, 0.45)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0) scale(1)";
                      e.currentTarget.style.boxShadow = "0 4px 25px rgba(79, 70, 229, 0.35)";
                    }}
                  >
                    Track Order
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
            Order #{order._id} details
          </Text>
          <Text size="xs" c="dimmed">
            Status: {order.status}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default OrderDetails;