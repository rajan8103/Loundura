import {
  Container,
  Grid,
  Card,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Box,
  SimpleGrid,
  Paper,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import {
  IconTruck,
  IconClock,
  IconShirt,
  IconTags,
  IconShield,
  IconDeviceMobile,
  IconStar,
  IconArrowRight,
} from "@tabler/icons-react";

const features = [
  {
    id: 1,
    icon: IconTruck,
    title: "Free Pickup & Delivery",
    description:
      "Schedule pickup from your home and get freshly cleaned clothes delivered back to your doorstep.",
    color: "blue",
  },
  {
    id: 2,
    icon: IconClock,
    title: "Same Day Service",
    description:
      "Urgent laundry needs? Enjoy express service for selected locations.",
    color: "cyan",
  },
  {
    id: 3,
    icon: IconShirt,
    title: "Premium Fabric Care",
    description:
      "Every garment is handled carefully with modern equipment and premium detergents.",
    color: "indigo",
  },
  {
    id: 4,
    icon: IconTags,
    title: "Affordable Pricing",
    description:
      "Transparent pricing with no hidden charges. Pay only for selected services.",
    color: "teal",
  },
  {
    id: 5,
    icon: IconShield,
    title: "100% Satisfaction",
    description:
      "Quality checks are performed before delivery for complete satisfaction.",
    color: "green",
  },
  {
    id: 6,
    icon: IconDeviceMobile,
    title: "Easy Online Booking",
    description:
      "Book laundry anytime through our simple and user-friendly platform.",
    color: "violet",
  },
];

const Features = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Box
      component="section"
      py={{ base: 60, md: 100 }}
      bg={isDark ? "dark.8" : "gray.0"}
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background Elements */}
      <Box
        style={{
          position: "absolute",
          top: -150,
          right: -150,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.05) 0%, transparent 70%)",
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
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.02) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
        {/* ===== HEADING ===== */}
        <Stack align="center" mb={{ base: 50, md: 70 }} gap="xs">
          <Badge
            size="lg"
            radius="xl"
            variant="gradient"
            gradient={{ from: "#228be6", to: "#4dabf7" }}
            tt="uppercase"
            fw={700}
            px="xl"
            py="md"
            styles={{
              root: {
                letterSpacing: 1,
                boxShadow: "0 4px 15px rgba(34, 139, 230, 0.2)",
              },
            }}
          >
            Why Choose Laundora
          </Badge>

          <Title
            order={1}
            ta="center"
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 900,
              lineHeight: 1.1,
              background: "linear-gradient(135deg, #1a2a6c, #228be6, #4dabf7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Premium Laundry Experience
          </Title>

          <Text
            size="lg"
            c={isDark ? "gray.4" : "dimmed"}
            ta="center"
            maw={700}
            style={{
              fontSize: "clamp(14px, 1.1vw, 18px)",
              lineHeight: 1.8,
            }}
          >
            Professional laundry service with pickup, washing, ironing and
            doorstep delivery.
          </Text>
        </Stack>

        {/* ===== FEATURES GRID ===== */}
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3 }}
          spacing={{ base: 20, md: 30 }}
          verticalSpacing={{ base: 20, md: 30 }}
        >
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <Card
                key={feature.id}
                shadow="md"
                radius="lg"
                p={{ base: 24, md: 32 }}
                style={{
                  background: isDark ? "dark.7" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(34, 139, 230, 0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                {/* Decorative Top Border */}
                <Box
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: `linear-gradient(90deg, #228be6, #4dabf7)`,
                    opacity: 0,
                    transition: "opacity 0.4s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = 1;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = 0;
                  }}
                />

                {/* Icon */}
                <ThemeIcon
                  size={56}
                  radius="xl"
                  variant="gradient"
                  gradient={{ from: "#228be6", to: "#4dabf7" }}
                  style={{
                    marginBottom: 16,
                    boxShadow: "0 4px 20px rgba(34, 139, 230, 0.25)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <IconComponent size={28} />
                </ThemeIcon>

                {/* Title */}
                <Title
                  order={3}
                  style={{
                    fontSize: "clamp(18px, 1.3vw, 22px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "dark.9",
                    marginBottom: 8,
                  }}
                >
                  {feature.title}
                </Title>

                {/* Description */}
                <Text
                  size="sm"
                  c={isDark ? "gray.5" : "gray.6"}
                  style={{
                    fontSize: "clamp(13px, 0.9vw, 14px)",
                    lineHeight: 1.7,
                  }}
                >
                  {feature.description}
                </Text>

                {/* Learn More Link */}
                <Box
                  component="span"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 16,
                    color: "#228be6",
                    fontWeight: 600,
                    fontSize: "clamp(12px, 0.8vw, 13px)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.gap = "10px";
                    e.currentTarget.style.color = "#4dabf7";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.gap = "6px";
                    e.currentTarget.style.color = "#228be6";
                  }}
                >
                  Learn More
                  <IconArrowRight size={14} />
                </Box>
              </Card>
            );
          })}
        </SimpleGrid>

        {/* ===== BOTTOM TRUST BAR ===== */}
        <Paper
          mt={{ base: 50, md: 70 }}
          p={{ base: 20, md: 30 }}
          radius="xl"
          style={{
            background: isDark
              ? "rgba(255,255,255,0.02)"
              : "rgba(255,255,255,0.8)",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(34, 139, 230, 0.06)"}`,
            backdropFilter: "blur(10px)",
          }}
        >
          <Group
            justify="space-evenly"
            gap={{ base: 15, md: 30 }}
            wrap="wrap"
          >
            <Group gap={8}>
              <ThemeIcon color="green" radius="xl" size="sm" variant="light">
                <IconStar size={14} />
              </ThemeIcon>
              <Text size="sm" fw={600} c={isDark ? "gray.3" : "dark.7"}>
                500+ Happy Customers
              </Text>
            </Group>

            <Group gap={8}>
              <ThemeIcon color="blue" radius="xl" size="sm" variant="light">
                <IconClock size={14} />
              </ThemeIcon>
              <Text size="sm" fw={600} c={isDark ? "gray.3" : "dark.7"}>
                Same Day Service Available
              </Text>
            </Group>

            <Group gap={8}>
              <ThemeIcon color="teal" radius="xl" size="sm" variant="light">
                <IconShield size={14} />
              </ThemeIcon>
              <Text size="sm" fw={600} c={isDark ? "gray.3" : "dark.7"}>
                100% Satisfaction Guaranteed
              </Text>
            </Group>
          </Group>
        </Paper>
      </Container>
    </Box>
  );
};

export default Features;