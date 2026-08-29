import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../redux/slices/authSlice";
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
  Avatar,
  Divider,
  Loader,
  Center,
  SimpleGrid,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaUserShield,
  FaUserEdit,
  FaShoppingBag,
  FaUser,
  FaArrowLeft,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { user, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      dispatch(getProfile());
    }
  }, [dispatch, user]);

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Profile...</Text>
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

  if (!user) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="dimmed" ta="center" size="lg">User not found.</Text>
        </Paper>
      </Center>
    );
  }

  const profileCards = [
    {
      icon: FaEnvelope,
      label: "Email Address",
      value: user.email,
      color: "blue",
    },
    {
      icon: FaPhone,
      label: "Mobile Number",
      value: user.mobile,
      color: "green",
    },
    {
      icon: FaUserShield,
      label: "Role",
      value: user.role,
      color: "grape",
      capitalize: true,
    },
    {
      icon: FaUserEdit,
      label: "Account Status",
      value: "Active",
      color: "teal",
    },
  ];

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark ? "#0a0a12" : "#f5f7fb",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>

        {/* ===== HERO SECTION ===== */}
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
          {/* Decorative Background Elements */}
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
              pointerEvents: "none",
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
              pointerEvents: "none",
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

          <Stack align="center" gap="md" style={{ position: "relative", zIndex: 1 }}>
            {/* Avatar */}
            <Avatar
              size={120}
              radius="xl"
              color="blue"
              style={{
                border: "4px solid rgba(255,255,255,0.2)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
              }}
            >
              <FaUser size={60} />
            </Avatar>

            <Title
              order={1}
              c="white"
              style={{
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 900,
              }}
            >
              {user.name}
            </Title>

            <Badge
              size="lg"
              radius="xl"
              variant="white"
              style={{
                padding: "6px 24px",
                fontWeight: 600,
                color: "#4f46e5",
              }}
            >
              🎯 {user.role === "admin" ? "Administrator" : "Customer"}
            </Badge>

            <Text c="rgba(255,255,255,0.7)" size="sm">
              Welcome back to Laundora 👋
            </Text>

            <Group gap="sm">
              <Button
                component={Link}
                to="/dashboard"
                variant="light"
                color="blue"
                radius="xl"
                size="sm"
                leftSection={<FaArrowLeft size={14} />}
                style={{
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Dashboard
              </Button>
              <Button
                component={Link}
                to="/orders"
                variant="light"
                color="green"
                radius="xl"
                size="sm"
                leftSection={<FaShoppingBag size={14} />}
                style={{
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                My Orders
              </Button>
            </Group>
          </Stack>
        </Paper>

        {/* ===== PROFILE CARDS ===== */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
          {profileCards.map((card) => {
            const Icon = card.icon;
            return (
              <Paper
                key={card.label}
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
                <Group gap="sm" align="center" mb="xs">
                  <ThemeIcon size="md" radius="xl" color={card.color} variant="light">
                    <Icon size={16} />
                  </ThemeIcon>
                  <Text fw={600} size="sm" c={isDark ? "white" : "#1a1a2e"}>
                    {card.label}
                  </Text>
                </Group>
                <Text
                  size="lg"
                  fw={700}
                  c={isDark ? "white" : "#1a1a2e"}
                  style={{
                    paddingLeft: 32,
                    textTransform: card.capitalize ? "capitalize" : "none",
                  }}
                >
                  {card.value}
                </Text>
              </Paper>
            );
          })}
        </SimpleGrid>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Manage your profile information
          </Text>
          <Text size="xs" c="dimmed">
            Member since: {new Date().toLocaleDateString()}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default Profile;