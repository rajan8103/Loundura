import { Link } from "react-router-dom";
import {
  Container,
  Grid,
  Stack,
  Text,
  Title,
  Button,
  Badge,
  Box,
  Group,
  SimpleGrid,
  Paper,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
} from "@mantine/core";

import {
  IconArrowRight,
  IconCheck,
  IconTruck,
  IconClock,
  IconCoin,
  IconSparkles,
  IconShield,
  IconHeadphones,
} from "@tabler/icons-react";

const points = [
  { icon: IconTruck, label: "Doorstep Pickup" },
  { icon: IconClock, label: "Fast Delivery" },
  { icon: IconCoin, label: "Affordable Pricing" },
  { icon: IconSparkles, label: "Dry Cleaning" },
  { icon: IconShield, label: "Premium Care" },
  { icon: IconHeadphones, label: "24×7 Support" },
];

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "50K+", label: "Orders Completed" },
  { value: "8+", label: "Years Experience" },
];

const Hero = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Box
      component="section"
      py={{ base: 40, md: 80 }}
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Animated Background Elements */}
      <Box
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.08) 0%, transparent 70%)",
          animation: "float 20s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -150,
          left: -150,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.05) 0%, transparent 70%)",
          animation: "float 25s ease-in-out infinite reverse",
          pointerEvents: "none",
        }}
      />
      <Box
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1000,
          height: 1000,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.03) 0%, transparent 70%)",
          pointerEvents: "none",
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

      <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
        <Grid align="center" gutter={{ base: 30, md: 60 }}>
          {/* ===== LEFT CONTENT ===== */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap={{ base: 20, md: 30 }}>
              {/* Badge */}
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#228be6", to: "#4dabf7" }}
                styles={{
                  root: {
                    width: "fit-content",
                    padding: "16px 24px",
                    fontSize: "clamp(12px, 0.9vw, 14px)",
                    fontWeight: 600,
                    letterSpacing: 0.5,
                    boxShadow: "0 4px 20px rgba(34, 139, 230, 0.25)",
                  },
                }}
                leftSection=""
              >
                Trusted Laundry Service
              </Badge>

              {/* Heading */}
              <Box>
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(32px, 5vw, 58px)",
                    fontWeight: 900,
                    lineHeight: 1.1,
                    color: isDark ? "white" : "dark.9",
                  }}
                >
                  Professional Laundry
                </Title>
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(28px, 4vw, 52px)",
                    fontWeight: 900,
                    lineHeight: 1.2,
                    marginTop: 4,
                    background: "linear-gradient(135deg, #228be6, #4dabf7)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  At Your Doorstep
                </Title>
              </Box>

              {/* Description */}
              <Text
                size="lg"
                c={isDark ? "gray.4" : "gray.6"}
                style={{
                  fontSize: "clamp(15px, 1.1vw, 18px)",
                  lineHeight: 1.8,
                  maxWidth: 550,
                }}
              >
                We provide premium laundry, dry cleaning and ironing services with
                free pickup and delivery. Clean clothes, affordable prices and fast
                service.
              </Text>

              {/* Buttons */}
              <Group gap="md" wrap="wrap">
                <Button
                  component={Link}
                  to="/services"
                  size="lg"
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "#228be6", to: "#4dabf7" }}
                  style={{
                    padding: "12px 32px",
                    fontWeight: 600,
                    fontSize: "clamp(14px, 1vw, 16px)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: "0 4px 25px rgba(34, 139, 230, 0.35)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 8px 35px rgba(34, 139, 230, 0.45)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 25px rgba(34, 139, 230, 0.35)";
                  }}
                  rightSection={<IconArrowRight size={20} />}
                >
                  Explore Services
                </Button>

                <Button
                  component={Link}
                  to="/register"
                  size="lg"
                  radius="xl"
                  variant="outline"
                  color="blue"
                  style={{
                    padding: "12px 32px",
                    fontWeight: 600,
                    fontSize: "clamp(14px, 1vw, 16px)",
                    transition: "all 0.3s ease",
                    borderWidth: 2,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 4px 25px rgba(34, 139, 230, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Book Now
                </Button>
              </Group>

              {/* Points Grid */}
              <SimpleGrid
                cols={{ base: 2, sm: 3 }}
                spacing={{ base: 8, md: 12 }}
                mt={{ base: 10, md: 0 }}
              >
                {points.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Group
                      key={item.label}
                      gap={8}
                      style={{
                        transition: "all 0.3s ease",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      <ThemeIcon
                        size={20}
                        radius="xl"
                        color="blue"
                        variant="light"
                      >
                        <Icon size={12} />
                      </ThemeIcon>
                      <Text
                        size="sm"
                        fw={500}
                        c={isDark ? "gray.3" : "dark.7"}
                        style={{
                          fontSize: "clamp(12px, 0.8vw, 14px)",
                        }}
                      >
                        {item.label}
                      </Text>
                    </Group>
                  );
                })}
              </SimpleGrid>
            </Stack>
          </Grid.Col>

          {/* ===== RIGHT IMAGE ===== */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box
              style={{
                position: "relative",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
                transition: "all 0.5s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                e.currentTarget.style.boxShadow = "0 30px 80px rgba(34, 139, 230, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.1)";
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=700"
                alt="Laundry Service"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: 20,
                }}
              />

              {/* Floating Badge 1 */}
              <Paper
                shadow="lg"
                radius="xl"
                p="sm"
                style={{
                  position: "absolute",
                  top: 20,
                  right: 20,
                  background: isDark ? "rgba(30,30,30,0.95)" : "rgba(255,255,255,0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(34, 139, 230, 0.1)",
                  animation: "float 6s ease-in-out infinite",
                }}
              >
                <Group gap={8}>
                  <ThemeIcon color="green" radius="xl" size="sm">
                    <IconCheck size={14} />
                  </ThemeIcon>
                  <Text size="sm" fw={600}>
                    Eco-Friendly
                  </Text>
                </Group>
              </Paper>

              {/* Floating Badge 2 */}
              <Paper
                shadow="lg"
                radius="xl"
                p="sm"
                style={{
                  position: "absolute",
                  bottom: 20,
                  left: 20,
                  background: isDark ? "rgba(30,30,30,0.95)" : "rgba(255,255,255,0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(34, 139, 230, 0.1)",
                  animation: "float 8s ease-in-out infinite reverse",
                }}
              >
                <Group gap={8}>
                  <ThemeIcon color="yellow" radius="xl" size="sm">
                    ⭐
                  </ThemeIcon>
                  <Text size="sm" fw={600}>
                    4.9/5 Rating
                  </Text>
                </Group>
              </Paper>
            </Box>
          </Grid.Col>
        </Grid>

        {/* ===== STATS ===== */}
        <SimpleGrid
          cols={{ base: 1, sm: 3 }}
          spacing={{ base: 15, md: 30 }}
          mt={{ base: 50, md: 80 }}
          pt={{ base: 30, md: 50 }}
          style={{
            borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}`,
          }}
        >
          {stats.map((stat, index) => (
            <Box
              key={stat.label}
              ta="center"
              style={{
                padding: "20px",
                borderRadius: 12,
                transition: "all 0.3s ease",
                background: isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.background = isDark
                  ? "rgba(34, 139, 230, 0.05)"
                  : "rgba(34, 139, 230, 0.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = isDark
                  ? "rgba(255,255,255,0.02)"
                  : "rgba(0,0,0,0.01)";
              }}
            >
              <Text
                fw={900}
                variant="gradient"
                gradient={{ from: "#228be6", to: "#4dabf7" }}
                style={{
                  fontSize: "clamp(28px, 3vw, 42px)",
                }}
              >
                {stat.value}
              </Text>
              <Text
                size="sm"
                c={isDark ? "gray.5" : "gray.6"}
                fw={500}
                style={{
                  fontSize: "clamp(13px, 0.9vw, 15px)",
                  marginTop: 4,
                }}
              >
                {stat.label}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Hero;