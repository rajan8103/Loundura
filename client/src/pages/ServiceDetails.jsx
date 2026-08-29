import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
  useMantineTheme,
  useMantineColorScheme,
  ActionIcon,
  NumberInput,
} from "@mantine/core";

import {
  FaShoppingCart,
  FaArrowLeft,
  FaPlus,
  FaMinus,
  FaRupeeSign,
  FaTags,
  FaInfoCircle,
  FaCheckCircle,
  FaTruck,
  FaClock,
} from "react-icons/fa";

import { fetchServiceById } from "../redux/slices/serviceSlice";
import { addToCart } from "../redux/slices/cartSlice";

const ServiceDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { selectedService, loading, error } = useSelector(
    (state) => state.services
  );

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    dispatch(fetchServiceById(id));
  }, [dispatch, id]);

  const addCartHandler = () => {
    if (!selectedService) return;

    dispatch(
      addToCart({
        service: selectedService._id,
        title: selectedService.title,
        description: selectedService.description,
        image: selectedService.image,
        price: Number(selectedService.price),
        quantity,
      })
    );

    toast.success("Service added to cart");
  };

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Service...</Text>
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

  if (!selectedService) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="dimmed" ta="center" size="lg">Service not found.</Text>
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
          to="/services"
          variant="subtle"
          color="blue"
          radius="xl"
          leftSection={<FaArrowLeft size={16} />}
          mb="lg"
          style={{ fontWeight: 500 }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateX(-4px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateX(0)";
          }}
        >
          Back to Services
        </Button>

        {/* ===== MAIN CONTENT ===== */}
        <Grid gutter="xl">
          {/* ===== LEFT - IMAGE ===== */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Paper
              radius="xl"
              overflow="hidden"
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                position: "relative",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(79, 70, 229, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Category Badge on Image */}
              <Badge
                size="xl"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  zIndex: 2,
                  padding: "6px 18px",
                  fontWeight: 700,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                }}
                leftSection={<FaTags size={14} />}
              >
                {selectedService.category}
              </Badge>

              <Image
                src={selectedService.image}
                alt={selectedService.title}
                height={450}
                fit="cover"
                style={{
                  transition: "transform 0.6s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />

              {/* Price Badge on Image */}
              <Badge
                size="xl"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#f59e0b", to: "#ef4444" }}
                style={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  zIndex: 2,
                  padding: "8px 24px",
                  fontSize: 20,
                  fontWeight: 800,
                  boxShadow: "0 4px 20px rgba(245, 158, 11, 0.4)",
                }}
              >
                ₹{selectedService.price}
              </Badge>
            </Paper>
          </Grid.Col>

          {/* ===== RIGHT - CONTENT ===== */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Paper
              radius="xl"
              p={{ base: 24, md: 35 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                transition: "all 0.3s ease",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(79, 70, 229, 0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Stack gap="md" style={{ flex: 1 }}>
                {/* Title */}
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(28px, 3vw, 40px)",
                    fontWeight: 900,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  {selectedService.title}
                </Title>

                {/* Category Tag */}
                <Badge
                  size="md"
                  radius="xl"
                  variant="light"
                  color="blue"
                  leftSection={<FaTags size={12} />}
                  style={{ width: "fit-content", fontWeight: 600 }}
                >
                  {selectedService.category}
                </Badge>

                {/* Description */}
                <Text
                  size="md"
                  c={isDark ? "gray.4" : "gray.6"}
                  style={{
                    fontSize: "clamp(15px, 1vw, 17px)",
                    lineHeight: 1.8,
                  }}
                >
                  {selectedService.description}
                </Text>

                <Divider />

                {/* Price Display */}
                <Group gap="xs" align="center">
                  <FaRupeeSign size={24} color="#4f46e5" />
                  <Text
                    fw={900}
                    size="xl"
                    style={{
                      fontSize: "clamp(32px, 3vw, 44px)",
                      background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {selectedService.price}
                  </Text>
                  <Text size="sm" c="dimmed">per service</Text>
                </Group>

                <Divider />

                {/* ===== QUANTITY ===== */}
                <Box>
                  <Text fw={600} size="sm" mb="xs" c={isDark ? "white" : "#1a1a2e"}>
                    Select Quantity
                  </Text>
                  <Group gap="md">
                    <ActionIcon
                      size={36}
                      radius="xl"
                      variant="light"
                      color="blue"
                      onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                      disabled={quantity <= 1}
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
                      size="xl"
                      style={{
                        minWidth: 40,
                        textAlign: "center",
                        color: isDark ? "white" : "#1a1a2e",
                        fontSize: "clamp(20px, 1.5vw, 28px)",
                      }}
                    >
                      {quantity}
                    </Text>

                    <ActionIcon
                      size={36}
                      radius="xl"
                      variant="light"
                      color="blue"
                      onClick={() => setQuantity(quantity + 1)}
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
                </Box>

                {/* ===== TOTAL ===== */}
                <Paper
                  radius="md"
                  p="md"
                  style={{
                    background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"}`,
                  }}
                >
                  <Group justify="space-between">
                    <Text fw={600} size="md" c={isDark ? "white" : "#1a1a2e"}>
                      Total Amount
                    </Text>
                    <Text
                      fw={900}
                      size="xl"
                      style={{
                        fontSize: "clamp(24px, 2vw, 32px)",
                        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      ₹{selectedService.price * quantity}
                    </Text>
                  </Group>
                </Paper>

                <Divider />

                {/* ===== BUTTONS ===== */}
                <Stack gap="sm">
                  <Button
                    onClick={addCartHandler}
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    radius="xl"
                    size="lg"
                    fullWidth
                    leftSection={<FaShoppingCart size={18} />}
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
                    Add to Cart
                  </Button>

                  <Button
                    component={Link}
                    to="/cart"
                    variant="outline"
                    color="blue"
                    radius="xl"
                    size="md"
                    fullWidth
                  >
                    Go to Cart
                  </Button>

                  <Button
                    component={Link}
                    to="/services"
                    variant="subtle"
                    color="gray"
                    radius="xl"
                    size="sm"
                    fullWidth
                    leftSection={<FaArrowLeft size={14} />}
                  >
                    Back to Services
                  </Button>
                </Stack>

                {/* ===== FEATURES ===== */}
                <Divider />

                <Group gap="md" wrap="wrap">
                  <Group gap="xs">
                    <FaCheckCircle size={14} color="#22c55e" />
                    <Text size="xs" c="dimmed">Premium Quality</Text>
                  </Group>
                  <Group gap="xs">
                    <FaTruck size={14} color="#4f46e5" />
                    <Text size="xs" c="dimmed">Free Delivery</Text>
                  </Group>
                  <Group gap="xs">
                    <FaClock size={14} color="#f59e0b" />
                    <Text size="xs" c="dimmed">24/7 Support</Text>
                  </Group>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Service Details
          </Text>
          <Text size="xs" c="dimmed">
            {selectedService.category} • ₹{selectedService.price}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default ServiceDetails;