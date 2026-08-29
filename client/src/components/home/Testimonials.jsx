import { useState } from "react";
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
  Avatar,
  ThemeIcon,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
  Rating,
  Transition,
} from "@mantine/core";

import {
  IconStar,
  IconStarFilled,
  IconQuote,
  IconUsers,
  IconPackage,
  IconAward,
  IconClock,
} from "@tabler/icons-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    city: "Vijay Nagar, Indore",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "Excellent laundry service! My clothes were picked up on time and delivered fresh, clean, and perfectly ironed.",
    rating: 5,
    date: "2 days ago",
  },
  {
    id: 2,
    name: "Priya Verma",
    city: "Indore",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The booking process was simple and the quality of dry cleaning exceeded my expectations.",
    rating: 5,
    date: "5 days ago",
  },
  {
    id: 3,
    name: "Aman Gupta",
    city: "indore",
    image: "https://i.pravatar.cc/150?img=14",
    review:
      "Affordable pricing with excellent customer support. I use this service every week.",
    rating: 4,
    date: "1 week ago",
  },
  {
    id: 4,
    name: "Sneha Patel",
    city: "Indore",
    image: "https://i.pravatar.cc/150?img=45",
    review:
      "The best laundry service in town! They handle my delicate fabrics with utmost care.",
    rating: 5,
    date: "3 days ago",
  },
  {
    id: 5,
    name: "Vikram Singh",
    city: "indore",
    image: "https://i.pravatar.cc/150?img=53",
    review:
      "Quick turnaround time and amazing quality. Highly recommended for busy professionals.",
    rating: 5,
    date: "1 day ago",
  },
  {
    id: 6,
    name: "Ananya Reddy",
    city: "indore",
    image: "https://i.pravatar.cc/150?img=62",
    review:
      "I love the doorstep service! Saves so much time and clothes come back smelling fresh.",
    rating: 4,
    date: "4 days ago",
  },
];

const stats = [
  { icon: IconUsers, value: "500+", label: "Happy Customers", color: "blue" },
  { icon: IconPackage, value: "2000+", label: "Orders Delivered", color: "cyan" },
  { icon: IconStarFilled, value: "4.9★", label: "Average Rating", color: "yellow" },
  { icon: IconAward, value: "3+", label: "Years Experience", color: "green" },
];

