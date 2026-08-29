import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  Grid,
  Text,
  Title,
  Badge,
  Group,
  Button,
  Box,
  Paper,
  TextInput,
  PasswordInput,
  Divider,
  Stack,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import { FaEye, FaEyeSlash, FaArrowLeft, FaUserPlus } from "react-icons/fa";

import { sendOTP, resetState } from "../redux/slices/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { loading, error, success } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const { name, email, mobile, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Reset error/success state on unmount
  useEffect(() => {
    return () => {
      dispatch(resetState());
    };
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Prevent multiple submissions
    if (isSubmitting) return;

    if (!name || !email || !mobile || !password || !confirmPassword) {
      return toast.error("Please fill all fields.");
    }

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match.");
    }

    setIsSubmitting(true);

    try {
      const result = await dispatch(
        sendOTP({
          name,
          email,
          mobile,
          password,
        })
      ).unwrap();

      if (result.success) {
        toast.success("OTP sent to your email!");
        navigate("/verify-email", {
          state: {
            name,
            email,
            mobile,
            password,
          },
        });
      } else {
        toast.error(result.message || "Failed to send OTP");
        setIsSubmitting(false);
      }
    } catch (err) {
      toast.error(err || "Failed to send OTP. Please try again.");
      setIsSubmitting(false);
    }
  };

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
      className="register-container"
    >
      <style>
        {`
          @media (max-width: 768px) {
            .register-container {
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
        className="register-grid"
      >
        <style>
          {`
            @media (max-width: 768px) {
              .register-grid {
                height: auto !important;
                min-height: 100vh !important;
                overflow: visible !important;
              }
            }
          `}
        </style>

        {/* ===== LEFT SIDE - HERO ===== */}
        <Grid.Col
          span={{ base: 0, md: 5 }}
          style={{
            height: "100vh",
            padding: 0,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
          className="hero-col"
        >
          <style>
            {`
              @media (max-width: 768px) {
                .hero-col {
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
                "url('https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1600&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <Box
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(79, 70, 229, 0.92), rgba(15, 23, 42, 0.88))",
              }}
            />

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

          <Box
            style={{
              position: "relative",
              zIndex: 2,
              padding: "30px 35px",
              maxWidth: 450,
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
                padding: "6px 18px",
                fontWeight: 700,
                color: "#4f46e5",
                marginBottom: 14,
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
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 900,
                lineHeight: 1.1,
              }}
            >
              Create
              <Text
                component="span"
                style={{
                  display: "block",
                  color: "#a78bfa",
                  fontSize: "clamp(26px, 3.2vw, 44px)",
                }}
              >
                Account
              </Text>
            </Title>

            <Text
              size="sm"
              c="rgba(255,255,255,0.9)"
              style={{
                margin: "12px 0",
                fontSize: "clamp(13px, 0.85vw, 15px)",
                lineHeight: 1.6,
              }}
            >
              Join Laundora today and enjoy professional laundry & dry cleaning
              service with fast pickup and delivery.
            </Text>

            <Button
              component={Link}
              to="/"
              variant="white"
              radius="xl"
              size="sm"
              leftSection={<FaArrowLeft size={13} />}
              style={{
                fontWeight: 700,
                color: "#4f46e5",
                transition: "all 0.3s ease",
                height: 36,
                padding: "0 20px",
                fontSize: 13,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.2)";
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

        {/* ===== RIGHT SIDE - REGISTER FORM ===== */}
        <Grid.Col
          span={{ base: 12, md: 7 }}
          style={{
            height: "100vh",
            padding: 0,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: isDark ? "#0a0a12" : "#f8fafc",
          }}
          className="form-col"
        >
          <style>
            {`
              @media (max-width: 768px) {
                .form-col {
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
              maxWidth: 500,
              padding: "10px 24px",
              animation: "rightFade 0.7s ease",
            }}
            className="form-box"
          >
            <style>
              {`
                @media (max-width: 768px) {
                  .form-box {
                    padding: 10px 16px !important;
                    width: 100% !important;
                  }
                }
              `}
            </style>

            <Paper
              radius="xl"
              p={{ base: 18, md: 24 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                boxShadow: "0 15px 40px rgba(15,23,42,0.06)",
              }}
              className="form-paper"
            >
              <style>
                {`
                  @media (max-width: 768px) {
                    .form-paper {
                      padding: 16px !important;
                      margin-bottom: 10px !important;
                    }
                  }
                `}
              </style>

              <Title
                order={2}
                style={{
                  fontSize: "clamp(22px, 2.2vw, 28px)",
                  fontWeight: 800,
                  color: isDark ? "white" : "#0f172a",
                }}
              >
                Create Account
              </Title>

              <Text
                size="xs"
                c="dimmed"
                style={{
                  margin: "2px 0 12px",
                  fontSize: "clamp(12px, 0.75vw, 13px)",
                }}
              >
                Register to continue.
              </Text>

              <form onSubmit={handleSubmit}>
                <Stack gap="4px">
                  <TextInput
                    label="Full Name"
                    name="name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={handleChange}
                    required
                    radius="md"
                    size="sm"
                    styles={{
                      label: {
                        fontWeight: 600,
                        fontSize: 11,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 2,
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 32,
                        fontSize: 13,
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 2px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />

                  <TextInput
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={handleChange}
                    required
                    radius="md"
                    size="sm"
                    styles={{
                      label: {
                        fontWeight: 600,
                        fontSize: 11,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 2,
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 32,
                        fontSize: 13,
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 2px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />

                  <TextInput
                    label="Mobile Number"
                    name="mobile"
                    placeholder="Enter mobile number"
                    value={mobile}
                    onChange={handleChange}
                    required
                    radius="md"
                    size="sm"
                    styles={{
                      label: {
                        fontWeight: 600,
                        fontSize: 11,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 2,
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 32,
                        fontSize: 13,
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 2px rgba(79, 70, 229, 0.1)",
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
                    size="sm"
                    visibilityToggleIcon={({ reveal }) =>
                      reveal ? <FaEyeSlash size={13} /> : <FaEye size={13} />
                    }
                    styles={{
                      label: {
                        fontWeight: 600,
                        fontSize: 11,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 2,
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 32,
                        fontSize: 13,
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 2px rgba(79, 70, 229, 0.1)",
                        },
                      },
                      innerInput: {
                        color: isDark ? "white" : "#1a1a2e",
                      },
                    }}
                  />

                  <PasswordInput
                    label="Confirm Password"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={handleChange}
                    required
                    radius="md"
                    size="sm"
                    visibilityToggleIcon={({ reveal }) =>
                      reveal ? <FaEyeSlash size={13} /> : <FaEye size={13} />
                    }
                    styles={{
                      label: {
                        fontWeight: 600,
                        fontSize: 11,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#334155",
                        marginBottom: 2,
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#dbe4ee",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        height: 32,
                        fontSize: 13,
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 2px rgba(79, 70, 229, 0.1)",
                        },
                      },
                      innerInput: {
                        color: isDark ? "white" : "#1a1a2e",
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    loading={loading || isSubmitting}
                    disabled={loading || isSubmitting}
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    radius="xl"
                    size="sm"
                    fullWidth
                    leftSection={<FaUserPlus size={13} />}
                    style={{
                      fontWeight: 700,
                      height: 34,
                      fontSize: "clamp(13px, 0.75vw, 14px)",
                      boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                      transition: "all 0.3s ease",
                      marginTop: 4,
                    }}
                    onMouseEnter={(e) => {
                      if (!loading && !isSubmitting) {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 25px rgba(79, 70, 229, 0.4)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 20px rgba(79, 70, 229, 0.3)";
                    }}
                  >
                    {loading || isSubmitting ? "Sending OTP..." : "Register"}
                  </Button>
                </Stack>
              </form>

              <Divider my="sm" />

              <Text
                size="xs"
                c="dimmed"
                ta="center"
                style={{
                  fontSize: "clamp(11px, 0.7vw, 12px)",
                }}
              >
                Already have an account?{" "}
                <Text
                  component={Link}
                  to="/login"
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
                  Login
                </Text>
              </Text>
            </Paper>
          </Box>
        </Grid.Col>
      </Grid>
    </Box>
  );
};

export default Register;