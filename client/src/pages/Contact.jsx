import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  Container,
  Grid,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  Paper,
  Divider,
  TextInput,
  Textarea,
  useMantineTheme,
  useMantineColorScheme,
  Center,
  ThemeIcon,
  SimpleGrid,
  Alert,
  Loader,
} from "@mantine/core";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaClock,
  FaShieldAlt,
  FaUser,
  FaHeadset,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

import { submitContact, clearContactState } from "../redux/slices/contactSlice";

const Contact = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { loading, success, error } = useSelector((state) => state.contact);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Clear contact state on unmount
  useEffect(() => {
    return () => {
      dispatch(clearContactState());
    };
  }, [dispatch]);

  // Handle success/error from Redux
  useEffect(() => {
    if (success) {
      setSubmitted(true);
      toast.success(
        "✅ Message sent successfully! We'll get back to you soon.",
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      // Reset submitted state after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
        dispatch(clearContactState());
      }, 5000);
    }
    if (error) {
      toast.error(error || "❌ Failed to send message. Please try again.");
      dispatch(clearContactState());
    }
  }, [success, error, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      errors.message = "Message is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill all required fields correctly");
      return;
    }

    try {
      await dispatch(submitContact(formData)).unwrap();
    } catch (err) {
      // Error handled by useEffect
    }
  };

  const contactInfo = [
    {
      icon: FaPhoneAlt,
      label: "Phone",
      value: "+91 8103112435",
      sub: "Mon-Sat, 9AM - 9PM",
      color: "blue",
    },
    {
      icon: FaEnvelope,
      label: "Email",
      value: "support@laundora.com",
      sub: "We reply within 24 hours",
      color: "green",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Address",
      value: "Vijay Nagar, Indore, MP",
      sub: "Madhya Pradesh, India",
      color: "red",
    },
  ];

  const stats = [
    { icon: FaClock, label: "24/7 Support", value: "Always Available" },
    { icon: FaCheckCircle, label: "Response Time", value: "Within 1 Hour" },
    { icon: FaShieldAlt, label: "Satisfaction", value: "100% Guaranteed" },
  ];

  const socialLinks = [
    { icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
    { icon: FaInstagram, color: "#E4405F", label: "Instagram" },
    { icon: FaFacebook, color: "#1877F2", label: "Facebook" },
    { icon: FaTwitter, color: "#1DA1F2", label: "Twitter" },
  ];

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
          height: "50vh",
          minHeight: 350,
          maxHeight: 450,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521790366320-5e6d6e9e1b4f?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
        }}
      >
        {/* Overlay */}
        <Box
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(37, 99, 235, 0.75))",
          }}
        />

        {/* Decorative Blobs */}
        <Box
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.03)",
            pointerEvents: "none",
          }}
        />
        <Box
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.02)",
            pointerEvents: "none",
          }}
        />

        <Container
          size="xl"
          style={{ height: "100%", position: "relative", zIndex: 1 }}
        >
          <Center style={{ height: "100%" }}>
            <Stack align="center" gap="md">
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{
                  padding: "8px 24px",
                  fontSize: "clamp(12px, 0.9vw, 14px)",
                  fontWeight: 600,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                }}
              >
                <FaHeadset size={14} style={{ marginRight: 8 }} />
                Get In Touch
              </Badge>

              <Title
                ta="center"
                c="white"
                style={{
                  fontSize: "clamp(40px, 6vw, 70px)",
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                Contact
                <Text
                  component="span"
                  style={{
                    display: "block",
                    color: "#93c5fd",
                    fontSize: "clamp(32px, 4vw, 60px)",
                  }}
                >
                  Our Team
                </Text>
              </Title>

              <Text
                ta="center"
                c="rgba(255,255,255,0.85)"
                size="lg"
                style={{
                  fontSize: "clamp(16px, 1.1vw, 20px)",
                  maxWidth: 550,
                }}
              >
                Have questions about laundry services? We are always ready to
                help you.
              </Text>

              <Group gap="md" mt="sm">
                {socialLinks.map((social, index) => (
                  <ThemeIcon
                    key={index}
                    size={40}
                    radius="xl"
                    color="white"
                    variant="light"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      backdropFilter: "blur(10px)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = social.color;
                      e.currentTarget.style.transform =
                        "translateY(-4px) scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.1)";
                      e.currentTarget.style.transform =
                        "translateY(0) scale(1)";
                    }}
                  >
                    <social.icon size={18} />
                  </ThemeIcon>
                ))}
              </Group>
            </Stack>
          </Center>
        </Container>
      </Box>

      {/* ============================================================ */}
      {/* MAIN CONTENT */}
      {/* ============================================================ */}
      <Box
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: -60,
          paddingBottom: 60,
        }}
      >
        <Container size="xl">
          <Grid gutter="xl">
            {/* ===== LEFT - CONTACT INFO ===== */}
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Paper
                radius="xl"
                p={{ base: 24, md: 35 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
                  backdropFilter: isDark ? "blur(20px)" : "none",
                }}
              >
                <Title
                  order={2}
                  style={{
                    fontSize: "clamp(26px, 2.5vw, 34px)",
                    fontWeight: 900,
                    color: isDark ? "white" : "#0f172a",
                  }}
                >
                  Get In Touch
                </Title>

                <Text
                  size="sm"
                  c="dimmed"
                  style={{
                    marginTop: 10,
                    marginBottom: 25,
                    lineHeight: 1.8,
                    fontSize: "clamp(14px, 0.95vw, 16px)",
                  }}
                >
                  Feel free to contact us for booking, pricing and support.
                  We're here to help you with all your laundry needs.
                </Text>

                <Stack gap="md">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <Paper
                        key={index}
                        radius="lg"
                        p="md"
                        style={{
                          background: isDark
                            ? "rgba(255,255,255,0.02)"
                            : "#f1f5f9",
                          transition: "all 0.3s ease",
                          cursor: "pointer",
                          border: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "transparent"}`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "translateX(8px)";
                          e.currentTarget.style.background = isDark
                            ? "rgba(255,255,255,0.08)"
                            : "#dbeafe";
                          e.currentTarget.style.borderColor = "#4f46e5";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "translateX(0)";
                          e.currentTarget.style.background = isDark
                            ? "rgba(255,255,255,0.02)"
                            : "#f1f5f9";
                          e.currentTarget.style.borderColor = "transparent";
                        }}
                      >
                        <Group gap="md">
                          <ThemeIcon
                            size={50}
                            radius="xl"
                            color={item.color}
                            variant="light"
                            style={{ flexShrink: 0 }}
                          >
                            <Icon size={24} />
                          </ThemeIcon>
                          <Box>
                            <Text
                              fw={700}
                              size="sm"
                              c={isDark ? "white" : "#0f172a"}
                            >
                              {item.label}
                            </Text>
                            <Text size="sm" c="dimmed" fw={600}>
                              {item.value}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {item.sub}
                            </Text>
                          </Box>
                        </Group>
                      </Paper>
                    );
                  })}
                </Stack>

                {/* Stats */}
                <Divider my="xl" />

                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <Box
                        key={index}
                        ta="center"
                        style={{
                          padding: "12px 8px",
                          borderRadius: 12,
                          background: isDark
                            ? "rgba(255,255,255,0.02)"
                            : "transparent",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = isDark
                            ? "rgba(255,255,255,0.05)"
                            : "#f1f5f9";
                          e.currentTarget.style.transform = "scale(1.05)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.transform = "scale(1)";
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
                        <Text
                          fw={700}
                          size="sm"
                          c={isDark ? "white" : "#0f172a"}
                        >
                          {stat.value}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {stat.label}
                        </Text>
                      </Box>
                    );
                  })}
                </SimpleGrid>
              </Paper>
            </Grid.Col>

            {/* ===== RIGHT - FORM ===== */}
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Paper
                radius="xl"
                p={{ base: 24, md: 35 }}
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
                  backdropFilter: isDark ? "blur(20px)" : "none",
                }}
              >
                <Title
                  order={2}
                  style={{
                    fontSize: "clamp(26px, 2.5vw, 34px)",
                    fontWeight: 900,
                    color: isDark ? "white" : "#0f172a",
                    marginBottom: 25,
                  }}
                >
                  Send Message
                </Title>

                {submitted ? (
                  <Alert
                    icon={<FaCheckCircle size={24} />}
                    title="Message Sent!"
                    color="green"
                    radius="xl"
                    variant="filled"
                    style={{
                      boxShadow: "0 4px 25px rgba(34, 197, 94, 0.3)",
                    }}
                  >
                    <Text size="sm" c="white">
                      Your message has been sent successfully! We'll get back to
                      you within 24 hours. Thank you for contacting us.
                    </Text>
                  </Alert>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <Stack gap="md">
                      <Grid gutter="md">
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            name="name"
                            label="Your Name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            error={formErrors.name}
                            required
                            radius="md"
                            size="md"
                            leftSection={<FaUser size={14} />}
                            styles={{
                              label: {
                                fontWeight: 600,
                                color: isDark
                                  ? "rgba(255,255,255,0.8)"
                                  : "#444",
                                marginBottom: 4,
                              },
                              input: {
                                borderColor: isDark
                                  ? "rgba(255,255,255,0.1)"
                                  : "#e2e8f0",
                                background: isDark
                                  ? "rgba(255,255,255,0.03)"
                                  : "white",
                                color: isDark ? "white" : "#1a1a2e",
                                "&:focus": {
                                  borderColor: "#4f46e5",
                                  boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                                },
                              },
                            }}
                          />
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            type="email"
                            name="email"
                            label="Your Email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            error={formErrors.email}
                            required
                            radius="md"
                            size="md"
                            leftSection={<FaEnvelope size={14} />}
                            styles={{
                              label: {
                                fontWeight: 600,
                                color: isDark
                                  ? "rgba(255,255,255,0.8)"
                                  : "#444",
                                marginBottom: 4,
                              },
                              input: {
                                borderColor: isDark
                                  ? "rgba(255,255,255,0.1)"
                                  : "#e2e8f0",
                                background: isDark
                                  ? "rgba(255,255,255,0.03)"
                                  : "white",
                                color: isDark ? "white" : "#1a1a2e",
                                "&:focus": {
                                  borderColor: "#4f46e5",
                                  boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                                },
                              },
                            }}
                          />
                        </Grid.Col>
                      </Grid>

                      <Grid gutter="md">
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            name="phone"
                            label="Phone Number (Optional)"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            radius="md"
                            size="md"
                            leftSection={<FaPhoneAlt size={14} />}
                            styles={{
                              label: {
                                fontWeight: 600,
                                color: isDark
                                  ? "rgba(255,255,255,0.8)"
                                  : "#444",
                                marginBottom: 4,
                              },
                              input: {
                                borderColor: isDark
                                  ? "rgba(255,255,255,0.1)"
                                  : "#e2e8f0",
                                background: isDark
                                  ? "rgba(255,255,255,0.03)"
                                  : "white",
                                color: isDark ? "white" : "#1a1a2e",
                                "&:focus": {
                                  borderColor: "#4f46e5",
                                  boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                                },
                              },
                            }}
                          />
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                          <TextInput
                            name="subject"
                            label="Subject (Optional)"
                            placeholder="What is this about?"
                            value={formData.subject}
                            onChange={handleChange}
                            radius="md"
                            size="md"
                            styles={{
                              label: {
                                fontWeight: 600,
                                color: isDark
                                  ? "rgba(255,255,255,0.8)"
                                  : "#444",
                                marginBottom: 4,
                              },
                              input: {
                                borderColor: isDark
                                  ? "rgba(255,255,255,0.1)"
                                  : "#e2e8f0",
                                background: isDark
                                  ? "rgba(255,255,255,0.03)"
                                  : "white",
                                color: isDark ? "white" : "#1a1a2e",
                                "&:focus": {
                                  borderColor: "#4f46e5",
                                  boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                                },
                              },
                            }}
                          />
                        </Grid.Col>
                      </Grid>

                      <Textarea
                        name="message"
                        label="Your Message"
                        placeholder="Write your message here..."
                        value={formData.message}
                        onChange={handleChange}
                        error={formErrors.message}
                        required
                        minRows={5}
                        radius="md"
                        size="md"
                        styles={{
                          label: {
                            fontWeight: 600,
                            color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                            marginBottom: 4,
                          },
                          input: {
                            borderColor: isDark
                              ? "rgba(255,255,255,0.1)"
                              : "#e2e8f0",
                            background: isDark
                              ? "rgba(255,255,255,0.03)"
                              : "white",
                            color: isDark ? "white" : "#1a1a2e",
                            "&:focus": {
                              borderColor: "#4f46e5",
                              boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                            },
                          },
                        }}
                      />

                      <Button
                        type="submit"
                        loading={loading}
                        variant="gradient"
                        gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                        radius="xl"
                        size="lg"
                        fullWidth
                        rightSection={!loading && <FaPaperPlane size={18} />}
                        style={{
                          fontWeight: 700,
                          height: 52,
                          boxShadow: "0 4px 25px rgba(79, 70, 229, 0.35)",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          if (!loading) {
                            e.currentTarget.style.transform =
                              "translateY(-3px) scale(1.02)";
                            e.currentTarget.style.boxShadow =
                              "0 8px 35px rgba(79, 70, 229, 0.45)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform =
                            "translateY(0) scale(1)";
                          e.currentTarget.style.boxShadow =
                            "0 4px 25px rgba(79, 70, 229, 0.35)";
                        }}
                      >
                        {loading ? (
                          <Loader size="sm" color="white" />
                        ) : (
                          "Send Message"
                        )}
                      </Button>

                      <Text size="xs" c="dimmed" ta="center">
                        <FaShieldAlt size={12} style={{ marginRight: 6 }} />
                        Your information is safe with us. We'll never share your
                        data.
                      </Text>
                    </Stack>
                  </form>
                )}
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Contact;
