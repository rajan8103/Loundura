import { Link } from "react-router-dom";
import {
  Container,
  Text,
  Title,
  Stack,
  Group,
  Button,
  Box,
  Paper,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Center,
} from "@mantine/core";

import { FaHome, FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Box
      style={{
        minHeight: "100vh",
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
          }}
        >
          <ThemeIcon
            size={100}
            radius="xl"
            variant="gradient"
            gradient={{ from: "#4f46e5", to: "#7c3aed" }}
            style={{
              marginBottom: 20,
              boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
            }}
          >
            <FaExclamationTriangle size={48} />
          </ThemeIcon>

          <Title
            style={{
              fontSize: "clamp(72px, 10vw, 120px)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1,
            }}
          >
            404
          </Title>

          <Title
            order={2}
            style={{
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: isDark ? "white" : "#1a1a2e",
              marginTop: 8,
            }}
          >
            Page Not Found
          </Title>

          <Text
            size="lg"
            c="dimmed"
            style={{
              marginTop: 12,
              marginBottom: 28,
              fontSize: "clamp(16px, 1.1vw, 18px)",
              lineHeight: 1.7,
            }}
          >
            Sorry, the page you are looking for does not exist.
          </Text>

          <Button
            component={Link}
            to="/"
            variant="gradient"
            gradient={{ from: "#4f46e5", to: "#7c3aed" }}
            radius="xl"
            size="lg"
            leftSection={<FaHome size={18} />}
            style={{
              fontWeight: 600,
              padding: "0 40px",
              height: 50,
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
            Go Home
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default NotFound;