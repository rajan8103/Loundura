import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  Container,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  Paper,
  ThemeIcon,
  Divider,
  PinInput,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import {
  FaEnvelope,
  FaArrowLeft,
  FaCheckCircle,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

// ✅ Import sendOTP, verifyOTP, registerUser from authSlice
import { sendOTP, verifyOTP, registerUser, resetState } from "../redux/slices/authSlice";

const VerifyEmail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const userData = location.state;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(120);
  const [canResend, setCanResend] = useState(false);

  // ✅ Timer effect
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // ✅ Send OTP on page load if userData exists
  useEffect(() => {
  return () => {
    dispatch(resetState());
  };
}, [dispatch]);

  // ✅ Send OTP Handler - Sends ALL fields
  const sendOTPHandler = async () => {
    try {
      const result = await dispatch(
        sendOTP({
          name: userData.name,
          email: userData.email,
          mobile: userData.mobile,
          password: userData.password,
        })
      ).unwrap();

      if (result.success) {
        toast.success("OTP sent to your email!");
      }
    } catch (err) {
      toast.error(err || "Failed to send OTP");
    }
  };

  // ✅ Invalid Access Check
  if (!userData) {
    return (
      <Box
        style={{
          minHeight: "100vh",
          background: isDark ? "#0a0a12" : "#f5f7fb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
        }}
      >
        <Container size="sm">
          <Paper
            radius="xl"
            p={{ base: 40, md: 50 }}
            ta="center"
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            }}
          >
            <ThemeIcon
              size={80}
              radius="xl"
              color="red"
              variant="light"
              style={{ marginBottom: 20 }}
            >
              <FaShieldAlt size={40} />
            </ThemeIcon>
            <Title
              order={2}
              style={{
                fontSize: "clamp(24px, 2.5vw, 32px)",
                fontWeight: 700,
                color: isDark ? "white" : "#1a1a2e",
              }}
            >
              Invalid Access
            </Title>
            <Text c="dimmed" mt="sm" mb="xl">
              Please register first.
            </Text>
            <Button
              onClick={() => navigate("/register")}
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              radius="xl"
              size="lg"
            >
              Go To Register
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  // ✅ Verify OTP Handler
  const verifyHandler = async () => {
    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Verify OTP
      const verifyResult = await dispatch(
        verifyOTP({
          email: userData.email,
          otp,
        })
      ).unwrap();

      if (verifyResult.success) {
        toast.success("OTP Verified! 🎉");

        // ⚠️ Note: Backend already creates user in verifyOTP
        // So registerUser is NOT needed. But keeping it for safety.
        // If backend doesn't create user, uncomment below:
        
        /*
        // Step 2: Register User (if backend doesn't auto-register)
        const registerResult = await dispatch(
          registerUser({
            name: userData.name,
            email: userData.email,
            mobile: userData.mobile,
            password: userData.password,
          })
        ).unwrap();

        if (registerResult.success) {
          toast.success("Registration Successful! 🎉");
          navigate("/login");
        } else {
          toast.error(registerResult.message || "Registration Failed");
        }
        */
        
        // ✅ Since backend creates user in verifyOTP, directly navigate to login
        navigate("/login");
      } else {
        toast.error(verifyResult.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      toast.error(err || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Resend OTP Handler
  const resendOTP = async () => {
    if (!canResend) return;
    setResendLoading(true);
    try {
      await sendOTPHandler();
      setTimer(120);
      setCanResend(false);
      toast.success("OTP resent successfully!");
    } catch (err) {
      toast.error("Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark
          ? "linear-gradient(180deg, #0a0a12 0%, #14141f 100%)"
          : "linear-gradient(180deg, #f0f2f8 0%, #ffffff 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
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
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(79, 70, 229, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -150,
          left: -150,
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container size="sm" style={{ position: "relative", zIndex: 1 }}>
        <Paper
          radius="xl"
          p={{ base: 30, md: 45 }}
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            boxShadow: isDark ? "none" : "0 20px 60px rgba(0,0,0,0.06)",
          }}
        >
          <Stack align="center" gap="lg">
            {/* ===== ICON ===== */}
            <ThemeIcon
              size={80}
              radius="xl"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{
                boxShadow: "0 8px 30px rgba(79, 70, 229, 0.3)",
                animation: "pulseGlow 3s ease-in-out infinite",
              }}
            >
              <FaEnvelope size={36} />
            </ThemeIcon>

            <style>
              {`
                @keyframes pulseGlow {
                  0%, 100% { box-shadow: 0 0 20px rgba(79, 70, 229, 0.2); }
                  50% { box-shadow: 0 0 40px rgba(79, 70, 229, 0.4); }
                }
              `}
            </style>

            {/* ===== HEADING ===== */}
            <Title
              order={1}
              ta="center"
              style={{
                fontSize: "clamp(28px, 3.5vw, 40px)",
                fontWeight: 900,
                color: isDark ? "white" : "#1a1a2e",
              }}
            >
              Verify Email
            </Title>

            <Text
              ta="center"
              c="dimmed"
              style={{
                fontSize: "clamp(14px, 0.95vw, 16px)",
                lineHeight: 1.7,
              }}
            >
              We have sent a verification code to
            </Text>

            <Badge
              size="xl"
              radius="xl"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{
                padding: "8px 28px",
                fontSize: "clamp(14px, 1vw, 16px)",
                fontWeight: 700,
                boxShadow: "0 4px 20px rgba(79, 70, 229, 0.2)",
              }}
            >
              {userData.email}
            </Badge>

            <Divider style={{ width: "100%" }} />

            {/* ===== PIN INPUT ===== */}
            <Stack align="center" gap="md" style={{ width: "100%" }}>
              <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                Enter 6-Digit OTP
              </Text>

              <PinInput
                length={6}
                size="xl"
                value={otp}
                onChange={setOtp}
                type="number"
                inputMode="numeric"
                styles={{
                  input: {
                    width: 48,
                    height: 56,
                    fontSize: 24,
                    fontWeight: 700,
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    color: isDark ? "white" : "#1a1a2e",
                    borderRadius: 12,
                    transition: "all 0.3s ease",
                    "&:focus": {
                      borderColor: "#4f46e5",
                      boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.15)",
                      transform: "scale(1.05)",
                    },
                    "&:hover": {
                      borderColor: "rgba(79, 70, 229, 0.4)",
                    },
                  },
                }}
              />

              {/* ===== TIMER ===== */}
              <Group gap="xs">
                <FaClock size={14} color="#6b7280" />
                <Text size="sm" c="dimmed">
                  {timer > 0 ? `Resend in ${formatTime(timer)}` : "Code expired"}
                </Text>
              </Group>

              {/* ===== RESEND BUTTON ===== */}
              <Button
                variant="subtle"
                color="blue"
                radius="xl"
                size="sm"
                onClick={resendOTP}
                disabled={!canResend || resendLoading}
                loading={resendLoading}
                style={{
                  fontWeight: 600,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (canResend) {
                    e.currentTarget.style.transform = "translateX(4px)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                {canResend ? "Resend OTP" : "Resend OTP"}
              </Button>
            </Stack>

            <Divider style={{ width: "100%" }} />

            {/* ===== BUTTONS ===== */}
            <Stack gap="sm" style={{ width: "100%" }}>
              <Button
                onClick={verifyHandler}
                loading={loading}
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                size="lg"
                fullWidth
                leftSection={!loading && <FaCheckCircle size={18} />}
                style={{
                  fontWeight: 700,
                  height: 50,
                  boxShadow: "0 4px 25px rgba(79, 70, 229, 0.35)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 8px 35px rgba(79, 70, 229, 0.45)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 25px rgba(79, 70, 229, 0.35)";
                }}
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </Button>

              <Button
                onClick={() => navigate("/register")}
                variant="subtle"
                color="gray"
                radius="xl"
                fullWidth
                leftSection={<FaArrowLeft size={14} />}
                style={{
                  fontWeight: 500,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                Back
              </Button>
            </Stack>

            {/* ===== SECURITY NOTE ===== */}
            <Group gap="xs" mt="sm">
              <FaShieldAlt size={12} color="#22c55e" />
              <Text size="xs" c="dimmed">
                Your OTP is secure and will expire in 2 minutes
              </Text>
            </Group>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default VerifyEmail;