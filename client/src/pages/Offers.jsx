import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOffers } from "../redux/slices/offerSlice";
import { Link } from "react-router-dom";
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
  SimpleGrid,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Overlay,
  Transition,
} from "@mantine/core";

import {
  FaTags,
  FaArrowRight,
  FaGift,
  FaClock,
  FaStar,
  FaFire,
} from "react-icons/fa";

const Offers = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { offers, loading, error } = useSelector((state) => state.offers);

  useEffect(() => {
    dispatch(fetchOffers());
  }, [dispatch]);

  if (loading) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Offers...</Text>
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
        background: isDark ? "#0a0a12" : "#f8fafc",
      }}
    >
      {/* ============================================================ */}
      {/* HERO SECTION */}
      {/* ============================================================ */}
      <Box
        style={{
          position: "relative",
          height: "60vh",
          minHeight: 400,
          maxHeight: 500,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
        }}
      >
        {/* Gradient Overlay */}
        <Box
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(37, 99, 235, 0.7))",
          }}
        />

        {/* Animated Background Elements */}
        <Box
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.03)",
            animation: "float 20s ease-in-out infinite",
          }}
        />
        <Box
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.02)",
            animation: "float 25s ease-in-out infinite reverse",
          }}
        />
        <Box
          style={{
            position: "absolute",
            top: "50%",
            right: "20%",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, transparent 70%)",
            animation: "float 15s ease-in-out infinite",
          }}
        />

        <style>
          {`
            @keyframes float {
              0%, 100% { transform: translate(0, 0) scale(1); }
              33% { transform: translate(-20px, -30px) scale(1.1); }
              66% { transform: translate(20px, 20px) scale(0.9); }
            }
            @keyframes slideUp {
              from { opacity: 0; transform: translateY(40px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes pulseGlow {
              0%, 100% { box-shadow: 0 0 20px rgba(79, 70, 229, 0.2); }
              50% { box-shadow: 0 0 40px rgba(79, 70, 229, 0.4); }
            }
            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
          `}
        </style>

        <Container size="xl" style={{ height: "100%", position: "relative", zIndex: 1 }}>
          <Box
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              animation: "slideUp 0.8s ease",
            }}
          >
            <Stack gap="md" maw={600}>
              <Badge
                size="xl"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#f59e0b", to: "#ef4444" }}
                style={{
                  padding: "8px 24px",
                  fontSize: "clamp(12px, 0.9vw, 14px)",
                  fontWeight: 700,
                  width: "fit-content",
                  boxShadow: "0 4px 20px rgba(245, 158, 11, 0.3)",
                  animation: "pulseGlow 3s ease-in-out infinite",
                }}
                leftSection={<FaFire size={14} />}
              >
                Limited Time Offers
              </Badge>

              <Title
                order={1}
                c="white"
                style={{
                  fontSize: "clamp(40px, 6vw, 70px)",
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                Special Laundry
                <Text
                  component="span"
                  style={{
                    display: "block",
                    color: "#93c5fd",
                    fontSize: "clamp(32px, 5vw, 60px)",
                  }}
                >
                  Offers
                </Text>
              </Title>

              <Text
                size="lg"
                c="rgba(255,255,255,0.85)"
                style={{
                  fontSize: "clamp(16px, 1.1vw, 20px)",
                  maxWidth: 500,
                  lineHeight: 1.8,
                }}
              >
                Save money on washing, dry cleaning and premium laundry services.
              </Text>

              <Button
                component={Link}
                to="/services"
                variant="white"
                radius="xl"
                size="lg"
                rightSection={<FaArrowRight size={18} />}
                style={{
                  fontWeight: 700,
                  color: "#2563eb",
                  width: "fit-content",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
                }}
              >
                Explore Services
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* OFFERS SECTION */}
      {/* ============================================================ */}
      <Container size="xl" py={{ base: 50, md: 70 }}>
        {/* Heading */}
        <Stack align="center" mb={{ base: 40, md: 50 }} gap="xs">
          <Badge
            size="lg"
            radius="xl"
            variant="gradient"
            gradient={{ from: "#4f46e5", to: "#7c3aed" }}
            style={{
              padding: "6px 20px",
              fontWeight: 600,
              letterSpacing: 0.5,
            }}
          >
            <Group gap="xs">
              <FaGift size={14} />
              <span>Exclusive Deals</span>
            </Group>
          </Badge>

          <Title
            order={2}
            ta="center"
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 900,
              color: isDark ? "white" : "#0f172a",
            }}
          >
            Latest Offers
          </Title>

          <Text
            size="lg"
            c="dimmed"
            ta="center"
            style={{
              fontSize: "clamp(15px, 1vw, 18px)",
            }}
          >
            Grab exciting discounts before they expire.
          </Text>
        </Stack>

        {/* Offers Grid */}
        {offers.length > 0 ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
            {offers.map((offer, index) => (
              <Card
                key={offer._id}
                radius="xl"
                p={0}
                style={{
                  overflow: "hidden",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  animation: `slideUp 0.6s ease ${index * 0.1}s both`,
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 25px 70px rgba(79, 70, 229, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Shimmer Effect on Hover */}
                <Box
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
                    backgroundSize: "200% 100%",
                    pointerEvents: "none",
                    opacity: 0,
                    transition: "opacity 0.5s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = 1;
                    e.currentTarget.style.animation = "shimmer 2s ease-in-out infinite";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = 0;
                  }}
                />

                <Card.Section style={{ position: "relative" }}>
                  <Box
                    style={{
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <Image
                      src={
                        offer.image ||
                        "https://placehold.co/600x400/4f46e5/white?text=Offer"
                      }
                      alt={offer.title}
                      height={260}
                      fit="cover"
                      style={{
                        transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    />
                  </Box>

                  {/* Discount Badge - Animated */}
                  <Badge
                    size="xl"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#ef4444", to: "#dc2626" }}
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      padding: "8px 20px",
                      fontSize: 20,
                      fontWeight: 900,
                      boxShadow: "0 8px 30px rgba(239, 68, 68, 0.4)",
                      animation: "pulseGlow 2s ease-in-out infinite",
                      zIndex: 2,
                    }}
                  >
                    {offer.discount}% OFF
                  </Badge>

                  {/* Top Border Glow */}
                  <Box
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 3,
                      background: "linear-gradient(90deg, #4f46e5, #7c3aed, #4f46e5)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 3s ease-in-out infinite",
                      zIndex: 3,
                    }}
                  />
                </Card.Section>

                <Box p="xl">
                  {/* Tag */}
                  <Group gap="xs" mb="xs">
                    <ThemeIcon size="sm" radius="xl" color="green" variant="light">
                      <FaTags size={12} />
                    </ThemeIcon>
                    <Text size="xs" fw={700} c="green">
                      Discount Offer
                    </Text>
                  </Group>

                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(20px, 1.4vw, 24px)",
                      fontWeight: 800,
                      color: isDark ? "white" : "#0f172a",
                      marginBottom: 8,
                    }}
                  >
                    {offer.title}
                  </Title>

                  <Text
                    size="sm"
                    c="dimmed"
                    style={{
                      fontSize: "clamp(14px, 0.9vw, 15px)",
                      lineHeight: 1.7,
                      marginBottom: 20,
                      minHeight: 50,
                    }}
                  >
                    {offer.description}
                  </Text>

                  <Divider mb="md" />

                  <Group justify="space-between" align="center">
                    <Badge
                      size="md"
                      radius="xl"
                      variant="light"
                      color="blue"
                      leftSection={<FaClock size={12} />}
                    >
                      Limited Time
                    </Badge>

                    <Button
                      component={Link}
                      to="/services"
                      variant="gradient"
                      gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                      radius="xl"
                      size="sm"
                      rightSection={<FaArrowRight size={14} />}
                      style={{
                        fontWeight: 600,
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateX(4px)";
                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(79, 70, 229, 0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateX(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      Book Now
                    </Button>
                  </Group>

                  {/* Rating */}
                  <Group gap="xs" mt="xs">
                    <FaStar size={12} color="#f59e0b" />
                    <FaStar size={12} color="#f59e0b" />
                    <FaStar size={12} color="#f59e0b" />
                    <FaStar size={12} color="#f59e0b" />
                    <FaStar size={12} color="#f59e0b" />
                    <Text size="xs" c="dimmed">(4.9)</Text>
                  </Group>
                </Box>
              </Card>
            ))}
          </SimpleGrid>
        ) : (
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
              <FaGift size={48} style={{ color: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db" }} />
              <Text size="lg" fw={600} c="dimmed">No Offers Available</Text>
              <Text size="sm" c="dimmed">Check back later for exciting discounts</Text>
            </Stack>
          </Paper>
        )}

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Grab exciting offers before they expire
          </Text>
          <Text size="xs" c="dimmed">
            {offers.length} offers available
          </Text>
        </Group>
      </Container>
    </Box>
  );
};

export default Offers;