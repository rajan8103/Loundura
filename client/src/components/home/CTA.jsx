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
  Paper,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
} from "@mantine/core";

import {
  IconArrowRight,
  IconPhone,
  IconHeadphones,
  IconClock,
  IconStar,
} from "@tabler/icons-react";

const CTA = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Box
      component="section"
      py={{ base: 60, md: 100 }}
      style={{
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
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.06) 0%, transparent 70%)",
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
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
        <Paper
          radius="xl"
          p={{ base: 30, md: 60 }}
          style={{
            background: isDark
              ? "linear-gradient(135deg, #1a1a2e, #16213e)"
              : "linear-gradient(135deg, #f8f9ff, #e8f0fe)",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(34, 139, 230, 0.08)"}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Animated Gradient Overlay */}
          <Box
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "radial-gradient(circle at 0% 0%, rgba(34, 139, 230, 0.03) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <Grid align="center" gutter={{ base: 30, md: 60 }}>
            {/* ===== LEFT CONTENT ===== */}
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap={{ base: 16, md: 24 }}>
                {/* Tag */}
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
                      boxShadow: "0 4px 20px rgba(34, 139, 230, 0.2)",
                    },
                  }}
                  
                >
                  Ready To Get Started?
                </Badge>

                {/* Heading */}
                <Box>
                  <Title
                    order={2}
                    style={{
                      fontSize: "clamp(28px, 4vw, 44px)",
                      fontWeight: 900,
                      lineHeight: 1.2,
                      color: isDark ? "white" : "dark.9",
                    }}
                  >
                    Fresh, Clean Clothes
                  </Title>
                  <Title
                    order={2}
                    style={{
                      fontSize: "clamp(24px, 3.5vw, 40px)",
                      fontWeight: 900,
                      lineHeight: 1.2,
                      marginTop: 4,
                      background: "linear-gradient(135deg, #228be6, #4dabf7)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Delivered To Your Doorstep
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
                  Book your laundry pickup in less than a minute. We wash, dry, iron
                  and deliver your clothes with premium quality and care.
                </Text>

                {/* Buttons */}
                <Group gap="md" wrap="wrap" mt={{ base: 4, md: 8 }}>
                  <Button
                    component={Link}
                    to="/register"
                    size="lg"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#228be6", to: "#4dabf7" }}
                    style={{
                      padding: "12px 36px",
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
                    Book Pickup
                  </Button>

                  <Button
                    component={Link}
                    to="/services"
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
                      e.currentTarget.style.boxShadow = "0 4px 25px rgba(34, 139, 230, 0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    Explore Services
                  </Button>
                </Group>

                {/* Trust Indicators */}
                <Group gap="xl" mt={{ base: 8, md: 12 }} wrap="wrap">
                  <Group gap={8}>
                    <ThemeIcon color="green" radius="xl" size="sm" variant="light">
                      <IconStar size={14} />
                    </ThemeIcon>
                    <Text size="sm" c={isDark ? "gray.4" : "gray.6"} fw={500}>
                      4.9/5 Rating
                    </Text>
                  </Group>
                  <Group gap={8}>
                    <ThemeIcon color="blue" radius="xl" size="sm" variant="light">
                      <IconClock size={14} />
                    </ThemeIcon>
                    <Text size="sm" c={isDark ? "gray.4" : "gray.6"} fw={500}>
                      Same Day Delivery
                    </Text>
                  </Group>
                  <Group gap={8}>
                    <ThemeIcon color="green" radius="xl" size="sm" variant="light">
                      <IconHeadphones size={14} />
                    </ThemeIcon>
                    <Text size="sm" c={isDark ? "gray.4" : "gray.6"} fw={500}>
                      24/7 Support
                    </Text>
                  </Group>
                </Group>
              </Stack>
            </Grid.Col>

            {/* ===== RIGHT HELP CARD ===== */}
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Paper
                shadow="lg"
                radius="xl"
                p={{ base: 24, md: 32 }}
                style={{
                  background: isDark
                    ? "rgba(255,255,255,0.03)"
                    : "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(34, 139, 230, 0.08)"}`,
                  textAlign: "center",
                  transition: "all 0.4s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(34, 139, 230, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                {/* Decorative Circle */}
                <Box
                  style={{
                    position: "absolute",
                    top: -50,
                    right: -50,
                    width: 150,
                    height: 150,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(34, 139, 230, 0.05) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />

                {/* Icon */}
                <Box
                  style={{
                    display: "inline-flex",
                    padding: 16,
                    borderRadius: "50%",
                    background: isDark
                      ? "rgba(34, 139, 230, 0.15)"
                      : "rgba(34, 139, 230, 0.08)",
                    marginBottom: 16,
                    transition: "all 0.3s ease",
                  }}
                >
                  <IconPhone
                    size={32}
                    style={{
                      color: "#228be6",
                    }}
                  />
                </Box>

                <Title
                  order={3}
                  style={{
                    fontSize: "clamp(20px, 1.5vw, 24px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "dark.9",
                    marginBottom: 8,
                  }}
                >
                  Need Help?
                </Title>

                <Text
                  size="sm"
                  c={isDark ? "gray.5" : "gray.6"}
                  style={{
                    fontSize: "clamp(13px, 0.9vw, 15px)",
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  Our support team is available every day for booking, pricing,
                  pickup scheduling and order tracking.
                </Text>

                <Button
                  component="a"
                  href="tel:+919876543210"
                  size="md"
                  radius="xl"
                  variant="light"
                  color="blue"
                  fullWidth
                  style={{
                    fontWeight: 600,
                    fontSize: "clamp(14px, 1vw, 16px)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(34, 139, 230, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  leftSection={<IconPhone size={18} />}
                >
                  Call Now
                </Button>

                <Text
                  size="xs"
                  c="dimmed"
                  mt={12}
                  style={{
                    fontSize: "clamp(11px, 0.7vw, 12px)",
                  }}
                >
                  📞 Available 24/7 for support
                </Text>
              </Paper>
            </Grid.Col>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default CTA;