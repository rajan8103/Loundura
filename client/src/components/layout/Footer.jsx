import {
  Container,
  Grid,
  Group,
  Stack,
  Text,
  Title,
  Anchor,
  Badge,
  ActionIcon,
  Box,
  Divider,
  Paper,
  Transition,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconPhone,
  IconMail,
  IconMapPin,
  IconArrowUpRight,
  IconChevronRight,
} from "@tabler/icons-react";

import { Link } from "react-router-dom";
import { useState } from "react";

const Footer = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";
  const [hoveredLink, setHoveredLink] = useState(null);

  const links = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/offers", label: "Offers" },
    { to: "/orders", label: "My Orders" },
    { to: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    {
      icon: IconBrandFacebook,
      color: "#1877f2",
      label: "Facebook",
      link: "https://facebook.com",
    },
    {
      icon: IconBrandInstagram,
      color: "#e4405f",
      label: "Instagram",
      link: "https://instagram.com",
    },
    {
      icon: IconBrandTwitter,
      color: "#1da1f2",
      label: "Twitter",
      link: "https://twitter.com",
    },
    {
      icon: IconBrandLinkedin,
      color: "#0a66c2",
      label: "LinkedIn",
      link: "https://linkedin.com",
    },
  ];

  const contactItems = [
    { icon: IconPhone, text: "+91 8103112435", label: "Phone" },
    { icon: IconMail, text: "support@laundora.com", label: "Email" },
    { icon: IconMapPin, text: "Vijay Nagar, Indore, MP, India", label: "Address" },
  ];

  return (
    <Box
      component="footer"
      bg={isDark ? "dark.9" : "dark.9"}
      c="white"
      py={{ base: 50, md: 70 }}
      mt={{ base: 60, md: 80 }}
      style={{
        position: "relative",
        overflow: "hidden",
        borderTop: "3px solid #228be6",
      }}
    >
      {/* Animated Gradient Background */}
      <Box
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 0% 0%, rgba(34, 139, 230, 0.05) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative Circle */}
      <Box
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 230, 0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container size="xl" style={{ position: "relative", zIndex: 1 }}>
        <Grid gutter={{ base: 40, md: 60 }}>
          {/* ===== BRAND SECTION ===== */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Stack gap="lg">
              <Title
                order={2}
                c="white"
                style={{
                  fontSize: "clamp(28px, 4vw, 38px)",
                  letterSpacing: "-0.5px",
                }}
              >
                Laundora
                <Text
                  component="span"
                  variant="gradient"
                  gradient={{ from: "#228be6", to: "#4dabf7" }}
                  style={{
                    display: "inline-block",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  
                </Text>
              </Title>

              <Text
                c="gray.4"
                size="sm"
                lh={1.8}
                style={{
                  maxWidth: 400,
                  fontSize: "clamp(14px, 1vw, 16px)",
                }}
              >
                Professional laundry and dry cleaning services
                with doorstep pickup and delivery. Fast,
                affordable and trusted by thousands of
                customers.
              </Text>

              <Badge
                color="blue"
                variant="light"
                size="lg"
                radius="xl"
                w="fit-content"
                styles={{
                  root: {
                    animation: "pulse 2s infinite",
                    fontWeight: 600,
                    padding: "8px 20px",
                  },
                }}
              >
                <Group gap="xs">
                  <Box
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: "#40c057",
                      animation: "blink 1.5s infinite",
                    }}
                  />
                  Available 24/7
                </Group>
              </Badge>

              <style>
                {`
                  @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.8; }
                  }
                  @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                  }
                `}
              </style>
            </Stack>
          </Grid.Col>

          {/* ===== QUICK LINKS ===== */}
          <Grid.Col span={{ base: 6, md: 2 }}>
            <Title
              order={4}
              mb="md"
              style={{
                color: "#228be6",
                fontSize: "clamp(16px, 1.2vw, 20px)",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              Quick Links
            </Title>

            <Stack gap="xs">
              {links.map((item, index) => (
                <Anchor
                  key={item.to}
                  component={Link}
                  to={item.to}
                  underline="never"
                  c={hoveredLink === index ? "white" : "gray.4"}
                  onMouseEnter={() => setHoveredLink(index)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform: hoveredLink === index ? "translateX(8px)" : "translateX(0)",
                    fontSize: "clamp(14px, 0.9vw, 15px)",
                    padding: "4px 0",
                    position: "relative",
                  }}
                >
                  <IconChevronRight
                    size={14}
                    style={{
                      opacity: hoveredLink === index ? 1 : 0,
                      transition: "all 0.3s ease",
                      color: "#228be6",
                    }}
                  />
                  {item.label}
                  <IconArrowUpRight
                    size={12}
                    style={{
                      opacity: hoveredLink === index ? 1 : 0,
                      transition: "all 0.3s ease",
                      transform: hoveredLink === index ? "translate(0, -2px)" : "translate(0, 0)",
                    }}
                  />
                </Anchor>
              ))}
            </Stack>
          </Grid.Col>

          {/* ===== CONTACT ===== */}
          <Grid.Col span={{ base: 6, md: 3 }}>
            <Title
              order={4}
              mb="md"
              style={{
                color: "#228be6",
                fontSize: "clamp(16px, 1.2vw, 20px)",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              Contact
            </Title>

            <Stack gap="md">
              {contactItems.map((item, index) => (
                <Group
                  key={index}
                  gap="sm"
                  align="flex-start"
                  style={{
                    transition: "transform 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(5px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <ActionIcon
                    variant="light"
                    color="blue"
                    radius="xl"
                    size="lg"
                    style={{
                      transition: "all 0.3s ease",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.1) rotate(-5deg)";
                      e.currentTarget.style.boxShadow = "0 4px 15px rgba(34, 139, 230, 0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1) rotate(0deg)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <item.icon size={18} />
                  </ActionIcon>

                  <Text
                    size="sm"
                    c="gray.4"
                    style={{
                      fontSize: "clamp(13px, 0.85vw, 14px)",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#228be6";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "";
                    }}
                  >
                    {item.text}
                  </Text>
                </Group>
              ))}
            </Stack>
          </Grid.Col>

          {/* ===== SOCIAL ===== */}
          <Grid.Col span={{ base: 12, md: 3 }}>
            <Title
              order={4}
              mb="md"
              style={{
                color: "#228be6",
                fontSize: "clamp(16px, 1.2vw, 20px)",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              Follow Us
            </Title>

            <Text
              size="sm"
              c="gray.4"
              mb="lg"
              style={{
                fontSize: "clamp(13px, 0.85vw, 14px)",
              }}
            >
              Stay connected with us on social media.
            </Text>

            <Group gap="md">
              {socialLinks.map((social, index) => (
                <ActionIcon
                  key={index}
                  component="a"
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="xl"
                  radius="xl"
                  variant="light"
                  style={{
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(34, 139, 230, 0.1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px) scale(1.1)";
                    e.currentTarget.style.backgroundColor = social.color;
                    e.currentTarget.style.color = "white";
                    e.currentTarget.style.boxShadow = `0 8px 25px ${social.color}40`;
                    e.currentTarget.style.borderColor = social.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.backgroundColor = isDark
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(255,255,255,0.08)";
                    e.currentTarget.style.color = "";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "rgba(34, 139, 230, 0.1)";
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </ActionIcon>
              ))}
            </Group>

            {/* Newsletter (Optional) */}
            <Paper
              mt="xl"
              p="md"
              radius="md"
              style={{
                background: "rgba(34, 139, 230, 0.05)",
                border: "1px solid rgba(34, 139, 230, 0.1)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(34, 139, 230, 0.1)";
                e.currentTarget.style.borderColor = "rgba(34, 139, 230, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(34, 139, 230, 0.05)";
                e.currentTarget.style.borderColor = "rgba(34, 139, 230, 0.1)";
              }}
            >
              <Text size="xs" c="gray.5" fw={600} tt="uppercase" ta="center">
                🌟 500+ Happy Customers
              </Text>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* ===== DIVIDER ===== */}
        <Divider
          my={{ base: 30, md: 40 }}
          color="gray.8"
          style={{
            background: "linear-gradient(90deg, #228be6, transparent, #228be6)",
            height: 1,
          }}
        />

        {/* ===== BOTTOM ===== */}
        <Group
          justify="space-between"
          wrap="wrap"
          style={{
            flexDirection: "row",
          }}
        >
          <Text
            size="sm"
            c="gray.5"
            style={{
              fontSize: "clamp(12px, 0.8vw, 14px)",
            }}
          >
            © {new Date().getFullYear()}{" "}
            <Text
              component="span"
              fw={700}
              style={{
                background: "linear-gradient(135deg, #228be6, #4dabf7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Laundora
            </Text>{" "}
            All Rights Reserved.
          </Text>

          <Group gap="lg">
            {["Privacy", "Terms"].map((item) => (
              <Anchor
                key={item}
                component={Link}
                to={`/${item.toLowerCase()}`}
                underline="never"
                c="gray.5"
                style={{
                  transition: "all 0.3s ease",
                  fontSize: "clamp(12px, 0.8vw, 14px)",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#228be6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "";
                }}
              >
                {item}
              </Anchor>
            ))}
          </Group>
        </Group>
      </Container>
    </Box>
  );
};

export default Footer;