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
  Button,
  Box,
  Paper,
  Divider,
  useMantineTheme,
  useMantineColorScheme,
  Center,
  ThemeIcon,
  Accordion,
  SimpleGrid,
} from "@mantine/core";

import {
  FaChevronDown,
  FaChevronUp,
  FaQuestionCircle,
  FaTshirt,
  FaTruck,
  FaClock,
  FaShieldAlt,
  FaRupeeSign,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const faqs = [
  {
    question: "What is Laundora?",
    answer:
      "Laundora is an online laundry service that provides doorstep pickup, professional washing, ironing, dry cleaning, and doorstep delivery for customers.",
  },
  {
    question: "Which areas do you currently serve?",
    answer:
      "Currently we are starting our services from Vijay Nagar, Indore. Our goal is to expand across the entire city of Indore and later provide services throughout India.",
  },
  {
    question: "Who can use Laundora?",
    answer:
      "Anyone can use Laundora, but our primary focus is helping hostel students, working professionals, PG residents, and busy families who don't have enough time for laundry.",
  },
  {
    question: "How do I book a laundry service?",
    answer:
      "Simply browse our services, select your preferred laundry package, choose the quantity, provide your pickup address, and confirm your booking.",
  },
  {
    question: "How does pickup work?",
    answer:
      "Our delivery partner will visit your provided address at the selected pickup time and collect your clothes safely.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. Every order can be tracked from your My Orders page where you'll see real-time status updates like Pending, Washing, Ironing, and Delivered.",
  },
  {
    question: "Do you offer same-day delivery?",
    answer:
      "Same-day delivery depends on service availability and workload. Standard delivery usually takes 24–48 hours.",
  },
  {
    question: "How are clothes washed?",
    answer:
      "We use professional washing machines, premium detergents, and proper fabric care methods to ensure high-quality cleaning.",
  },
  {
    question: "Are my clothes washed separately?",
    answer:
      "Yes. Clothes are handled carefully to maintain hygiene and prevent color transfer whenever required.",
  },
  {
    question: "Do you provide dry cleaning?",
    answer:
      "Yes. Premium dry cleaning is available for delicate garments, suits, jackets, blankets, curtains, and other special fabrics.",
  },
  {
    question: "How are prices calculated?",
    answer:
      "Prices depend on the selected service, garment type, quantity, and special care requirements.",
  },
  {
    question: "Which payment methods are available?",
    answer:
      "Currently Cash on Delivery is available. Online payment options will be introduced in future updates.",
  },
  {
    question: "Can I cancel my order?",
    answer: "Yes. Orders can be cancelled before the pickup process starts.",
  },
  {
    question: "What if my clothes are damaged?",
    answer:
      "Customer satisfaction is our priority. If any issue occurs, please contact our support team immediately and we will investigate the matter.",
  },
  {
    question: "Do you provide ironing service only?",
    answer:
      "Yes. Customers can choose only ironing service without selecting washing.",
  },
  {
    question: "How can I contact Laundora?",
    answer:
      "You can contact us using our Contact page, email, or phone support during business hours.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Yes. Your personal information is securely stored and never shared with unauthorized third parties.",
  },
  {
    question: "Can I schedule pickup for another day?",
    answer:
      "Yes. During booking you can select your preferred pickup date and time.",
  },
  {
    question: "Do you provide hostel laundry plans?",
    answer:
      "Yes. We are especially building affordable laundry packages for hostel students and PG residents.",
  },
  {
    question: "What is Laundora's future vision?",
    answer:
      "Our dream is to serve every hostel student and working professional in Indore first and then expand Laundora across every major city in India.",
  },
];

const FAQ = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const stats = [
    { icon: FaTshirt, label: "Services", value: "20+" },
    { icon: FaTruck, label: "Delivery", value: "Free" },
    { icon: FaClock, label: "Support", value: "24/7" },
    { icon: FaShieldAlt, label: "Satisfaction", value: "100%" },
  ];

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark ? "#0a0a12" : "#f4f7fb",
      }}
    >
      {/* ============================================================ */}
      {/* HERO SECTION */}
      {/* ============================================================ */}
      <Box
        style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
          padding: "80px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative Elements */}
        <Box
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(79, 70, 229, 0.06)",
            animation: "float 20s ease-in-out infinite",
          }}
        />
        <Box
          style={{
            position: "absolute",
            bottom: -100,
            left: -100,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(124, 58, 237, 0.04)",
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
            @keyframes fadeDown {
              from { opacity: 0; transform: translateY(-30px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}
        </style>

        <Container size="md" style={{ position: "relative", zIndex: 1 }}>
          <ThemeIcon
            size={80}
            radius="xl"
            variant="gradient"
            gradient={{ from: "#4f46e5", to: "#7c3aed" }}
            style={{
              marginBottom: 20,
              boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
              animation: "fadeDown 0.6s ease",
            }}
          >
            <FaQuestionCircle size={40} />
          </ThemeIcon>

          <Title
            order={1}
            c="white"
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 900,
              marginBottom: 12,
              animation: "fadeDown 0.8s ease",
            }}
          >
            Frequently Asked Questions
          </Title>

          <Text
            c="rgba(255,255,255,0.8)"
            size="lg"
            style={{
              fontSize: "clamp(16px, 1.1vw, 20px)",
              maxWidth: 600,
              margin: "auto",
              animation: "fadeDown 1s ease",
            }}
          >
            Find answers to the most common questions about Laundora.
          </Text>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* STATS SECTION */}
      {/* ============================================================ */}
      <Container size="xl" style={{ marginTop: -30, position: "relative", zIndex: 2 }}>
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Paper
                key={index}
                radius="xl"
                p="md"
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(79, 70, 229, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.04)";
                }}
              >
                <ThemeIcon
                  size={40}
                  radius="xl"
                  color="blue"
                  variant="light"
                  style={{ marginBottom: 6 }}
                >
                  <Icon size={20} />
                </ThemeIcon>
                <Text fw={700} size="xl" c={isDark ? "white" : "#1a1a2e"}>
                  {stat.value}
                </Text>
                <Text size="xs" c="dimmed">{stat.label}</Text>
              </Paper>
            );
          })}
        </SimpleGrid>
      </Container>

      {/* ============================================================ */}
      {/* FAQ ACCORDION */}
      {/* ============================================================ */}
      <Container size="md" py={{ base: 40, md: 60 }}>
        <Accordion
          variant="separated"
          radius="lg"
          chevron={<FaChevronDown size={16} />}
          styles={{
            item: {
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
              borderRadius: 16,
              marginBottom: 16,
              boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 8px 30px rgba(79, 70, 229, 0.06)",
              },
            },
            control: {
              padding: "16px 20px",
              "&:hover": {
                background: "transparent",
              },
            },
            label: {
              fontSize: "clamp(15px, 1vw, 18px)",
              fontWeight: 600,
              color: isDark ? "white" : "#1a1a2e",
            },
            content: {
              padding: "0 20px 20px",
              color: isDark ? "rgba(255,255,255,0.7)" : "#555",
              fontSize: "clamp(14px, 0.9vw, 16px)",
              lineHeight: 1.8,
            },
            chevron: {
              color: "#4f46e5",
            },
          }}
        >
          {faqs.map((faq, index) => (
            <Accordion.Item key={index} value={faq.question}>
              <Accordion.Control>
                <Group gap="sm">
                  <Badge
                    radius="xl"
                    color="blue"
                    variant="light"
                    size="sm"
                    style={{ fontWeight: 700 }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Badge>
                  {faq.question}
                </Group>
              </Accordion.Control>
              <Accordion.Panel>
                <Divider mb="sm" />
                {faq.answer}
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* ============================================================ */}
        {/* CONTACT CTA */}
        {/* ============================================================ */}
        <Paper
          radius="xl"
          p={{ base: 24, md: 35 }}
          mt={40}
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            textAlign: "center",
          }}
        >
          <Stack align="center" gap="sm">
            <Text fw={700} size="lg" c={isDark ? "white" : "#1a1a2e"}>
              Still have questions?
            </Text>
            <Text size="sm" c="dimmed">
              We're here to help you with any queries you may have.
            </Text>
            <Group gap="md">
              <Button
                component="a"
                href="mailto:support@laundora.com"
                variant="light"
                color="blue"
                radius="xl"
                leftSection={<FaEnvelope size={16} />}
              >
                Email Us
              </Button>
              <Button
                component="a"
                href="tel:+919876543210"
                variant="light"
                color="green"
                radius="xl"
                leftSection={<FaPhoneAlt size={16} />}
              >
                Call Us
              </Button>
            </Group>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default FAQ;