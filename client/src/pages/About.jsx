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
  SimpleGrid,
  Paper,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
  ThemeIcon,
  Avatar,
  Center,
} from "@mantine/core";

import {
  FaUsers,
  FaBullseye,
  FaRocket,
  FaHandshake,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
  FaClock,
  FaShieldAlt,
  FaTruck,
  FaGlobe,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const About = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const features = [
    "Doorstep Pickup & Delivery",
    "Affordable Laundry Packages",
    "Professional Fabric Care",
    "Fast Turnaround Time",
    "Live Order Tracking",
    "Customer Satisfaction",
  ];

  const stats = [
    { value: "24×7", label: "Online Booking", icon: FaClock },
    { value: "100%", label: "Fabric Care", icon: FaShieldAlt },
    { value: "Fast", label: "Pickup & Delivery", icon: FaTruck },
    { value: "Future", label: "All Over India", icon: FaGlobe },
  ];

  const navigate = useNavigate();

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark ? "#0a0a12" : "#f5f7fb",
      }}
    >
      {/* ============================================================ */}
      {/* HERO SECTION */}
      {/* ============================================================ */}
      <Box
        style={{
          position: "relative",
          height: "65vh",
          minHeight: 450,
          maxHeight: 600,
          background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
          overflow: "hidden",
        }}
      >
        {/* Decorative Elements */}
        <Box
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)",
            animation: "float 20s ease-in-out infinite",
          }}
        />
        <Box
          style={{
            position: "absolute",
            bottom: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%)",
            animation: "float 25s ease-in-out infinite reverse",
          }}
        />
        <Box
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(79, 70, 229, 0.03) 0%, transparent 70%)",
          }}
        />

        <style>
          {`
            @keyframes float {
              0%, 100% { transform: translate(0, 0) scale(1); }
              33% { transform: translate(-30px, -20px) scale(1.1); }
              66% { transform: translate(20px, 30px) scale(0.9); }
            }
          `}
        </style>

        <Container
          size="xl"
          style={{ height: "100%", position: "relative", zIndex: 1 }}
        >
          <Center style={{ height: "100%" }}>
            <Stack align="center" gap="md" maw={700}>
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{
                  padding: "8px 24px",
                  fontSize: "clamp(12px, 0.9vw, 14px)",
                  fontWeight: 600,
                  letterSpacing: 0.5,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                }}
              >
                Welcome To Laundora
              </Badge>

              <Title
                ta="center"
                c="white"
                style={{
                  fontSize: "clamp(32px, 5vw, 56px)",
                  fontWeight: 900,
                  lineHeight: 1.1,
                  textShadow: "0 2px 20px rgba(0,0,0,0.2)",
                }}
              >
                Making Laundry Effortless,
                <br />
                <Text
                  component="span"
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  style={{
                    background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  One Pickup At A Time
                </Text>
              </Title>

              <Text
                ta="center"
                c="rgba(255,255,255,0.8)"
                size="lg"
                style={{
                  fontSize: "clamp(15px, 1.1vw, 18px)",
                  lineHeight: 1.8,
                  maxWidth: 600,
                }}
              >
                Laundora is a modern laundry platform that helps hostel
                students, working professionals and busy families save valuable
                time with reliable doorstep laundry services.
              </Text>
            </Stack>
          </Center>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* OUR STORY SECTION */}
      {/* ============================================================ */}
      <Box py={{ base: 60, md: 80 }} bg={isDark ? "dark.8" : "white"}>
        <Container size="xl">
          <Grid gutter={{ base: 30, md: 50 }} align="center">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="md">
                <Badge
                  size="lg"
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  style={{ width: "fit-content" }}
                >
                  Our Story
                </Badge>

                <Title
                  style={{
                    fontSize: "clamp(28px, 3.5vw, 42px)",
                    fontWeight: 900,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Started From Vijay Nagar, Indore
                </Title>

                <Text
                  size="lg"
                  c={isDark ? "gray.4" : "gray.6"}
                  style={{
                    fontSize: "clamp(15px, 1vw, 17px)",
                    lineHeight: 1.8,
                  }}
                >
                  Laundora was born with one simple vision — make laundry
                  hassle-free for every student, hostel resident and working
                  professional.
                </Text>

                <Text
                  size="lg"
                  c={isDark ? "gray.4" : "gray.6"}
                  style={{
                    fontSize: "clamp(15px, 1vw, 17px)",
                    lineHeight: 1.8,
                  }}
                >
                  We noticed that many people spend hours every week washing,
                  drying and ironing clothes despite having busy schedules. Our
                  goal is to remove that burden by offering affordable, trusted
                  and professional laundry services.
                </Text>

                <Group gap="sm" mt="md">
                  <ThemeIcon
                    size="md"
                    radius="xl"
                    color="green"
                    variant="light"
                  >
                    <FaCheckCircle size={14} />
                  </ThemeIcon>
                  <Text size="sm" fw={600} c={isDark ? "gray.3" : "dark.7"}>
                    5000+ Happy Customers
                  </Text>
                  <ThemeIcon size="md" radius="xl" color="blue" variant="light">
                    <FaCheckCircle size={14} />
                  </ThemeIcon>
                  <Text size="sm" fw={600} c={isDark ? "gray.3" : "dark.7"}>
                    50+ Cities Served
                  </Text>
                </Group>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 5 }}>
              <Paper
                radius="xl"
                p="xl"
                style={{
                  background: isDark
                    ? "rgba(255,255,255,0.03)"
                    : "rgba(79, 70, 229, 0.04)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(79, 70, 229, 0.08)"}`,
                  textAlign: "center",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 60px rgba(79, 70, 229, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <ThemeIcon
                  size={70}
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  style={{
                    marginBottom: 16,
                    boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
                  }}
                >
                  <FaUsers size={32} />
                </ThemeIcon>

                <Title
                  order={3}
                  style={{
                    fontSize: "clamp(20px, 1.5vw, 26px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Customer First
                </Title>

                <Text
                  size="sm"
                  c={isDark ? "gray.5" : "gray.6"}
                  style={{
                    fontSize: "clamp(14px, 0.9vw, 15px)",
                    lineHeight: 1.7,
                  }}
                >
                  Every service is designed to provide convenience, quality and
                  complete customer satisfaction.
                </Text>
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* MISSION & VISION */}
      {/* ============================================================ */}
      <Box py={{ base: 60, md: 80 }} bg={isDark ? "dark.7" : "gray.0"}>
        <Container size="xl">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
            <Paper
              radius="xl"
              p={{ base: 24, md: 36 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                transition: "all 0.4s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 60px rgba(79, 70, 229, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Stack align="center" gap="md" ta="center">
                <ThemeIcon
                  size={60}
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  style={{
                    boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
                  }}
                >
                  <FaBullseye size={28} />
                </ThemeIcon>

                <Title
                  order={2}
                  style={{
                    fontSize: "clamp(24px, 2vw, 32px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Our Mission
                </Title>

                <Text
                  c={isDark ? "gray.4" : "gray.6"}
                  style={{
                    fontSize: "clamp(15px, 1vw, 17px)",
                    lineHeight: 1.8,
                    maxWidth: 450,
                  }}
                >
                  Our mission is to reach every hostel student and working
                  professional who doesn't have enough time to wash clothes. We
                  want to make premium laundry services affordable, reliable and
                  accessible to everyone.
                </Text>
              </Stack>
            </Paper>

            <Paper
              radius="xl"
              p={{ base: 24, md: 36 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                transition: "all 0.4s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 60px rgba(79, 70, 229, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Stack align="center" gap="md" ta="center">
                <ThemeIcon
                  size={60}
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  style={{
                    boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
                  }}
                >
                  <FaRocket size={28} />
                </ThemeIcon>

                <Title
                  order={2}
                  style={{
                    fontSize: "clamp(24px, 2vw, 32px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "#1a1a2e",
                  }}
                >
                  Our Vision
                </Title>

                <Text
                  c={isDark ? "gray.4" : "gray.6"}
                  style={{
                    fontSize: "clamp(15px, 1vw, 17px)",
                    lineHeight: 1.8,
                    maxWidth: 450,
                  }}
                >
                  We are starting our journey from
                  <Text component="span" fw={700} c="blue" mx={4}>
                    Vijay Nagar, Indore
                  </Text>
                  and our first goal is to serve every hostel, PG and working
                  professional across Indore. In the future, we aim to expand
                  Laundora across every major city in India.
                </Text>
              </Stack>
            </Paper>
          </SimpleGrid>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* WHY CHOOSE LAUNDORA */}
      {/* ============================================================ */}
      <Box py={{ base: 60, md: 80 }} bg={isDark ? "dark.8" : "white"}>
        <Container size="xl">
          <Stack align="center" gap="xs" mb={{ base: 40, md: 60 }}>
            <Badge
              size="lg"
              radius="xl"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{ width: "fit-content" }}
            >
              Why Choose Us
            </Badge>

            <Title
              ta="center"
              style={{
                fontSize: "clamp(28px, 3.5vw, 42px)",
                fontWeight: 900,
                color: isDark ? "white" : "#1a1a2e",
              }}
            >
              Why Choose Laundora?
            </Title>

            <Text
              ta="center"
              c={isDark ? "gray.4" : "dimmed"}
              size="lg"
              maw={600}
              style={{
                fontSize: "clamp(15px, 1vw, 17px)",
              }}
            >
              We believe laundry should never consume your valuable time.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
            {features.map((feature) => (
              <Paper
                key={feature}
                radius="xl"
                p="lg"
                style={{
                  background: isDark
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(79, 70, 229, 0.03)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(79, 70, 229, 0.06)"}`,
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(6px)";
                  e.currentTarget.style.background = isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(79, 70, 229, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.background = isDark
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(79, 70, 229, 0.03)";
                }}
              >
                <ThemeIcon size={36} radius="xl" color="green" variant="light">
                  <FaCheckCircle size={18} />
                </ThemeIcon>
                <Text size="sm" fw={600} c={isDark ? "gray.3" : "dark.7"}>
                  {feature}
                </Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* STATS SECTION */}
      {/* ============================================================ */}
      <Box
        py={{ base: 50, md: 70 }}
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
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(79, 70, 229, 0.06) 0%, transparent 70%)",
          }}
        />
        <Box
          style={{
            position: "absolute",
            bottom: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%)",
          }}
        />

        <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
          <SimpleGrid cols={{ base: 2, md: 4 }} spacing="lg">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Box
                  key={stat.label}
                  ta="center"
                  style={{
                    transition: "all 0.3s ease",
                    padding: "16px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <ThemeIcon
                    size={50}
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    style={{
                      marginBottom: 12,
                      boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                    }}
                  >
                    <Icon size={24} />
                  </ThemeIcon>
                  <Text
                    fw={900}
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    style={{
                      fontSize: "clamp(28px, 3vw, 40px)",
                    }}
                  >
                    {stat.value}
                  </Text>
                  <Text
                    size="sm"
                    c="rgba(255,255,255,0.7)"
                    fw={500}
                    style={{
                      fontSize: "clamp(14px, 0.9vw, 16px)",
                    }}
                  >
                    {stat.label}
                  </Text>
                </Box>
              );
            })}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* FOOTER / CONTACT */}
      {/* ============================================================ */}
      <Box py={{ base: 40, md: 60 }} bg={isDark ? "dark.8" : "white"}>
        <Container size="xl">
          <Stack align="center" gap="md">
            <Title
              order={2}
              style={{
                fontSize: "clamp(24px, 2.5vw, 34px)",
                fontWeight: 700,
                color: isDark ? "white" : "#1a1a2e",
              }}
            >
              Ready to Experience Laundora?
            </Title>

            <Text
              c={isDark ? "gray.4" : "dimmed"}
              ta="center"
              maw={500}
              style={{
                fontSize: "clamp(14px, 1vw, 16px)",
              }}
            >
              Join thousands of happy customers who trust us with their laundry
            </Text>

            <Group gap="md" mt="sm">
              <Button
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                size="lg"
                style={{
                  fontWeight: 600,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                }}
                onClick={() => navigate("/services")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 30px rgba(79, 70, 229, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(79, 70, 229, 0.3)";
                }}
              >
                Get Started
              </Button>

              <Button
                variant="outline"
                color="blue"
                radius="xl"
                size="lg"
                style={{ fontWeight: 600 }}
                onClick={() => navigate("/contact")}
              >
                Contact Us
              </Button>
            </Group>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
