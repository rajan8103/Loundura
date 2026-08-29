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
  Image,
  Divider,
  ActionIcon,
  useMantineTheme,
  useMantineColorScheme,
  Center,
  SimpleGrid,
  ThemeIcon,
  Notification,
} from "@mantine/core";

import {
  FaTrash,
  FaShoppingCart,
  FaRupeeSign,
  FaPlus,
  FaMinus,
  FaArrowRight,
  FaShoppingBag,
  FaTruck,
  FaShieldAlt,
  FaClock,
  FaInfoCircle,
} from "react-icons/fa";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { items } = useSelector((state) => state.cart);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Minimum order amount
  const MIN_ORDER_AMOUNT = 200;
  const isEligibleForCheckout = totalPrice >= MIN_ORDER_AMOUNT;

  if (items.length === 0) {
    return (
      <Box
        style={{
          minHeight: "calc(100vh - 80px)",
          background: isDark ? "#0a0a12" : "#f5f7fb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
        }}
      >
        <Container size="md">
          <Paper
            radius="xl"
            p={{ base: 40, md: 60 }}
            ta="center"
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
              boxShadow: "0 20px 60px rgba(0,0,0,0.05)",
              animation: "fadeUp 0.6s ease",
            }}
          >
            <style>
              {`
                @keyframes fadeUp {
                  from { opacity: 0; transform: translateY(30px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulse {
                  0%, 100% { transform: scale(1); }
                  50% { transform: scale(1.05); }
                }
              `}
            </style>

            <ThemeIcon
              size={100}
              radius="xl"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{
                marginBottom: 24,
                boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
                animation: "pulse 3s ease-in-out infinite",
              }}
            >
              <FaShoppingCart size={48} />
            </ThemeIcon>

            <Title
              order={1}
              style={{
                fontSize: "clamp(28px, 3.5vw, 40px)",
                fontWeight: 900,
                color: isDark ? "white" : "#1a1a2e",
                marginBottom: 12,
              }}
            >
              Your Cart is Empty
            </Title>

            <Text
              size="lg"
              c="dimmed"
              style={{
                fontSize: "clamp(15px, 1vw, 18px)",
                marginBottom: 30,
                lineHeight: 1.8,
              }}
            >
              Add some laundry services to continue.
            </Text>

            <Button
              component={Link}
              to="/services"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              radius="xl"
              size="xl"
              rightSection={<FaArrowRight size={18} />}
              style={{
                fontWeight: 600,
                padding: "0 40px",
                height: 52,
                boxShadow: "0 4px 25px rgba(79, 70, 229, 0.35)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 8px 35px rgba(79, 70, 229, 0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 25px rgba(79, 70, 229, 0.35)";
              }}
            >
              Browse Services
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      style={{
        minHeight: "calc(100vh - 80px)",
        background: isDark ? "#0a0a12" : "#f5f7fb",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>

        {/* ===== HEADER ===== */}
        <Group justify="space-between" align="center" mb="xl" wrap="wrap">
          <Stack gap={4}>
            <Group gap="sm" align="center">
              <Title
                order={1}
                style={{
                  fontSize: "clamp(28px, 3vw, 38px)",
                  fontWeight: 900,
                  color: isDark ? "white" : "#1a1a2e",
                }}
              >
                Shopping Cart
              </Title>
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{ fontWeight: 600, padding: "4px 20px" }}
              >
                {totalItems} {totalItems === 1 ? "Service" : "Services"}
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              Review your selected laundry services
            </Text>
          </Stack>

          <Button
            component={Link}
            to="/services"
            variant="subtle"
            color="blue"
            radius="xl"
            rightSection={<FaArrowRight size={14} />}
            style={{ fontWeight: 500 }}
          >
            Continue Shopping
          </Button>
        </Group>

        {/* ===== MINIMUM ORDER NOTIFICATION ===== */}
        {!isEligibleForCheckout && totalPrice > 0 && (
          <Notification
            icon={<FaInfoCircle size={18} />}
            color="yellow"
            radius="md"
            mb="md"
            style={{
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
              background: isDark ? "rgba(255,255,255,0.03)" : "#fffbeb",
            }}
          >
            <Group gap="xs">
              <Text fw={600} size="sm" c="yellow.8">
                Minimum order amount is ₹{MIN_ORDER_AMOUNT}
              </Text>
              <Badge size="sm" radius="xl" color="yellow" variant="light">
                Need ₹{MIN_ORDER_AMOUNT - totalPrice} more
              </Badge>
            </Group>
          </Notification>
        )}

        {/* ===== CART ITEMS ===== */}
        <Grid gutter="lg">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Stack gap="md">
              {items.map((item) => (
                <Paper
                  key={item.service}
                  radius="xl"
                  p={{ base: 16, md: 20 }}
                  style={{
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(79, 70, 229, 0.08)";
                    e.currentTarget.style.borderColor = "rgba(79, 70, 229, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
                  }}
                >
                  <Group gap="md" wrap="nowrap" align="center">
                    {/* Image */}
                    <Box
                      style={{
                        width: 120,
                        height: 120,
                        flexShrink: 0,
                        borderRadius: 12,
                        overflow: "hidden",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                        transition: "transform 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={120}
                        height={120}
                        fit="cover"
                      />
                    </Box>

                    {/* Content */}
                    <Box style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        fw={700}
                        size="md"
                        c={isDark ? "white" : "#1a1a2e"}
                        style={{
                          fontSize: "clamp(16px, 1.1vw, 20px)",
                          marginBottom: 4,
                        }}
                      >
                        {item.title}
                      </Text>

                      <Text
                        size="sm"
                        c="dimmed"
                        style={{
                          fontSize: "clamp(13px, 0.85vw, 14px)",
                          lineHeight: 1.6,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          marginBottom: 8,
                        }}
                      >
                        {item.description}
                      </Text>

                      <Badge
                        size="md"
                        radius="xl"
                        variant="light"
                        color="blue"
                        leftSection={<FaRupeeSign size={12} />}
                        style={{ fontWeight: 600 }}
                      >
                        {item.price}
                      </Badge>
                    </Box>

                    {/* Quantity */}
                    <Group gap="xs" style={{ flexShrink: 0 }}>
                      <ActionIcon
                        size={36}
                        radius="xl"
                        variant="light"
                        color="blue"
                        onClick={() => dispatch(decreaseQuantity(item.service))}
                        style={{
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.1)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      >
                        <FaMinus size={14} />
                      </ActionIcon>

                      <Text
                        fw={700}
                        size="md"
                        style={{
                          minWidth: 32,
                          textAlign: "center",
                          color: isDark ? "white" : "#1a1a2e",
                          fontSize: "clamp(16px, 1vw, 18px)",
                        }}
                      >
                        {item.quantity}
                      </Text>

                      <ActionIcon
                        size={36}
                        radius="xl"
                        variant="light"
                        color="blue"
                        onClick={() => dispatch(increaseQuantity(item.service))}
                        style={{
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.1)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      >
                        <FaPlus size={14} />
                      </ActionIcon>
                    </Group>

                    {/* Total */}
                    <Box style={{ minWidth: 90, textAlign: "center", flexShrink: 0 }}>
                      <Text
                        fw={900}
                        size="lg"
                        style={{
                          fontSize: "clamp(18px, 1.2vw, 22px)",
                          background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        ₹{item.price * item.quantity}
                      </Text>
                    </Box>

                    {/* Remove */}
                    <ActionIcon
                      color="red"
                      radius="xl"
                      variant="light"
                      size="lg"
                      onClick={() => dispatch(removeFromCart(item.service))}
                      style={{
                        transition: "all 0.3s ease",
                        flexShrink: 0,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.15) rotate(-10deg)";
                        e.currentTarget.style.background = "#ef4444";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1) rotate(0)";
                        e.currentTarget.style.background = "";
                        e.currentTarget.style.color = "";
                      }}
                    >
                      <FaTrash size={16} />
                    </ActionIcon>
                  </Group>
                </Paper>
              ))}
            </Stack>
          </Grid.Col>

          {/* ===== SUMMARY ===== */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper
              radius="xl"
              p="xl"
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                position: "sticky",
                top: 20,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(79, 70, 229, 0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Title
                order={3}
                style={{
                  fontSize: "clamp(18px, 1.3vw, 22px)",
                  fontWeight: 700,
                  color: isDark ? "white" : "#1a1a2e",
                  marginBottom: 20,
                }}
              >
                Order Summary
              </Title>

              <Divider mb="md" />

              <Stack gap="md">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">
                    Services ({totalItems} items)
                  </Text>
                  <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                    ₹{totalPrice}
                  </Text>
                </Group>

                <Group justify="space-between">
                  <Group gap="xs">
                    <FaTruck size={14} color="#22c55e" />
                    <Text size="sm" c="dimmed">Delivery Charges</Text>
                  </Group>
                  <Badge size="sm" radius="xl" color="green" variant="light">
                    Free
                  </Badge>
                </Group>

                <Group justify="space-between">
                  <Group gap="xs">
                    <FaShieldAlt size={14} color="#4f46e5" />
                    <Text size="sm" c="dimmed">Service Fee</Text>
                  </Group>
                  <Badge size="sm" radius="xl" color="blue" variant="light">
                    Included
                  </Badge>
                </Group>

                <Divider />

                <Group justify="space-between">
                  <Text fw={700} size="lg" c={isDark ? "white" : "#1a1a2e"}>
                    Total
                  </Text>
                  <Text
                    fw={900}
                    size="xl"
                    style={{
                      fontSize: "clamp(24px, 2vw, 32px)",
                      background: isEligibleForCheckout 
                        ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                        : isDark ? "white" : "#6b7280",
                      WebkitBackgroundClip: isEligibleForCheckout ? "text" : "none",
                      WebkitTextFillColor: isEligibleForCheckout ? "transparent" : "inherit",
                      color: isEligibleForCheckout ? "transparent" : (isDark ? "white" : "#6b7280"),
                    }}
                  >
                    ₹{totalPrice}
                  </Text>
                </Group>

                {/* Minimum Order Warning */}
                {!isEligibleForCheckout && (
                  <Box
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      background: isDark ? "rgba(255,255,255,0.03)" : "#fffbeb",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "#fcd34d"}`,
                      textAlign: "center",
                    }}
                  >
                    <Text size="xs" c="yellow.8" fw={600}>
                      ⚠️ Minimum order: ₹{MIN_ORDER_AMOUNT}
                    </Text>
                    <Text size="xs" c="dimmed">
                      Add ₹{MIN_ORDER_AMOUNT - totalPrice} more to checkout
                    </Text>
                  </Box>
                )}

                <Divider />

                <Button
                  component={Link}
                  to={isEligibleForCheckout ? "/checkout" : "#"}
                  variant="gradient"
                  gradient={{ from: isEligibleForCheckout ? "#4f46e5" : "#6b7280", to: isEligibleForCheckout ? "#7c3aed" : "#9ca3af" }}
                  radius="xl"
                  size="lg"
                  fullWidth
                  rightSection={isEligibleForCheckout ? <FaArrowRight size={18} /> : <FaInfoCircle size={18} />}
                  disabled={!isEligibleForCheckout}
                  style={{
                    fontWeight: 600,
                    height: 52,
                    boxShadow: isEligibleForCheckout ? "0 4px 25px rgba(79, 70, 229, 0.35)" : "none",
                    transition: "all 0.3s ease",
                    cursor: isEligibleForCheckout ? "pointer" : "not-allowed",
                    opacity: isEligibleForCheckout ? 1 : 0.6,
                  }}
                  onMouseEnter={(e) => {
                    if (isEligibleForCheckout) {
                      e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                      e.currentTarget.style.boxShadow = "0 8px 35px rgba(79, 70, 229, 0.45)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (isEligibleForCheckout) {
                      e.currentTarget.style.transform = "translateY(0) scale(1)";
                      e.currentTarget.style.boxShadow = "0 4px 25px rgba(79, 70, 229, 0.35)";
                    }
                  }}
                >
                  {isEligibleForCheckout ? "Proceed To Checkout" : `Need ₹${MIN_ORDER_AMOUNT - totalPrice} More`}
                </Button>

                {!isEligibleForCheckout && (
                  <Text size="xs" c="dimmed" ta="center">
                    Add more services to reach minimum order of ₹{MIN_ORDER_AMOUNT}
                  </Text>
                )}

                <Group justify="center" gap="sm">
                  <FaClock size={12} color="#6b7280" />
                  <Text size="xs" c="dimmed" ta="center">
                    Secure checkout • Free delivery • 100% satisfaction
                  </Text>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Review your cart before proceeding
          </Text>
          <Text size="xs" c="dimmed">
            {totalItems} items in cart • {isEligibleForCheckout ? "✅ Eligible for checkout" : "⚠️ Minimum order not met"}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default Cart;