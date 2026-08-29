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
  ThemeIcon,
  Loader,
  Center,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
  Overlay,
} from "@mantine/core";

import {
  IconArrowRight,
  IconTag,
  IconDiscount,
  IconGift,
  IconSparkles,
  IconClock,
  IconStar,
} from "@tabler/icons-react";

import { getOffers } from "../../services/offerService";

const OffersPreview = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const data = await getOffers();

        if (Array.isArray(data)) {
          setOffers(data);
        } else {
          setOffers(data.offers || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load offers");
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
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
      {/* ===== HERO SECTION ===== */}
      <Box
        style={{
          position: "relative",
          height: "60vh",
          minHeight: 400,
          maxHeight: 600,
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
            width: 400,
            height: 400,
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
            width: 300,
            height: 300,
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
                      padding: "8px 24px",
                      fontSize: "clamp(12px, 0.9vw, 14px)",
                      fontWeight: 600,
                      color: "#228be6",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    },
                  }}
                  leftSection={<IconTag size={16} />}
                >
                  Exclusive Offers
                </Badge>

                {/* Heading */}
                <Title
                  order={1}
                  c="white"
                  style={{
                    fontSize: "clamp(32px, 5vw, 56px)",
                    fontWeight: 900,
                    lineHeight: 1.1,
                  }}
                >
                  Save More
                </Title>
                <Title
                  order={1}
                  style={{
                    fontSize: "clamp(28px, 4vw, 48px)",
                    fontWeight: 900,
                    lineHeight: 1.1,
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  On Laundry Services
                </Title>

                {/* Description */}
                <Text
                  size="lg"
                  c="rgba(255,255,255,0.85)"
                  style={{
                    fontSize: "clamp(15px, 1.1vw, 18px)",
                    lineHeight: 1.8,
                  }}
                >
                  Enjoy premium washing, dry cleaning and doorstep pickup services
                  with special discounts.
                </Text>

                {/* Button */}
                <Button
                  component={Link}
                  to="/services"
                  size="lg"
                  radius="xl"
                  variant="white"
                  style={{
                    padding: "12px 36px",
                    fontWeight: 600,
                    fontSize: "clamp(14px, 1vw, 16px)",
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
                  rightSection={<IconArrowRight size={20} />}
                >
                  Book Now
                </Button>
              </Stack>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* ===== OFFERS LIST ===== */}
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
              Special Deals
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
              Latest Laundry Offers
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
              Affordable prices with premium quality cleaning.
            </Text>
          </Stack>

          {/* Offers Grid */}
          <SimpleGrid
            cols={{ base: 1, sm: 2, md: 3 }}
            spacing={{ base: 20, md: 30 }}
            verticalSpacing={{ base: 20, md: 30 }}
          >
            {offers.slice(0, 3).map((offer) => (
              <Card
                key={offer._id}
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
                      offer.image ||
                      "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=900"
                    }
                    alt={offer.title}
                    height={220}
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

                  {/* Discount Badge */}
                  <Badge
                    size="xl"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#fa5252", to: "#ff6b6b" }}
                    style={{
                      position: "absolute",
                      top: 15,
                      right: 15,
                      zIndex: 2,
                      padding: "8px 18px",
                      fontSize: 18,
                      fontWeight: 800,
                      boxShadow: "0 4px 20px rgba(250, 82, 82, 0.4)",
                    }}
                  >
                    {offer.discount}% OFF
                  </Badge>

                  {/* Gradient Overlay */}
                  <Box
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "50%",
                      background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)",
                    }}
                  />
                </Card.Section>

                <Box p={{ base: 20, md: 24 }}>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 22px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "dark.9",
                      marginBottom: 8,
                    }}
                  >
                    {offer.title}
                  </Title>

                  <Text
                    size="sm"
                    c={isDark ? "gray.5" : "gray.6"}
                    style={{
                      fontSize: "clamp(13px, 0.9vw, 14px)",
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    {offer.description}
                  </Text>

                  <Divider mb="md" />

                  <Button
                    component={Link}
                    to="/services"
                    variant="light"
                    color="blue"
                    fullWidth
                    rightSection={<IconArrowRight size={18} />}
                    styles={{
                      root: {
                        fontWeight: 600,
                        height: 44,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          background: "#228be6",
                          color: "white",
                          transform: "translateX(4px)",
                          boxShadow: "0 4px 20px rgba(34, 139, 230, 0.3)",
                        },
                      },
                    }}
                  >
                    Claim Offer
                  </Button>
                </Box>
              </Card>
            ))}
          </SimpleGrid>

          {/* Bottom Button */}
          <Box ta="center" mt={{ base: 40, md: 60 }}>
            <Button
              component={Link}
              to="/offers"
              size="xl"
              radius="xl"
              variant="gradient"
              gradient={{ from: "#1a2a6c", to: "#228be6", deg: 45 }}
              styles={{
                root: {
                  padding: "16px 50px",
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
              rightSection={<IconArrowRight size={22} />}
            >
              View All Offers
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default OffersPreview;