const Testimonials = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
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
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.03) 0%, transparent 70%)",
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
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.02) 0%, transparent 70%)",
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
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 20px rgba(34, 139, 230, 0.1); }
            50% { box-shadow: 0 0 40px rgba(34, 139, 230, 0.2); }
          }
        `}
      </style>

      <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
        {/* ===== HEADING ===== */}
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
                animation: "pulseGlow 3s ease-in-out infinite",
              },
            }}
            
          >
            Testimonials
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
            What Our Customers Say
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
            Thousands of customers trust us for reliable laundry and dry
            cleaning services.
          </Text>
        </Stack>

        {/* ===== STATS ===== */}
        <SimpleGrid
          cols={{ base: 2, sm: 4 }}
          spacing={{ base: 10, md: 20 }}
          mb={{ base: 40, md: 60 }}
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Paper
                key={index}
                radius="xl"
                p={{ base: 15, md: 25 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.9)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(34, 139, 230, 0.06)"}`,
                  textAlign: "center",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  backdropFilter: "blur(10px)",
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px) scale(1.03)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(34, 139, 230, 0.12)";
                  e.currentTarget.style.borderColor = "rgba(34, 139, 230, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(34, 139, 230, 0.06)";
                }}
              >
                <ThemeIcon
                  size={40}
                  radius="xl"
                  variant="light"
                  color={stat.color}
                  style={{
                    marginBottom: 8,
                  }}
                >
                  <IconComponent size={20} />
                </ThemeIcon>
                <Text
                  fw={900}
                  c="blue"
                  style={{
                    fontSize: "clamp(20px, 2vw, 32px)",
                  }}
                >
                  {stat.value}
                </Text>
                <Text
                  size="sm"
                  c={isDark ? "gray.5" : "gray.6"}
                  fw={500}
                  style={{
                    fontSize: "clamp(11px, 0.8vw, 13px)",
                  }}
                >
                  {stat.label}
                </Text>
              </Paper>
            );
          })}
        </SimpleGrid>

        {/* ===== TESTIMONIALS GRID ===== */}
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3 }}
          spacing={{ base: 20, md: 30 }}
          verticalSpacing={{ base: 20, md: 30 }}
        >
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              shadow="md"
              radius="lg"
              p={{ base: 24, md: 30 }}
              style={{
                background: isDark ? "dark.7" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                animation: `slideUp 0.6s ease-out ${index * 0.1 + 0.2}s both`,
                cursor: "default",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Decorative Quote Icon */}
              <Box
                style={{
                  position: "absolute",
                  top: -10,
                  right: -10,
                  fontSize: 80,
                  color: isDark ? "rgba(255,255,255,0.02)" : "rgba(34, 139, 230, 0.03)",
                  transform: "rotate(15deg)",
                }}
              >
                <IconQuote size={80} />
              </Box>

              {/* Top Border Glow */}
              <Box
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: "linear-gradient(90deg, #228be6, #4dabf7)",
                  opacity: hoveredIndex === index ? 1 : 0,
                  transition: "opacity 0.4s ease",
                }}
              />

              {/* Rating Stars */}
              <Group gap={4} mb={12}>
                <Rating
                  value={testimonial.rating}
                  readOnly
                  size="md"
                  fractions={2}
                  color="yellow"
                />
                <Text size="xs" c="dimmed" ml={4}>
                  ({testimonial.rating}.0)
                </Text>
              </Group>

              {/* Review Text */}
              <Text
                size="sm"
                c={isDark ? "gray.3" : "gray.7"}
                style={{
                  fontSize: "clamp(13px, 0.9vw, 15px)",
                  lineHeight: 1.8,
                  fontStyle: "italic",
                  minHeight: 70,
                  marginBottom: 16,
                }}
              >
                "{testimonial.review}"
              </Text>

              <Divider mb={16} />

              {/* User Info */}
              <Group gap={12}>
                <Avatar
                  src={testimonial.image}
                  alt={testimonial.name}
                  size={48}
                  radius="xl"
                  style={{
                    border: `2px solid ${hoveredIndex === index ? "#228be6" : "transparent"}`,
                    transition: "all 0.3s ease",
                    boxShadow: hoveredIndex === index ? "0 0 20px rgba(34, 139, 230, 0.2)" : "none",
                  }}
                />
                <Box style={{ flex: 1 }}>
                  <Text
                    fw={700}
                    c={isDark ? "white" : "dark.9"}
                    style={{
                      fontSize: "clamp(14px, 1vw, 16px)",
                    }}
                  >
                    {testimonial.name}
                  </Text>
                  <Group gap={4}>
                    <Text
                      size="sm"
                      c="dimmed"
                      style={{
                        fontSize: "clamp(12px, 0.8vw, 13px)",
                      }}
                    >
                      {testimonial.city}
                    </Text>
                    <Text size="xs" c="dimmed">
                      •
                    </Text>
                    <Text
                      size="xs"
                      c="dimmed"
                      style={{
                        fontSize: "clamp(10px, 0.7vw, 12px)",
                      }}
                    >
                      {testimonial.date}
                    </Text>
                  </Group>
                </Box>
              </Group>

              {/* Verified Badge */}
              <Badge
                variant="light"
                color="green"
                radius="xl"
                size="sm"
                style={{
                  position: "absolute",
                  bottom: 20,
                  right: 20,
                  fontSize: 10,
                }}
              >
                ✓ Verified
              </Badge>
            </Card>
          ))}
        </SimpleGrid>

        {/* ===== CTA BANNER ===== */}
        <Paper
          mt={{ base: 50, md: 70 }}
          p={{ base: 24, md: 40 }}
          radius="xl"
          style={{
            background: "linear-gradient(135deg, #1a2a6c, #228be6)",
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
                fontSize: "clamp(20px, 2.5vw, 36px)",
                fontWeight: 700,
              }}
            >
              Join 500+ Happy Customers
            </Title>

            <Text
              c="rgba(255,255,255,0.85)"
              style={{
                fontSize: "clamp(14px, 1vw, 16px)",
                maxWidth: 500,
              }}
            >
              Experience premium laundry service trusted by thousands across India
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
                    color: "#228be6",
                  },
                }}
                
              >
                4.9/5 Rating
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
                    color: "#228be6",
                  },
                }}
                
              >
                Free Pickup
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
                    color: "#228be6",
                  },
                }}
                
              >
                Quality Guarantee
              </Badge>
            </Group>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Testimonials;