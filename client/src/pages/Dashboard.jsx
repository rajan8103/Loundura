import { useEffect } from "react";
import { Link } from "react-router-dom";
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
  Divider,
  Table,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Center,
  SimpleGrid,
  Loader,
  Avatar,
} from "@mantine/core";

import {
  FaBoxOpen,
  FaClock,
  FaCheckCircle,
  FaRupeeSign,
  FaArrowRight,
  FaShoppingBag,
  FaUser,
  FaTags,
  FaTruck,
  FaStar,
} from "react-icons/fa";

import { fetchOrders } from "../redux/slices/orderSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { user } = useSelector((state) => state.auth);
  const { orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((order) => order.status !== "Delivered").length;
  const deliveredOrders = orders.filter((order) => order.status === "Delivered").length;
  const totalSpent = orders.reduce((total, order) => total + Number(order.totalPrice || 0), 0);

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: FaBoxOpen,
      color: "blue",
      bg: "rgba(37, 99, 235, 0.1)",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: FaClock,
      color: "yellow",
      bg: "rgba(217, 119, 6, 0.1)",
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders,
      icon: FaCheckCircle,
      color: "green",
      bg: "rgba(22, 163, 74, 0.1)",
    },
    {
      title: "Total Spent",
      value: `₹${totalSpent}`,
      icon: FaRupeeSign,
      color: "grape",
      bg: "rgba(124, 58, 237, 0.1)",
    },
  ];

  const quickActions = [
    { icon: FaShoppingBag, label: "Book New Service", link: "/services", color: "blue", variant: "filled" },
    { icon: FaUser, label: "My Profile", link: "/profile", color: "blue", variant: "outline" },
    { icon: FaTags, label: "View Offers", link: "/offers", color: "green", variant: "outline" },
  ];

  const getStatusColor = (status) => {
    const map = {
      "Pending": "yellow",
      "Confirmed": "blue",
      "Picked Up": "cyan",
      "Washing": "indigo",
      "Ironing": "grape",
      "Out For Delivery": "orange",
      "Delivered": "green",
    };
    return map[status] || "gray";
  };

  return (
    <Box
      style={{
        minHeight: "calc(100vh - 80px)",
        background: isDark ? "#0a0a12" : "#f5f7fb",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>

        {/* ===== HERO BANNER ===== */}
        <Paper
          radius="xl"
          p={{ base: 30, md: 45 }}
          mb="xl"
          style={{
            background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            style={{
              position: "absolute",
              top: -100,
              right: -100,
              width: 350,
              height: 350,
              borderRadius: "50%",
              background: "rgba(79, 70, 229, 0.06)",
              animation: "float 20s ease-in-out infinite",
            }}
          />
          <Box
            style={{
              position: "absolute",
              bottom: -100,
              left: -100,
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "rgba(124, 58, 237, 0.04)",
              animation: "float 25s ease-in-out infinite reverse",
            }}
          />

          <style>
            {`
              @keyframes float {
                0%, 100% { transform: translate(0, 0) scale(1); }
                33% { transform: translate(-20px, -30px) scale(1.1); }
                66% { transform: translate(20px, 20px) scale(0.9); }
              }
            `}
          </style>

          <Group justify="space-between" align="center" style={{ position: "relative", zIndex: 1 }} wrap="wrap">
            <Stack gap={6}>
              <Group gap="sm">
                <Avatar size={56} radius="xl" color="blue" variant="gradient">
                  {user?.name?.charAt(0) || "U"}
                </Avatar>
                <Box>
                  <Title
                    order={1}
                    c="white"
                    style={{
                      fontSize: "clamp(28px, 3vw, 38px)",
                      fontWeight: 900,
                    }}
                  >
                    Welcome, {user?.name || "User"} 👋
                  </Title>
                  <Text c="rgba(255,255,255,0.7)" size="sm">
                    Manage your laundry bookings, track orders, monitor payments and access all your services from one place.
                  </Text>
                </Box>
              </Group>
            </Stack>

            <Badge
              size="lg"
              radius="xl"
              variant="white"
              style={{
                fontWeight: 600,
                padding: "8px 24px",
              }}
            >
              🎯 {totalOrders} Orders
            </Badge>
          </Group>
        </Paper>

        {/* ===== STATS CARDS ===== */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg" mb="xl">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Paper
                key={stat.title}
                radius="xl"
                p="lg"
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(79, 70, 229, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Group justify="space-between" align="flex-start">
                  <Box>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                      {stat.title}
                    </Text>
                    <Text
                      size="xl"
                      fw={900}
                      style={{
                        fontSize: "clamp(28px, 2.8vw, 38px)",
                        color: isDark ? "white" : "#1a1a2e",
                        marginTop: 4,
                      }}
                    >
                      {loading ? "--" : stat.value}
                    </Text>
                  </Box>
                  <ThemeIcon
                    size={48}
                    radius="xl"
                    color={stat.color}
                    variant="light"
                    style={{
                      background: stat.bg,
                    }}
                  >
                    <Icon size={22} />
                  </ThemeIcon>
                </Group>
              </Paper>
            );
          })}
        </SimpleGrid>

        {/* ===== MAIN CONTENT ===== */}
        <Grid gutter="xl">
          {/* ===== RECENT ORDERS ===== */}
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Paper
              radius="xl"
              p={{ base: 20, md: 30 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
              }}
            >
              <Group justify="space-between" align="center" mb="md">
                <Group gap="sm">
                  <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                    <FaBoxOpen size={16} />
                  </ThemeIcon>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 24px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                    }}
                  >
                    Recent Orders
                  </Title>
                </Group>
                <Button
                  component={Link}
                  to="/orders"
                  variant="subtle"
                  color="blue"
                  rightSection={<FaArrowRight size={14} />}
                >
                  View All
                </Button>
              </Group>

              {loading ? (
                <Center py={40}>
                  <Loader color="blue" />
                </Center>
              ) : orders.length === 0 ? (
                <Center py={40}>
                  <Stack align="center" gap="sm">
                    <FaBoxOpen size={40} style={{ color: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db" }} />
                    <Text size="lg" c="dimmed">No Orders Available</Text>
                    <Text size="sm" c="dimmed">Book your first laundry service now</Text>
                    <Button
                      component={Link}
                      to="/services"
                      variant="gradient"
                      gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                      radius="xl"
                      size="sm"
                    >
                      Book Service
                    </Button>
                  </Stack>
                </Center>
              ) : (
                <Box style={{ overflowX: "auto" }}>
                  <Table
                    style={{
                      "& thead tr th": {
                        color: isDark ? "rgba(255,255,255,0.6)" : "#6b7280",
                        fontWeight: 600,
                        fontSize: 12,
                        textTransform: "uppercase",
                        letterSpacing: 0.5,
                        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "#e9ecef"}`,
                        padding: "12px 8px",
                      },
                      "& tbody tr": {
                        transition: "all 0.2s ease",
                        "&:hover": {
                          background: isDark ? "rgba(255,255,255,0.03)" : "#f8f9fa",
                        },
                      },
                      "& tbody td": {
                        padding: "12px 8px",
                        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "#f1f3f5"}`,
                      },
                    }}
                  >
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th>Service</Table.Th>
                        <Table.Th ta="center">Qty</Table.Th>
                        <Table.Th ta="right">Price</Table.Th>
                        <Table.Th>Status</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {orders.slice(0, 5).map((order) => (
                        <Table.Tr key={order._id}>
                          <Table.Td>
                            <Text size="sm" fw={500} c={isDark ? "white" : "#1a1a2e"}>
                              {order.service?.title || "Laundry"}
                            </Text>
                          </Table.Td>
                          <Table.Td ta="center">
                            <Text size="sm" c="dimmed">{order.quantity || 1}</Text>
                          </Table.Td>
                          <Table.Td ta="right">
                            <Text fw={700} c="blue" size="sm">₹{order.totalPrice || 0}</Text>
                          </Table.Td>
                          <Table.Td>
                            <Badge
                              radius="xl"
                              color={getStatusColor(order.status)}
                              variant="light"
                              size="sm"
                            >
                              {order.status || "Pending"}
                            </Badge>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Box>
              )}
            </Paper>
          </Grid.Col>

          {/* ===== QUICK ACTIONS ===== */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper
              radius="xl"
              p={{ base: 20, md: 30 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
              }}
            >
              <Group gap="sm" mb="md">
                <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                  <FaStar size={16} />
                </ThemeIcon>
                <Title
                  order={3}
                  style={{
                    fontSize: "clamp(18px, 1.3vw, 24px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Quick Actions
                </Title>
              </Group>

              <Stack gap="sm">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={action.label}
                      component={Link}
                      to={action.link}
                      variant={action.variant}
                      color={action.color}
                      radius="xl"
                      fullWidth
                      justify="flex-start"
                      leftSection={<Icon size={18} />}
                      style={{
                        fontWeight: 600,
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      {action.label}
                    </Button>
                  );
                })}
              </Stack>

              <Divider my="md" />

              {/* Quick Stats */}
              <Stack gap="xs">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Active Orders</Text>
                  <Badge radius="xl" color="blue" variant="light">
                    {pendingOrders}
                  </Badge>
                </Group>
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Completed Orders</Text>
                  <Badge radius="xl" color="green" variant="light">
                    {deliveredOrders}
                  </Badge>
                </Group>
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Total Spent</Text>
                  <Badge radius="xl" color="grape" variant="light">
                    ₹{totalSpent}
                  </Badge>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Manage all your laundry services from one dashboard
          </Text>
          <Text size="xs" c="dimmed">
            {totalOrders} orders • ₹{totalSpent} spent
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default Dashboard;