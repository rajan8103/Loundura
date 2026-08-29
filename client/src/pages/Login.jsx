import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  TextInput,
  PasswordInput,
  Divider,
  Loader,
  useMantineTheme,
  useMantineColorScheme,
  Center,
} from "@mantine/core";

import { FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { loginUser, resetState } from "../redux/slices/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { loading, error, user, token } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    emailOrMobile: "",
    password: "",
  });

  const { emailOrMobile, password } = formData;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!emailOrMobile || !password) {
      return toast.error("Please fill in all fields.");
    }
    dispatch(loginUser(formData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetState());
    }

    if (user && token) {
      toast.success("Login Successful!");
      dispatch(resetState());

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }
  }, [error, user, token, dispatch, navigate]);

  return (
    <Box
      style={{
        minHeight: "100vh",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: isDark ? "#0a0a12" : "#f8fafc",
      }}
      className="login-container"
    >
      <style>
        {`
          @media (max-width: 768px) {
            .login-container {
              height: auto !important;
              min-height: 100vh !important;
              overflow-y: auto !important;
              overflow-x: hidden !important;
              align-items: flex-start !important;
              padding: 20px 0 !important;
              display: flex !important;
            }
          }
        `}
      </style>

      <Grid
        style={{
          height: "100vh",
          width: "100%",
          margin: 0,
          overflow: "hidden",
        }}
        className="login-grid"
      >
        <style>
          {`
            @media (max-width: 768px) {
              .login-grid {
                height: auto !important;
                min-height: 100vh !important;
                overflow: visible !important;
              }
            }
          `}
        </style>

        {/* ===== LEFT SIDE - HERO ===== */}
        <Grid.Col
          span={{ base: 0, md: 6 }}
          style={{
            height: "100vh",
            padding: 0,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
          className="login-hero"
        >
          <style>
            {`
              @media (max-width: 768px) {
                .login-hero {
                  display: none !important;
                }
              }
            `}
          </style>

          <Box
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url('https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1600&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay */}
            <Box
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(37, 99, 235, 0.92), rgba(15, 23, 42, 0.85))",
              }}
            />

            {/* Decorative Elements */}
            <Box
              style={{
                position: "absolute",
                top: -100,
                right: -100,
                width: 350,
                height: 350,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.03)",
                pointerEvents: "none",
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
                background: "rgba(255,255,255,0.02)",
                pointerEvents: "none",
              }}
            />
          </Box>

          {/* Left Content */}
          <Box
            style={{
              position: "relative",
              zIndex: 2,
              padding: "40px",
              maxWidth: 500,
              width: "100%",
              animation: "leftFade 0.8s ease",
            }}
          >
            <style>
              {`
                @keyframes leftFade {
                  from { opacity: 0; transform: translateX(-40px); }
                  to { opacity: 1; transform: translateX(0); }
                }
                @keyframes rightFade {
                  from { opacity: 0; transform: translateX(40px); }
                  to { opacity: 1; transform: translateX(0); }
                }
              `}
            </style>

            <Badge
              size="xl"
              radius="xl"
              variant="white"
              style={{
                padding: "8px 24px",
                fontWeight: 700,
                color: "white",
                marginBottom: 20,
                background: "rgba(255,255,255,0.18)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Laundora
            </Badge>

            <Title
              order={1}
              c="white"
              style={{
                fontSize: "clamp(40px, 5vw, 70px)",
                fontWeight: 900,
                lineHeight: 1.1,
              }}
            >
              Welcome
              <Text
                component="span"
                style={{
                  display: "block",
                  color: "#fde047",
                  fontSize: "clamp(32px, 4vw, 60px)",
                }}
              >
                Back!
              </Text>
            </Title>

            <Text
              size="lg"
              c="rgba(255,255,255,0.9)"
              style={{
                margin: "20px 0",
                fontSize: "clamp(16px, 1.1vw, 18px)",
                lineHeight: 1.7,
              }}
            >
              Professional Laundry & Dry Cleaning Service with doorstep pickup
              and delivery.
            </Text>

            <Button
              component={Link}
              to="/"
              variant="white"
              radius="xl"
              size="lg"
              leftSection={<FaArrowLeft size={16} />}
              style={{
                fontWeight: 700,
                color: "#2563eb",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Back To Home
            </Button>
          </Box>
        </Grid.Col>

        {/* ===== RIGHT SIDE - LOGIN FORM ===== */}
        <Grid.Col
          span={{ base: 12, md: 6 }}
          style={{
            height: "100vh",
            padding: 0,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: isDark ? "#0a0a12" : "#f8fafc",
          }}
          className="login-form"
        >
          <style>
            {`
              @media (max-width: 768px) {
                .login-form {
                  height: auto !important;
                  min-height: 100vh !important;
                  overflow: visible !important;
                  padding: 10px 0 !important;
                  display: flex !important;
                  align-items: flex-start !important;
                }
              }
            `}
          </style>

          <Box
            style={{
              width: "100%",
              maxWidth: 480,
              padding: "24px",
              animation: "rightFade 0.7s ease",
            }}
            className="login-box"
          >
            <style>
              {`
                @media (max-width: 768px) {
                  .login-box {
                    padding: 10px 16px !important;
                  }
                }
              `}
            </style>

            <Paper
              radius="xl"
              p={{ base: 30, md: 40 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                boxShadow: "0 20px 60px rgba(15,23,42,0.08)",
              }}
              className="login-paper"
            >
              <style>
                {`
                  @media (max-width: 768px) {
                    .login-paper {
                      padding: 20px !important;
                    }
                  }
                `}
              </style>

              <Title
                order={2}
                style={{
                  fontSize: "clamp(28px, 3vw, 36px)",
                  fontWeight: 800,
                  color: isDark ? "white" : "#0f172a",
                }}
              >
                Sign In
              </Title>

              <Text
                size="sm"
                c="dimmed"
                style={{
                  margin: "6px 0 24px",
                  fontSize: "clamp(14px, 0.9vw, 16px)",
                }}
              >
                Login to continue to your account.
              </Text>

              <form onSubmit={handleSubmit}>
                <Stack gap="md">
                  <TextInput
                    label="Email or Mobile"
                    name="emailOrMobile"
                    placeholder="Enter your email or mobile number"
                    value={emailOrMobile}
                    onChange={handleChange}
                    required
                    radius="md"
                    size="md"
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 4,
                      },
                      input: {
                        borderColor: isDark ? "rgba(255,255,255,0.1)" : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 46,
                        fontSize: 14,
                        "&:focus": {
                          borderColor: "#2563eb",
                          boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
                        },
                      },
                    }}
                  />

                  <PasswordInput
                    label="Password"
                    name="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={handleChange}
                    required
                    radius="md"
                    size="md"
                    visibilityToggleIcon={({ reveal }) =>
                      reveal ? <FaEyeSlash size={18} /> : <FaEye size={18} />
                    }
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 4,
                      },
                      input: {
                        borderColor: isDark ? "rgba(255,255,255,0.1)" : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 46,
                        fontSize: 14,
                        "&:focus": {
                          borderColor: "#2563eb",
                          boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
                        },
                      },
                      innerInput: {
                        color: isDark ? "white" : "#1a1a2e",
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    loading={loading}
                    variant="gradient"
                    gradient={{ from: "#2563eb", to: "#1d4ed8" }}
                    radius="xl"
                    size="lg"
                    fullWidth
                    style={{
                      fontWeight: 700,
                      height: 48,
                      fontSize: "clamp(15px, 1vw, 17px)",
                      boxShadow: "0 4px 25px rgba(37, 99, 235, 0.35)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.currentTarget.style.transform = "translateY(-3px)";
                        e.currentTarget.style.boxShadow = "0 8px 35px rgba(37, 99, 235, 0.45)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 4px 25px rgba(37, 99, 235, 0.35)";
                    }}
                  >
                    {loading ? "Logging In..." : "Login"}
                  </Button>
                </Stack>
              </form>

              <Divider my="lg" />

              <Text
                size="sm"
                c="dimmed"
                ta="center"
                style={{
                  fontSize: "clamp(14px, 0.9vw, 15px)",
                }}
              >
                Don't have an account?{" "}
                <Text
                  component={Link}
                  to="/register"
                  c="blue"
                  fw={700}
                  style={{
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  Register
                </Text>
              </Text>
            </Paper>
          </Box>
        </Grid.Col>
      </Grid>
    </Box>
  );
};

export default Login;