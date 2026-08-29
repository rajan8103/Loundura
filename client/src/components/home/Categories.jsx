import { Link } from "react-router-dom";
import {
  Container,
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
  useMantineColorScheme,
  Divider,
} from "@mantine/core";

import { IconArrowRight } from "@tabler/icons-react";

const categories = [
  {
    id: 1,
    title: "Men",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600",
    description: "Shirts, T-Shirts, Jeans, Pants, Jackets & More",
    items: 12,
    rating: 4.8,
  },
  {
    id: 2,
    title: "Women",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
    description: "Sarees, Suits, Dresses, Kurtis & More",
    items: 15,
    rating: 4.9,
  },
  {
    id: 3,
    title: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Sneakers, Sports Shoes, Leather Shoes",
    items: 8,
    rating: 4.7,
  },
  {
    id: 4,
    title: "Blankets",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    description: "Blankets, Quilts, Comforters",
    items: 6,
    rating: 4.6,
  },
  {
    id: 5,
    title: "Curtains",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600",
    description: "Home & Office Curtains Cleaning",
    items: 5,
    rating: 4.5,
  },
  {
    id: 6,
    title: "Dry Cleaning",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600",
    description: "Premium Dry Cleaning Services",
    items: 10,
    rating: 4.9,
  },
];

const Categories = () => {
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
            Explore Our Categories
          </Badge>

          <Title
            order={1}
            ta="center"
            style={{
              fontSize: "clamp(32px, 4.5vw, 52px)",
              fontWeight: 900,
              lineHeight: 1.1,
              background: "linear-gradient(135deg, #1a2a6c, #228be6, #4dabf7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Premium Laundry Services
          </Title>

          <Title
            order={2}
            ta="center"
            fw={500}
            c={isDark ? "gray.4" : "dimmed"}
            style={{
              fontSize: "clamp(16px, 1.2vw, 20px)",
              fontWeight: 400,
              marginTop: 8,
            }}
          >
            Specialized cleaning for every fabric with meticulous care
          </Title>

          <Text
            size="lg"
            c={isDark ? "gray.5" : "gray.6"}
            ta="center"
            maw={700}
            style={{
              fontSize: "clamp(14px, 1vw, 16px)",
              lineHeight: 1.8,
              marginTop: 4,
            }}
          >
            From everyday essentials to luxury garments, we deliver 
            pristine results with our advanced cleaning technology.
          </Text>
        </Stack>

        {/* ===== STATS ROW ===== */}
        <Group
          justify="center"
          gap={{ base: 20, md: 50 }}
          mb={{ base: 40, md: 60 }}
          wrap="wrap"
        >
          <Stack align="center" gap={4}>
            <Text fw={900} c="blue" style={{ fontSize: "clamp(24px, 2vw, 32px)" }}>
              50+
            </Text>
            <Text size="sm" c="dimmed" fw={500}>
              Service Types
            </Text>
          </Stack>
          <Divider orientation="vertical" color="gray.4" />
          <Stack align="center" gap={4}>
            <Text fw={900} c="blue" style={{ fontSize: "clamp(24px, 2vw, 32px)" }}>
              10K+
            </Text>
            <Text size="sm" c="dimmed" fw={500}>
              Happy Customers
            </Text>
          </Stack>
          <Divider orientation="vertical" color="gray.4" />
          <Stack align="center" gap={4}>
            <Text fw={900} c="blue" style={{ fontSize: "clamp(24px, 2vw, 32px)" }}>
              4.9★
            </Text>
            <Text size="sm" c="dimmed" fw={500}>
              Average Rating
            </Text>
          </Stack>
        </Group>

        {/* ===== CATEGORIES GRID ===== */}
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3 }}
          spacing={{ base: 20, md: 30 }}
          verticalSpacing={{ base: 20, md: 30 }}
        >
          {categories.map((category) => (
            <Card
              key={category.id}
              shadow="md"
              radius="lg"
              p={0}
              style={{
                overflow: "hidden",
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)"}`,
                background: isDark ? "dark.7" : "white",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-16px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 25px 70px rgba(34, 139, 230, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              {/* Category Number Badge */}
              <Badge
                variant="filled"
                color="blue"
                radius="xl"
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  zIndex: 2,
                  fontSize: 12,
                  padding: "4px 12px",
                  boxShadow: "0 4px 12px rgba(34, 139, 230, 0.3)",
                }}
              >
                {String(category.id).padStart(2, "0")}
              </Badge>

              <Card.Section
                style={{
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  height={280}
                  fit="cover"
                  style={{
                    transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />

                {/* Gradient Overlay */}
                <Box
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "65%",
                    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
                  }}
                />

                {/* Category Label on Image */}
                <Badge
                  size="xl"
                  radius="xl"
                  variant="white"
                  style={{
                    position: "absolute",
                    bottom: 20,
                    left: 20,
                    zIndex: 2,
                    fontSize: 18,
                    fontWeight: 700,
                    padding: "8px 20px",
                    color: "#228be6",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                  }}
                >
                  {category.title}
                </Badge>

                {/* Rating Badge */}
                <Badge
                  size="md"
                  radius="xl"
                  variant="light"
                  color="yellow"
                  style={{
                    position: "absolute",
                    bottom: 20,
                    right: 20,
                    zIndex: 2,
                    padding: "6px 14px",
                    fontWeight: 600,
                  }}
                >
                  ⭐ {category.rating}
                </Badge>
              </Card.Section>

              <Box p={{ base: 20, md: 28 }}>
                <Group justify="space-between" align="center" mb={8}>
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(20px, 1.5vw, 24px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "dark.9",
                    }}
                  >
                    {category.title}
                  </Title>
                  <Badge
                    variant="light"
                    color="blue"
                    radius="xl"
                    size="sm"
                  >
                    {category.items} Services
                  </Badge>
                </Group>

                <Text
                  size="sm"
                  c={isDark ? "gray.5" : "gray.6"}
                  mb="lg"
                  style={{
                    fontSize: "clamp(13px, 0.9vw, 14px)",
                    lineHeight: 1.7,
                  }}
                >
                  {category.description}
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
                  Browse Services
                </Button>
              </Box>
            </Card>
          ))}
        </SimpleGrid>

        {/* ===== EXPLORE ALL BUTTON ===== */}
        <Box ta="center" mt={{ base: 50, md: 70 }}>
          <Button
            component={Link}
            to="/services"
            size="xl"
            radius="xl"
            variant="gradient"
            gradient={{ from: "#1a2a6c", to: "#228be6", deg: 45 }}
            styles={{
              root: {
                padding: "16px 60px",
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
            rightSection={
              <Box
                component="span"
                style={{
                  transition: "all 0.4s ease",
                  display: "inline-block",
                }}
              >
                <IconArrowRight size={22} />
              </Box>
            }
          >
            Discover All Services
          </Button>

          <Text
            size="sm"
            c="dimmed"
            mt="md"
            style={{
              fontSize: "clamp(12px, 0.8vw, 14px)",
            }}
          >
            Trusted by 10,000+ customers across India
          </Text>
        </Box>
      </Container>
    </Box>
  );
};

export default Categories;