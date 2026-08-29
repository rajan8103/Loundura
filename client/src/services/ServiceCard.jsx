import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  Card,
  Image,
  Text,
  Badge,
  Group,
  Button,
  Box,
  useMantineTheme,
  useMantineColorScheme,
  ActionIcon,
  Tooltip,
  Divider,
  Transition,
  Paper,
} from "@mantine/core";

import {
  FaShoppingCart,
  FaEye,
  FaRupeeSign,
  FaStar,
  FaTruck,
  FaClock,
} from "react-icons/fa";

import { addToCart } from "../redux/slices/cartSlice";

const ServiceCard = ({ service }) => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const addCartHandler = (e) => {
    e.stopPropagation();
    dispatch(
      addToCart({
        service: service._id,
        title: service.title,
        description: service.description,
        image: service.image,
        price: Number(service.price),
        quantity: 1,
      })
    );
    toast.success(`${service.title} added to cart 🛒`);
  };

  return (
    <Card
      radius="xl"
      p={0}
      style={{
        overflow: "hidden",
        background: isDark ? "rgba(255,255,255,0.03)" : "white",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
        transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        cursor: "pointer",
        boxShadow: isDark ? "none" : "0 4px 20px rgba(0,0,0,0.04)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
        e.currentTarget.style.boxShadow = "0 30px 80px rgba(79, 70, 229, 0.15)";
        e.currentTarget.style.borderColor = "rgba(79, 70, 229, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = isDark ? "none" : "0 4px 20px rgba(0,0,0,0.04)";
        e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
      }}
    >
      {/* ===== SHIMMER EFFECT ON HOVER ===== */}
      <Box
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
          backgroundSize: "200% 100%",
          pointerEvents: "none",
          opacity: 0,
          transition: "opacity 0.5s ease",
          zIndex: 1,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = 1;
          e.currentTarget.style.animation = "shimmer 2s ease-in-out infinite";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = 0;
        }}
      />

      <style>
        {`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 20px rgba(79, 70, 229, 0.2); }
            50% { box-shadow: 0 0 40px rgba(79, 70, 229, 0.4); }
          }
        `}
      </style>

      {/* ===== TOP BORDER GLOW ===== */}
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

      {/* ===== IMAGE SECTION ===== */}
      <Box style={{ position: "relative", overflow: "hidden" }}>
        <Image
          src={
            service.image && service.image.trim() !== ""
              ? service.image
              : "https://placehold.co/600x400/4f46e5/white?text=Laundry+Service"
          }
          alt={service.title}
          height={220}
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

        {/* ===== GRADIENT OVERLAY ===== */}
        <Box
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* ===== CATEGORY BADGE ===== */}
        <Badge
          size="lg"
          radius="xl"
          variant="gradient"
          gradient={{ from: "#4f46e5", to: "#7c3aed" }}
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            zIndex: 2,
            padding: "6px 18px",
            fontWeight: 700,
            boxShadow: "0 4px 20px rgba(79, 70, 229, 0.4)",
            animation: "pulseGlow 3s ease-in-out infinite",
          }}
        >
          {service.category}
        </Badge>

        {/* ===== PRICE BADGE ===== */}
        <Badge
          size="xl"
          radius="xl"
          variant="gradient"
          gradient={{ from: "#f59e0b", to: "#ef4444" }}
          style={{
            position: "absolute",
            bottom: 14,
            right: 14,
            zIndex: 2,
            padding: "6px 18px",
            fontSize: 16,
            fontWeight: 800,
            boxShadow: "0 4px 20px rgba(245, 158, 11, 0.4)",
          }}
          leftSection={<FaRupeeSign size={12} />}
        >
          {service.price}
        </Badge>

        {/* ===== RATING BADGE ===== */}
        <Badge
          size="md"
          radius="xl"
          variant="white"
          style={{
            position: "absolute",
            bottom: 14,
            left: 14,
            zIndex: 2,
            padding: "4px 14px",
            fontWeight: 600,
            color: "#1a1a2e",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
          }}
          leftSection={<FaStar size={12} color="#f59e0b" />}
        >
          4.9
        </Badge>
      </Box>

      {/* ===== CONTENT SECTION ===== */}
      <Box p="md">
        {/* Title */}
        <Text
          fw={700}
          size="md"
          c={isDark ? "white" : "#1a1a2e"}
          style={{
            fontSize: "clamp(16px, 1.1vw, 20px)",
            marginBottom: 4,
            transition: "color 0.3s ease",
          }}
        >
          {service.title}
        </Text>

        {/* Description */}
        <Text
          size="sm"
          c="dimmed"
          style={{
            fontSize: "clamp(13px, 0.85vw, 14px)",
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            marginBottom: 12,
            minHeight: 42,
          }}
        >
          {service.description}
        </Text>

        {/* ===== FEATURES ===== */}
        <Group gap="xs" mb="md">
          <Group gap={4}>
            <FaTruck size={12} color="#4f46e5" />
            <Text size="xs" c="dimmed">Free Pickup</Text>
          </Group>
          <Divider orientation="vertical" size="sm" />
          <Group gap={4}>
            <FaClock size={12} color="#22c55e" />
            <Text size="xs" c="dimmed">24/7</Text>
          </Group>
        </Group>

        <Divider mb="md" />

        {/* ===== BUTTONS ===== */}
        <Group gap="sm">
          <Button
            onClick={addCartHandler}
            variant="gradient"
            gradient={{ from: "#4f46e5", to: "#7c3aed" }}
            radius="xl"
            size="sm"
            leftSection={<FaShoppingCart size={14} />}
            style={{
              flex: 1,
              fontWeight: 600,
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(79, 70, 229, 0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(79, 70, 229, 0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(79, 70, 229, 0.25)";
            }}
          >
            Add to Cart
          </Button>

          <Tooltip label="View Details" position="top" withArrow>
            <Button
              component={Link}
              to={`/services/${service._id}`}
              variant="light"
              color="blue"
              radius="xl"
              size="sm"
              style={{
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <FaEye size={14} />
            </Button>
          </Tooltip>
        </Group>
      </Box>
    </Card>
  );
};

export default ServiceCard;