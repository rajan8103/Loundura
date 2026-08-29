import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Grid,
  Card,
  Image,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  SimpleGrid,
  Paper,
  Loader,
  Center,
  Divider,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import { IconArrowRight, IconCheck } from "@tabler/icons-react";

import { getServices } from "../../services/serviceService";

const ServicesPreview = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(Array.isArray(data) ? data : data.services || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <Center h={400}>
        <Loader size="lg" color="blue" />
      </Center>
    );
  }

  if (error) {
    return (
      <Center h={200}>
        <Text c="red" ta="center">
          {error}
        </Text>
      </Center>
    );
  }

  return (
    <Box
      component="section"
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ===== HERO/BANNER SECTION ===== */}
      <Box
        style={{
          position: "relative",
          height: "50vh",
          minHeight: 350,
          maxHeight: 500,
          background: "linear-gradient(135deg, #1a2a6c, #228be6)",
          overflow: "hidden",
        }}
      >
        {/* Animated Background Pattern */}
        <Box
          style={{
            position: "absolute",
            top: -50,
            right: -50,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            animation: "float 20s ease-in-out infinite",
          }}
        />
        <Box
          style={{
            position: "absolute",
            bottom: -50,
            left: -50,
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.03)",
            animation: "float 25s ease-in-out infinite reverse",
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

        <Container size="xl" style={{ height: "100%", position: "relative", zIndex: 1 }}>
          <Grid align="center" style={{ height: "100%" }}>
            <Grid.Col span={{ base: 12, md: 8 }}>
              <Stack gap="md" style={{ maxWidth: 600 }}>
                {/* Badge */}
                <Badge
                  size="lg"
                  radius="xl"
                  variant="white"
                  styles={{
                    root: {
                      width: "fit-content",
                      padding: "6px 20px",
                      fontSize: "clamp(11px, 0.8vw, 13px)",
                      fontWeight: 600,
                      color: "#228be6",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  Premium Fabric Care
                </Badge>

                {/* Heading */}
                <Title
                  order={1}
                  c="white"
                  style={{
                    fontSize: "clamp(28px, 4.5vw, 48px)",
                    fontWeight: 900,
                    lineHeight: 1.1,
                  }}
                >
                  Professional Laundry
                </Title>
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(24px, 4vw, 44px)",
                    fontWeight: 900,
                    lineHeight: 1.1,
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  Services
                </Title>

                {/* Description */}
                <Text
                  size="lg"
                  c="rgba(255,255,255,0.85)"
                  style={{
                    fontSize: "clamp(14px, 1vw, 17px)",
                    lineHeight: 1.8,
                  }}
                >
                  Wash, dry clean and iron your clothes with premium quality service.
                </Text>

                {/* Button */}
                <Button
                  component={Link}
                  to="/services"
                  size="lg"
                  radius="xl"
                  variant="white"
                  style={{
                    padding: "10px 32px",
                    fontWeight: 600,
                    fontSize: "clamp(13px, 0.9vw, 15px)",
                    transition: "all 0.3s ease",
                    color: "#228be6",
                    width: "fit-content",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 8px 35px rgba(0,0,0,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  rightSection={<IconArrowRight size={18} />}
                >
                  Explore Services
                </Button>
              </Stack>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* ===== SERVICES LIST ===== */}
      <Box
        py={{ base: 60, md: 80 }}
        bg={isDark ? "dark.8" : "gray.0"}
        style={{
          position: "relative",
        }}
      >
        {/* Decorative Background Elements */}
        <Box
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34, 139, 230, 0.05) 0%, transparent 70%)",
            pointerEvents: "none",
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
            background: "radial-gradient(circle, rgba(34, 139, 230, 0.03) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
          {/* Heading */}
          <Stack align="center" mb={{ base: 40, md: 60 }} gap="xs">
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
              Our Services
            </Badge>

            <Title
              order={1}
              ta="center"
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 900,
                lineHeight: 1.1,
                background: "linear-gradient(135deg, #1a2a6c, #228be6, #4dabf7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Premium Laundry Solutions
            </Title>

            <Text
              size="lg"
              c={isDark ? "gray.4" : "dimmed"}
              ta="center"
              maw={600}
              style={{
                fontSize: "clamp(14px, 1.1vw, 18px)",
                lineHeight: 1.8,
              }}
            >
              Complete care for clothes with modern technology and expert cleaning.
            </Text>
          </Stack>

          {/* Services Grid */}
          <SimpleGrid
            cols={{ base: 1, sm: 2, md: 3 }}
            spacing={{ base: 20, md: 30 }}
            verticalSpacing={{ base: 20, md: 30 }}
          >
            {services.slice(0, 6).map((service) => (
              <Card
                key={service._id}
                shadow="md"
                radius="lg"
                p={0}
                style={{
                  overflow: "hidden",
                  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  background: isDark ? "dark.7" : "white",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 25px 70px rgba(34, 139, 230, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <Card.Section
                  style={{
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={
                      service.image ||
                      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1000"
                    }
                    alt={service.title}
                    height={200}
                    fit="cover"
                    style={{
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  />

                  {/* Category Badge */}
                  <Badge
                    size="md"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#228be6", to: "#4dabf7" }}
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      zIndex: 2,
                      padding: "4px 14px",
                      fontWeight: 600,
                      boxShadow: "0 4px 15px rgba(34, 139, 230, 0.3)",
                    }}
                  >
                    {service.category || "General"}
                  </Badge>

                  {/* Gradient Overlay */}
                  <Box
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "40%",
                      background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)",
                    }}
                  />
                </Card.Section>

                <Box p={{ base: 18, md: 22 }}>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(17px, 1.2vw, 20px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "dark.9",
                      marginBottom: 6,
                    }}
                  >
                    {service.title}
                  </Title>

                  <Text
                    size="sm"
                    c={isDark ? "gray.5" : "gray.6"}
                    style={{
                      fontSize: "clamp(13px, 0.9vw, 14px)",
                      lineHeight: 1.6,
                      marginBottom: 12,
                      minHeight: 42,
                    }}
                  >
                    {service.description}
                  </Text>

                  <Divider mb={12} />

                  <Group justify="space-between" align="center">
                    <Text fw={800} c="blue" style={{ fontSize: "clamp(18px, 1.2vw, 22px)" }}>
                      ₹{service.price}
                    </Text>

                    <Button
                      component={Link}
                      to={`/services/${service._id}`}
                      variant="light"
                      color="blue"
                      radius="xl"
                      size="sm"
                      style={{
                        fontWeight: 600,
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#228be6";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "";
                        e.currentTarget.style.color = "";
                      }}
                    >
                      Book Now
                    </Button>
                  </Group>

                  {/* Feature Badge */}
                  <Badge
                    variant="light"
                    color="green"
                    radius="xl"
                    size="sm"
                    mt={10}
                    leftSection={<IconCheck size={12} />}
                  >
                    Quality Checked
                  </Badge>
                </Box>
              </Card>
            ))}
          </SimpleGrid>

          {/* Bottom Button */}
          <Box ta="center" mt={{ base: 40, md: 60 }}>
            <Button
              component={Link}
              to="/services"
              size="xl"
              radius="xl"
              variant="gradient"
              gradient={{ from: "#1a2a6c", to: "#228be6", deg: 45 }}
              styles={{
                root: {
                  padding: "14px 50px",
                  fontWeight: 700,
                  fontSize: "clamp(14px, 1.1vw, 18px)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: "0 4px 30px rgba(34, 139, 230, 0.35)",
                  letterSpacing: "0.5px",
                  "&:hover": {
                    transform: "translateY(-4px) scale(1.03)",
                    boxShadow: "0 12px 45px rgba(34, 139, 230, 0.45)",
                  },
                },
              }}
              rightSection={<IconArrowRight size={20} />}
            >
              View All Services
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default ServicesPreview;