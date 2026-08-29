import {
  Container,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Box,
  SimpleGrid,
  Paper,
  Divider,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

const steps = [
  {
    id: 1,
    title: "Book a Pickup",
    description:
      "Choose your preferred pickup date and time in just a few clicks. Our team will reach your location on schedule.",
  },
  {
    id: 2,
    title: "We Collect Your Clothes",
    description:
      "Our delivery executive collects your clothes safely from your doorstep and prepares them for processing.",
  },
  {
    id: 3,
    title: "Professional Cleaning",
    description:
      "Your garments are washed, dry cleaned, ironed, and quality checked using premium products.",
  },
  {
    id: 4,
    title: "Fast Doorstep Delivery",
    description:
      "Fresh and perfectly packed clothes are delivered back to your home within promised time.",
  },
];

const HowItWorks = () => {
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
            Simple Process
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
            How Our Laundry Service Works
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
            We've made laundry simple and convenient. From booking pickup to
            delivery everything is handled with care.
          </Text>
        </Stack>

        {/* ===== STEPS GRID ===== */}
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 4 }}
          spacing={{ base: 20, md: 30 }}
          verticalSpacing={{ base: 20, md: 30 }}
        >
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <Box
                key={step.id}
                style={{
                  position: "relative",
                  padding: "30px 20px",
                  borderRadius: 16,
                  background: isDark ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(34, 139, 230, 0.06)"}`,
                  backdropFilter: "blur(10px)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  textAlign: "center",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(34, 139, 230, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(34, 139, 230, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(34, 139, 230, 0.06)";
                }}
              >
                {/* Connecting Line */}
                {!isLast && (
                  <Box
                    style={{
                      position: "absolute",
                      top: 50,
                      right: -15,
                      width: 30,
                      height: 2,
                      background: "linear-gradient(90deg, #228be6, #4dabf7)",
                      display: "none",
                      "@media (min-width: 768px)": {
                        display: "block",
                      },
                    }}
                  />
                )}

                {/* Step Number - Large Circle */}
                <Box
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #228be6, #4dabf7)",
                    color: "white",
                    fontWeight: 900,
                    fontSize: 24,
                    marginBottom: 16,
                    boxShadow: "0 4px 20px rgba(34, 139, 230, 0.3)",
                    transition: "all 0.3s ease",
                  }}
                >
                  {step.id}
                </Box>

                {/* Title */}
                <Title
                  order={3}
                  style={{
                    fontSize: "clamp(16px, 1.2vw, 20px)",
                    fontWeight: 700,
                    color: isDark ? "white" : "dark.9",
                    marginBottom: 8,
                  }}
                >
                  {step.title}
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
                  {step.description}
                </Text>
              </Box>
            );
          })}
        </SimpleGrid>

        {/* ===== STATISTICS BAR ===== */}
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
            <Stack align="center" gap={4}>
              <Text fw={900} c="blue" style={{ fontSize: "clamp(20px, 2vw, 28px)" }}>
                4 Steps
              </Text>
              <Text size="sm" c="dimmed" fw={500}>
                Easy Process
              </Text>
            </Stack>

            <Divider orientation="vertical" color="gray.4" />

            <Stack align="center" gap={4}>
              <Text fw={900} c="blue" style={{ fontSize: "clamp(20px, 2vw, 28px)" }}>
                24 Hrs
              </Text>
              <Text size="sm" c="dimmed" fw={500}>
                Service Time
              </Text>
            </Stack>

            <Divider orientation="vertical" color="gray.4" />

            <Stack align="center" gap={4}>
              <Text fw={900} c="blue" style={{ fontSize: "clamp(20px, 2vw, 28px)" }}>
                Free
              </Text>
              <Text size="sm" c="dimmed" fw={500}>
                Pickup & Delivery
              </Text>
            </Stack>
          </Group>
        </Paper>

        {/* ===== CTA BANNER ===== */}
        <Paper
          mt={{ base: 40, md: 60 }}
          p={{ base: 24, md: 40 }}
          radius="xl"
          style={{
            background: "linear-gradient(135deg, #228be6, #1a2a6c)",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative Elements */}
          <Box
            style={{
              position: "absolute",
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
              pointerEvents: "none",
            }}
          />
          <Box
            style={{
              position: "absolute",
              bottom: -50,
              left: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
              pointerEvents: "none",
            }}
          />

          <Stack align="center" gap={12} style={{ position: "relative", zIndex: 1 }}>
            <Title
              order={2}
              c="white"
              style={{
                fontSize: "clamp(20px, 2.5vw, 32px)",
                fontWeight: 700,
              }}
            >
              Ready to Experience <br /> Premium Laundry Service?
            </Title>

            <Text
              c="rgba(255,255,255,0.8)"
              style={{
                fontSize: "clamp(14px, 1vw, 16px)",
                maxWidth: 500,
              }}
            >
              Join thousands of happy customers who trust us with their clothes
            </Text>

            <Group gap="md" mt={4} wrap="wrap" justify="center">
              <Badge
                size="lg"
                radius="xl"
                variant="white"
                styles={{
                  root: {
                    padding: "8px 24px",
                    fontSize: "clamp(12px, 0.9vw, 14px)",
                    fontWeight: 600,
                  },
                }}
              >
                ✅ Free Pickup
              </Badge>
              <Badge
                size="lg"
                radius="xl"
                variant="white"
                styles={{
                  root: {
                    padding: "8px 24px",
                    fontSize: "clamp(12px, 0.9vw, 14px)",
                    fontWeight: 600,
                  },
                }}
              >
                ✅ Quality Guarantee
              </Badge>
              <Badge
                size="lg"
                radius="xl"
                variant="white"
                styles={{
                  root: {
                    padding: "8px 24px",
                    fontSize: "clamp(12px, 0.9vw, 14px)",
                    fontWeight: 600,
                  },
                }}
              >
                ✅ Affordable Pricing
              </Badge>
            </Group>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default HowItWorks;