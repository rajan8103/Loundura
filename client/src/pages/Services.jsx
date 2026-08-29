import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../redux/slices/serviceSlice";
import ServiceCard from "../services/ServiceCard";
import {
  Container,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  Paper,
  TextInput,
  SimpleGrid,
  Loader,
  Center,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
  ThemeIcon,
} from "@mantine/core";

import {
  FaSearch,
  FaTimes,
  FaTags,
  FaFire,
  
  FaShieldAlt,
} from "react-icons/fa";

const categories = [
  "All",
  "Men",
  "Women",
  "Shoes",
  "Blankets",
  "Curtains",
  "Dry Cleaning",
  "Ironing",
];

const Services = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { services, loading, error } = useSelector((state) => state.services);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const filteredServices = useMemo(() => {
    return (services || []).filter((service) => {
      const categoryMatch =
        selectedCategory === "All" || service.category === selectedCategory;

      const searchMatch =
        service.title?.toLowerCase().includes(search.toLowerCase()) ||
        service.description?.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [services, search, selectedCategory]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  // Stats
  const totalServices = services?.length || 0;
  const filteredCount = filteredServices.length;

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Services...</Text>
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

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark
          ? "linear-gradient(180deg, #0a0a12 0%, #14141f 100%)"
          : "linear-gradient(180deg, #f0f2f8 0%, #ffffff 100%)",
        padding: "24px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background Elements */}
      <Box
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(79, 70, 229, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -200,
          left: -200,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container size="xl" fluid style={{ position: "relative", zIndex: 1 }}>

        {/* ============================================================ */}
        {/* HEADER SECTION - DOUBLE COLOR FOCUS */}
        {/* ============================================================ */}
        <Box mb="xl" ta="center">
          {/* Top Badge */}
          <Badge
            size="lg"
            radius="xl"
            variant="gradient"
            gradient={{ from: "#f59e0b", to: "#ef4444" }}
            style={{
              padding: "6px 24px",
              fontWeight: 700,
              marginBottom: 16,
              boxShadow: "0 4px 20px rgba(245, 158, 11, 0.3)",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
            leftSection={<FaFire size={14} />}
          >
            Premium Services
          </Badge>

          {/* ===== DOUBLE COLOR HEADING ===== */}
          <Box style={{ position: "relative" }}>
            <Title
              order={1}
              style={{
                fontSize: "clamp(40px, 6vw, 72px)",
                fontWeight: 900,
                lineHeight: 1.1,
                color: isDark ? "white" : "#0f172a",
              }}
            >
              Laundry Services
            </Title>

            {/* Double Color "For Everyone" with Gradient Text + Background */}
            <Box
              style={{
                position: "relative",
                display: "inline-block",
                marginTop: 4,
              }}
            >
              <Text
                component="span"
                style={{
                  fontSize: "clamp(36px, 5vw, 60px)",
                  fontWeight: 900,
                  lineHeight: 1.2,
                  background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a78bfa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% 200%",
                  animation: "gradientMove 4s ease-in-out infinite",
                  display: "inline-block",
                  position: "relative",
                }}
              >
                For Everyone
              </Text>

              {/* Underline Glow Effect */}
              <Box
                style={{
                  position: "absolute",
                  bottom: -6,
                  left: 0,
                  right: 0,
                  height: 4,
                  borderRadius: 4,
                  background: "linear-gradient(90deg, #4f46e5, #7c3aed, #a78bfa, #7c3aed, #4f46e5)",
                  backgroundSize: "200% 100%",
                  animation: "gradientMove 3s ease-in-out infinite",
                  boxShadow: "0 0 30px rgba(79, 70, 229, 0.3)",
                }}
              />

              {/* Glow Effect Behind Text */}
              <Box
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "120%",
                  height: "80%",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, transparent 70%)",
                  filter: "blur(40px)",
                  zIndex: -1,
                  pointerEvents: "none",
                }}
              />
            </Box>
          </Box>

          <Text
            size="lg"
            c="dimmed"
            style={{
              fontSize: "clamp(16px, 1.1vw, 20px)",
              maxWidth: 600,
              margin: "20px auto 0",
              lineHeight: 1.7,
            }}
          >
            Choose from premium washing, dry cleaning and ironing services.
          </Text>

          <style>
            {`
              @keyframes gradientMove {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
              }
            `}
          </style>
        </Box>

        {/* ===== STATS BADGES ===== */}
        <Group justify="center" gap="md" mb="xl" wrap="wrap">
          <Badge
            size="lg"
            radius="xl"
            variant="light"
            color="blue"
            style={{ padding: "6px 20px", fontWeight: 600 }}
            leftSection={<FaTags size={14} />}
          >
            {totalServices} Services
          </Badge>
          <Badge
            size="lg"
            radius="xl"
            variant="light"
            color="grape"
            style={{ padding: "6px 20px", fontWeight: 600 }}
            
          >
            Premium Quality
          </Badge>
          <Badge
            size="lg"
            radius="xl"
            variant="light"
            color="green"
            style={{ padding: "6px 20px", fontWeight: 600 }}
            leftSection={<FaShieldAlt size={14} />}
          >
            Trusted Service
          </Badge>
        </Group>

        {/* ===== SEARCH & FILTER ===== */}
        <Paper
          radius="xl"
          p={{ base: 16, md: 20 }}
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            boxShadow: isDark ? "none" : "0 4px 25px rgba(0,0,0,0.04)",
            maxWidth: 800,
            margin: "0 auto",
          }}
        >
          <Group gap="md" wrap="wrap" align="center">
            <TextInput
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              radius="xl"
              size="md"
              leftSection={<FaSearch size={16} color="#6b7280" />}
              rightSection={
                search && (
                  <Button
                    variant="subtle"
                    color="gray"
                    size="xs"
                    onClick={() => setSearch("")}
                    style={{ padding: 0 }}
                  >
                    <FaTimes size={14} />
                  </Button>
                )
              }
              style={{ flex: 1, minWidth: 200 }}
              styles={{
                input: {
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  color: isDark ? "white" : "#1a1a2e",
                  height: 46,
                  fontSize: 14,
                  "&:focus": {
                    borderColor: "#4f46e5",
                    boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                  },
                },
              }}
            />

            {(search || selectedCategory !== "All") && (
              <Button
                variant="subtle"
                color="gray"
                radius="xl"
                size="sm"
                onClick={clearFilters}
                leftSection={<FaTimes size={12} />}
                style={{ fontWeight: 500 }}
              >
                Clear Filters
              </Button>
            )}
          </Group>
        </Paper>

        {/* ===== CATEGORY FILTERS ===== */}
        <Box
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
            marginBottom: 35,
          }}
        >
          {categories.map((cat) => (
            <Button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              variant={selectedCategory === cat ? "gradient" : "light"}
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              radius="xl"
              size="sm"
              style={{
                fontWeight: 600,
                padding: "6px 20px",
                transition: "all 0.3s ease",
                boxShadow:
                  selectedCategory === cat
                    ? "0 4px 20px rgba(79, 70, 229, 0.35)"
                    : "none",
                transform:
                  selectedCategory === cat ? "scale(1.05)" : "scale(1)",
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== cat) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.06)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== cat) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }
              }}
            >
              {cat === "All" ? "📋 All" : cat}
            </Button>
          ))}
        </Box>

        {/* ===== RESULTS COUNT ===== */}
        <Group justify="space-between" mb="md" wrap="wrap">
          <Group gap="sm">
            <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
              Showing
            </Text>
            <Badge
              size="md"
              radius="xl"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{ fontWeight: 700 }}
            >
              {filteredCount}
            </Badge>
            <Text size="sm" c="dimmed">services</Text>
          </Group>
          {selectedCategory !== "All" && (
            <Badge
              size="md"
              radius="xl"
              variant="light"
              color="grape"
              style={{ fontWeight: 600 }}
            >
              📁 {selectedCategory}
            </Badge>
          )}
        </Group>

        {/* ===== SERVICES GRID ===== */}
        {filteredServices.length === 0 ? (
          <Paper
            radius="xl"
            p="xl"
            ta="center"
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            }}
          >
            <Stack align="center" gap="sm">
              <ThemeIcon size={64} radius="xl" color="blue" variant="light">
                <FaSearch size={28} />
              </ThemeIcon>
              <Title order={3} c="dimmed">No Services Found</Title>
              <Text size="sm" c="dimmed">
                Try adjusting your search or filter
              </Text>
              <Button
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                size="sm"
                onClick={clearFilters}
              >
                Clear Filters
              </Button>
            </Stack>
          </Paper>
        ) : (
          <SimpleGrid
            cols={{ base: 1, sm: 2, md: 3 }}
            spacing={{ base: 20, md: 30 }}
            verticalSpacing={{ base: 20, md: 30 }}
          >
            {filteredServices.map((service, index) => (
              <Box
                key={service._id}
                style={{
                  animation: `fadeUp 0.6s ease ${Math.min(index * 0.05, 0.5)}s both`,
                }}
              >
                <ServiceCard service={service} />
              </Box>
            ))}
          </SimpleGrid>
        )}

        <style>
          {`
            @keyframes fadeUp {
              from {
                opacity: 0;
                transform: translateY(30px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            {filteredServices.length} of {totalServices} services available
          </Text>
          <Text size="xs" c="dimmed">
            {selectedCategory === "All" ? "All Categories" : selectedCategory}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default Services;