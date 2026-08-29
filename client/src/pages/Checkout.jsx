import { useMemo, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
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
  Image,
  Divider,
  Textarea,
  TextInput,
  FileInput,
  useMantineTheme,
  useMantineColorScheme,
  Center,
  ThemeIcon,
  ActionIcon,
  Loader,
  SimpleGrid,
  Select,
  Alert,
  Chip,
} from "@mantine/core";
import { DatePickerInput, TimeInput } from "@mantine/dates";

import {
  FaArrowLeft,
  FaArrowRight,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaInfoCircle,
  FaImage,
  FaTrash,
  FaCheckCircle,
  FaTruck,
  FaShieldAlt,
  FaRupeeSign,
  FaLocationArrow,
  FaSpinner,
  FaCheck,
  FaUser,
  FaPhone,
  FaHome,
  FaCity,
  FaMapPin,
  FaGlobe,
} from "react-icons/fa";

import { createOrder } from "../redux/slices/orderSlice";
import { clearCart } from "../redux/slices/cartSlice";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const cartItems = items || [];

  // ==========================================
  // ADDRESS FORM STATE
  // ==========================================
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    phoneNumber: user?.phone || user?.mobile || "",
    houseNo: "",
    street: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
  });

  // ==========================================
  // LOCATION STATE
  // ==========================================
  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    addressString: "",
  });
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [locationSource, setLocationSource] = useState(""); // GPS or IP

  // ==========================================
  // OTHER ORDER DETAILS
  // ==========================================
  const [pickupDate, setPickupDate] = useState(null);
  const [pickupTime, setPickupTime] = useState("");
  const [instructions, setInstructions] = useState("");
  const [clothesImage, setClothesImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // ==========================================
  // GET LOCATION - GPS + IP FALLBACK (FIXED)
  // ==========================================
  const getCurrentLocation = () => {
    // Check if browser supports geolocation
    if (!navigator.geolocation) {
      toast.warning("GPS not available. Please enter address manually.");
      setLocationError("GPS not available. Please enter address manually.");
      return;
    }

    setLocationLoading(true);
    setLocationError("");
    setLocationSource("");

    // Force high accuracy GPS
    const options = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        console.log("✅ GPS Location:", { latitude, longitude });

        setLocation({
          latitude,
          longitude,
          addressString: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
        });
        setLocationSource("GPS");

        toast.success(
          `📍 Location from GPS (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`,
        );
        setLocationLoading(false);
      },
      (error) => {
        console.error("❌ GPS Error:", error);

        if (error.code === 1) {
          setLocationError(
            "⚠️ Location access denied. Please allow location permission in browser settings.",
          );
          toast.error("Please allow location access in browser settings.");
        } else if (error.code === 2) {
          setLocationError(
            "⚠️ GPS unavailable. Please enter your address manually.",
          );
          toast.error("GPS unavailable. Please enter address manually.");
        } else if (error.code === 3) {
          setLocationError(
            "⚠️ GPS timed out. Please try again or enter address manually.",
          );
          toast.error("GPS timed out. Please try again.");
        } else {
          setLocationError(
            "⚠️ Unable to detect location. Please try again or enter address manually.",
          );
          toast.error("Could not get GPS location. Please try again.");
        }

        setLocationLoading(false);
      },
      options,
    );
  };

  // ==========================================
  // IP-BASED LOCATION (FALLBACK)
  // ==========================================
  const getLocationFromIP = async () => {
    try {
      setLocationLoading(true);

      // ✅ Using ipapi.co for IP-based location
      const response = await fetch("https://ipapi.co/json/");
      const data = await response.json();

      console.log("📍 IP Location:", data);
      console.log("✅ GPS Location:", {
    latitude,
    longitude,
});

      if (data.latitude && data.longitude) {
        setLocation({
          latitude: data.latitude,
          longitude: data.longitude,
          addressString: `${data.latitude.toFixed(6)}, ${data.longitude.toFixed(6)}`,
        });
        setLocationSource("IP");
        setLocationError("");
        toast.success(
          `📍 Location from network (${data.city}, ${data.region})`,
        );
      } else {
        toast.error("Could not get location. Please enter address manually.");
        setLocationError(
          "Could not detect location. Please enter address manually.",
        );
      }
    } catch (error) {
      console.error("❌ IP Location Error:", error);
      toast.error("Could not get location. Please enter address manually.");
      setLocationError(
        "Location services unavailable. Please enter address manually.",
      );
    } finally {
      setLocationLoading(false);
    }
  };

  // ==========================================
  // HANDLE FORM INPUT CHANGES
  // ==========================================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ==========================================
  // VALIDATE FORM
  // ==========================================
  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "fullName",
      "phoneNumber",
      "houseNo",
      "street",
      "city",
      "state",
      "pincode",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field]?.trim()) {
        newErrors[field] = "This field is required";
      }
    });

    if (formData.phoneNumber && !/^[0-9]{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Enter a valid 10-digit phone number";
    }

    if (formData.pincode && !/^[0-9]{5,6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid pincode (5-6 digits)";
    }

    if (!location.latitude || !location.longitude) {
      newErrors.location =
        "Please capture your location using '📍 Use Current Location'";
    }

    if (!pickupDate) {
      newErrors.pickupDate = "Please select a pickup date";
    }
    if (!pickupTime) {
      newErrors.pickupTime = "Please select a pickup time";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ==========================================
  // CALCULATE TOTAL AMOUNT
  // ==========================================
  const totalAmount = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + Number(item.price) * Number(item.quantity);
    }, 0);
  }, [cartItems]);

  // ==========================================
  // PLACE ORDER
  // ==========================================
  const placeOrder = async () => {
    if (!validateForm()) {
      toast.error("Please fill all required fields and capture location");
      return;
    }

    setLoading(true);

    let formattedDate = "";
    let formattedTime = "";

    if (pickupDate) {
      if (typeof pickupDate === "object" && pickupDate.toISOString) {
        formattedDate = pickupDate.toISOString().split("T")[0];
      } else if (typeof pickupDate === "string") {
        formattedDate = pickupDate;
      }
    }

    if (pickupTime) {
      if (typeof pickupTime === "object" && pickupTime.toTimeString) {
        formattedTime = pickupTime.toTimeString().slice(0, 5);
      } else if (typeof pickupTime === "string") {
        formattedTime = pickupTime;
      }
    }

    const orderData = {
      items: cartItems.map((item) => ({
        service: item.service || item.id,
        name: item.title || item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        totalPrice: Number(item.price) * Number(item.quantity),
      })),
      totalAmount: totalAmount,
      pickupAddress: {
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        houseNo: formData.houseNo,
        street: formData.street,
        landmark: formData.landmark || "",
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
      pickupLocation: {
        latitude: location.latitude,
        longitude: location.longitude,
      },
      pickupDate: formattedDate,
      pickupTime: formattedTime,
      instructions: instructions || "",
      clothesImage: clothesImage || null,
      paymentMethod: "cash",
    };

    try {
      const result = await dispatch(createOrder(orderData));
      if (result.meta.requestStatus === "fulfilled") {
        toast.success("🎉 Order Placed Successfully!");
        dispatch(clearCart());
        navigate("/orders");
      } else {
        toast.error(result.payload || "Failed to place order");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // EMPTY CART VIEW
  // ==========================================
  if (cartItems.length === 0) {
    return (
      <Box
        style={{
          minHeight: "calc(100vh - 80px)",
          background: isDark ? "#0a0a12" : "#f5f7fb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
        }}
      >
        <Container size="md">
          <Paper
            radius="xl"
            p={{ base: 40, md: 60 }}
            ta="center"
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            }}
          >
            <ThemeIcon
              size={80}
              radius="xl"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{ marginBottom: 20 }}
            >
              <FaInfoCircle size={40} />
            </ThemeIcon>
            <Title
              order={2}
              style={{
                fontSize: "clamp(24px, 2.5vw, 32px)",
                fontWeight: 700,
                color: isDark ? "white" : "#1a1a2e",
              }}
            >
              Cart is Empty
            </Title>
            <Text c="dimmed" mt="sm" mb="xl">
              Add services to your cart before checkout
            </Text>
            <Button
              component={Link}
              to="/services"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              radius="xl"
              size="lg"
            >
              Browse Services
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  // ==========================================
  // MAIN CHECKOUT VIEW
  // ==========================================
  return (
    <Box
      style={{
        minHeight: "calc(100vh - 80px)",
        background: isDark ? "#0a0a12" : "#f5f7fb",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>
        {/* ===== HEADER ===== */}
        <Group justify="space-between" align="center" mb="xl" wrap="wrap">
          <Stack gap={4}>
            <Group gap="sm" align="center">
              <Title
                order={1}
                style={{
                  fontSize: "clamp(28px, 3vw, 38px)",
                  fontWeight: 900,
                  color: isDark ? "white" : "#1a1a2e",
                }}
              >
                Checkout
              </Title>
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{ fontWeight: 600 }}
              >
                {cartItems.length} Services
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              Complete your order details with pickup location
            </Text>
          </Stack>

          <Button
            component={Link}
            to="/cart"
            variant="subtle"
            color="blue"
            radius="xl"
            leftSection={<FaArrowLeft size={14} />}
          >
            Back to Cart
          </Button>
        </Group>

        {/* ===== MAIN CONTENT ===== */}
        <Grid gutter="xl">
          {/* ===== LEFT COLUMN - FORM ===== */}
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Paper
              radius="xl"
              p={{ base: 20, md: 30 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
              }}
            >
              {/* ===== PICKUP LOCATION SECTION ===== */}
              <Title
                order={2}
                style={{
                  fontSize: "clamp(20px, 1.5vw, 26px)",
                  fontWeight: 700,
                  color: isDark ? "white" : "#1a1a2e",
                  marginBottom: 24,
                }}
              >
                <Group gap="sm">
                  <FaMapMarkerAlt size={20} color="#4f46e5" />
                  Pickup Location
                </Group>
              </Title>

              {/* ===== LOCATION BUTTON ===== */}
              <Button
                onClick={getCurrentLocation}
                loading={locationLoading}
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                size="md"
                leftSection={
                  locationLoading ? (
                    <FaSpinner className="fa-spin" />
                  ) : (
                    <FaLocationArrow />
                  )
                }
                fullWidth
                style={{
                  fontWeight: 600,
                  height: 48,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.25)",
                }}
              >
                {locationLoading
                  ? "Getting Location..."
                  : "📍 Use Current Location"}
              </Button>

              {/* ===== LOCATION ERROR ===== */}
              {locationError && (
                <Alert
                  color="red"
                  mt="xs"
                  size="xs"
                  withCloseButton
                  onClose={() => setLocationError("")}
                >
                  {locationError}
                </Alert>
              )}

              {/* ===== LOCATION CAPTURED STATUS ===== */}
              {location.latitude && location.longitude && (
                <Group mt="xs" gap="xs" wrap="wrap">
                  <Chip
                    checked
                    size="sm"
                    color="green"
                    variant="filled"
                    icon={<FaCheck size={12} />}
                  >
                    {locationSource === "GPS" ? "📍 GPS" : "📍 IP"} Location
                    Captured
                  </Chip>
                  <Badge size="sm" radius="xl" color="blue" variant="light">
                    {location.latitude.toFixed(6)},{" "}
                    {location.longitude.toFixed(6)}
                  </Badge>
                  <Button
                    size="xs"
                    variant="subtle"
                    color="blue"
                    compact
                    onClick={() =>
                      window.open(
                        `https://www.google.com/maps?q=${location.latitude},${location.longitude}`,
                        "_blank",
                      )
                    }
                    rightSection={<FaMapMarkerAlt size={12} />}
                  >
                    View Map
                  </Button>
                </Group>
              )}

              {errors.location && (
                <Text size="xs" color="red" mt={4}>
                  {errors.location}
                </Text>
              )}

              <Divider my="md" label="Address Details" labelPosition="center" />

              {/* ===== ADDRESS FORM ===== */}
              <Stack gap="md">
                <Group grow>
                  <TextInput
                    label="Full Name"
                    placeholder="Your full name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    error={errors.fullName}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaUser size={14} />}
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />

                  <TextInput
                    label="Phone Number"
                    placeholder="10-digit phone number"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    error={errors.phoneNumber}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaPhone size={14} />}
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />
                </Group>

                <Group grow>
                  <TextInput
                    label="House / Flat No."
                    placeholder="e.g., 123, A-45"
                    name="houseNo"
                    value={formData.houseNo}
                    onChange={handleInputChange}
                    error={errors.houseNo}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaHome size={14} />}
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />

                  <TextInput
                    label="Street / Area"
                    placeholder="e.g., Main Road, Sector 5"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    error={errors.street}
                    required
                    radius="md"
                    size="md"
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />
                </Group>

                <TextInput
                  label="Landmark (Optional)"
                  placeholder="e.g., Near City Center Mall"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleInputChange}
                  radius="md"
                  size="md"
                  styles={{
                    label: {
                      fontWeight: 600,
                      color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                    },
                    input: {
                      borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                      background: isDark ? "rgba(255,255,255,0.03)" : "white",
                      color: isDark ? "white" : "#1a1a2e",
                      "&:focus": {
                        borderColor: "#4f46e5",
                        boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                      },
                    },
                  }}
                />

                <Group grow>
                  <TextInput
                    label="City"
                    placeholder="Your city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    error={errors.city}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaCity size={14} />}
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />

                  <TextInput
                    label="State"
                    placeholder="Your state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    error={errors.state}
                    required
                    radius="md"
                    size="md"
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />

                  <TextInput
                    label="Pincode"
                    placeholder="e.g., 110001"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    error={errors.pincode}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaMapPin size={14} />}
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        "&:focus": {
                          borderColor: "#4f46e5",
                          boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                        },
                      },
                    }}
                  />
                </Group>

                <Divider
                  my="md"
                  label="Pickup Schedule"
                  labelPosition="center"
                />

                <Group grow>
                  <DatePickerInput
                    label="Pickup Date"
                    placeholder="Select date"
                    value={pickupDate}
                    onChange={setPickupDate}
                    error={errors.pickupDate}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaCalendarAlt size={16} />}
                    minDate={new Date()}
                    clearable
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        cursor: "pointer",
                        "&:focus": {
                          borderColor: "#4f46e5",
                        },
                      },
                    }}
                  />

                  <TimeInput
                    label="Pickup Time"
                    placeholder="Select time"
                    value={pickupTime}
                    onChange={(event) => setPickupTime(event.target.value)}
                    error={errors.pickupTime}
                    required
                    radius="md"
                    size="md"
                    leftSection={<FaClock size={16} />}
                    styles={{
                      label: {
                        fontWeight: 600,
                        color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                      },
                      input: {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#d1d5db",
                        background: isDark ? "rgba(255,255,255,0.03)" : "white",
                        color: isDark ? "white" : "#1a1a2e",
                        cursor: "pointer",
                        "&:focus": {
                          borderColor: "#4f46e5",
                        },
                      },
                    }}
                  />
                </Group>

                <Textarea
                  label="Special Instructions"
                  placeholder="Any washing instructions or special requests..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  minRows={2}
                  radius="md"
                  size="md"
                  styles={{
                    label: {
                      fontWeight: 600,
                      color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                    },
                    input: {
                      borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                      background: isDark ? "rgba(255,255,255,0.03)" : "white",
                      color: isDark ? "white" : "#1a1a2e",
                      "&:focus": {
                        borderColor: "#4f46e5",
                      },
                    },
                  }}
                />

                <FileInput
                  label="Upload Clothes Image (Optional)"
                  placeholder="Choose an image..."
                  accept="image/*"
                  onChange={setClothesImage}
                  radius="md"
                  size="md"
                  leftSection={<FaImage size={16} />}
                  styles={{
                    label: {
                      fontWeight: 600,
                      color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                    },
                    input: {
                      borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                      background: isDark ? "rgba(255,255,255,0.03)" : "white",
                      color: isDark ? "white" : "#1a1a2e",
                      cursor: "pointer",
                      "&:hover": {
                        borderColor: "#4f46e5",
                      },
                    },
                  }}
                />

                {clothesImage && (
                  <Box
                    style={{
                      position: "relative",
                      width: 150,
                      height: 150,
                      borderRadius: 12,
                      overflow: "hidden",
                      border: `2px solid ${isDark ? "rgba(255,255,255,0.1)" : "#e9ecef"}`,
                    }}
                  >
                    <Image
                      src={URL.createObjectURL(clothesImage)}
                      alt="Preview"
                      fit="cover"
                      width={150}
                      height={150}
                    />
                    <ActionIcon
                      color="red"
                      radius="xl"
                      variant="light"
                      size="sm"
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        background: "rgba(255,255,255,0.9)",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                      }}
                      onClick={() => setClothesImage(null)}
                    >
                      <FaTrash size={12} />
                    </ActionIcon>
                  </Box>
                )}
              </Stack>
            </Paper>
          </Grid.Col>

          {/* ===== RIGHT COLUMN - ORDER SUMMARY ===== */}
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Paper
              radius="xl"
              p={{ base: 20, md: 30 }}
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                position: "sticky",
                top: 20,
              }}
            >
              <Title
                order={2}
                style={{
                  fontSize: "clamp(20px, 1.5vw, 26px)",
                  fontWeight: 700,
                  color: isDark ? "white" : "#1a1a2e",
                  marginBottom: 16,
                }}
              >
                <Group gap="sm">
                  <FaCheckCircle size={20} color="#4f46e5" />
                  Order Summary
                </Group>
              </Title>

              <Divider mb="md" />

              {/* ===== ITEMS LIST ===== */}
              <Stack gap="sm" mb="md">
                {cartItems.map((item, index) => (
                  <Paper
                    key={item.service || index}
                    radius="md"
                    p="sm"
                    style={{
                      background: isDark ? "rgba(255,255,255,0.02)" : "#f8f9fa",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"}`,
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(79, 70, 229, 0.2)";
                      e.currentTarget.style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = isDark
                        ? "rgba(255,255,255,0.03)"
                        : "rgba(0,0,0,0.04)";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <Group gap="sm" align="center" wrap="nowrap">
                      <Box
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 8,
                          overflow: "hidden",
                          flexShrink: 0,
                          border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                        }}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={60}
                          height={60}
                          fit="cover"
                        />
                      </Box>

                      <Box style={{ flex: 1, minWidth: 0 }}>
                        <Text
                          fw={600}
                          size="sm"
                          c={isDark ? "white" : "#1a1a2e"}
                          style={{
                            fontSize: "clamp(13px, 0.9vw, 15px)",
                            lineHeight: 1.2,
                            marginBottom: 2,
                          }}
                        >
                          {item.title}
                        </Text>
                        <Group gap="xs" wrap="wrap">
                          <Text size="xs" c="dimmed">
                            ₹{item.price}
                          </Text>
                          <Text size="xs" c="dimmed">
                            ×
                          </Text>
                          <Text size="xs" c="dimmed">
                            {item.quantity}
                          </Text>
                          <Text size="xs" c="dimmed" style={{ marginLeft: 4 }}>
                            =
                          </Text>
                          <Text
                            size="xs"
                            fw={700}
                            style={{
                              color: "#4f46e5",
                              fontSize: "clamp(13px, 0.85vw, 15px)",
                            }}
                          >
                            ₹{Number(item.price) * Number(item.quantity)}
                          </Text>
                        </Group>
                      </Box>
                    </Group>
                  </Paper>
                ))}
              </Stack>

              {/* ===== LOCATION SUMMARY ===== */}
              {location.latitude && location.longitude && (
                <>
                  <Box
                    mb="md"
                    p="sm"
                    style={{
                      background: isDark
                        ? "rgba(79, 70, 229, 0.05)"
                        : "rgba(79, 70, 229, 0.03)",
                      borderRadius: 8,
                      border: `1px solid ${isDark ? "rgba(79, 70, 229, 0.1)" : "rgba(79, 70, 229, 0.08)"}`,
                    }}
                  >
                    <Group gap="xs">
                      <FaMapMarkerAlt size={14} color="#4f46e5" />
                      <Text size="xs" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                        Pickup Location{" "}
                        {locationSource === "GPS" ? "(GPS)" : "(IP)"}
                      </Text>
                    </Group>
                    <Text size="xs" c="dimmed" mt={4}>
                      {location.latitude.toFixed(6)},{" "}
                      {location.longitude.toFixed(6)}
                    </Text>
                  </Box>
                  <Divider my="md" />
                </>
              )}

              {/* ===== TOTAL SECTION ===== */}
              <Stack gap="sm">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">
                    Subtotal ({cartItems.length} items)
                  </Text>
                  <Text fw={600} c={isDark ? "white" : "#1a1a2e"}>
                    ₹{totalAmount}
                  </Text>
                </Group>

                <Group justify="space-between">
                  <Group gap="xs">
                    <FaTruck size={14} color="#22c55e" />
                    <Text size="sm" c="dimmed">
                      Delivery
                    </Text>
                  </Group>
                  <Badge size="sm" radius="xl" color="green" variant="light">
                    Free
                  </Badge>
                </Group>

                <Group justify="space-between">
                  <Group gap="xs">
                    <FaShieldAlt size={14} color="#4f46e5" />
                    <Text size="sm" c="dimmed">
                      Service Fee
                    </Text>
                  </Group>
                  <Badge size="sm" radius="xl" color="blue" variant="light">
                    Included
                  </Badge>
                </Group>

                <Divider />

                <Group justify="space-between">
                  <Text fw={700} size="lg" c={isDark ? "white" : "#1a1a2e"}>
                    Total
                  </Text>
                  <Text
                    fw={900}
                    size="xl"
                    style={{
                      fontSize: "clamp(26px, 2.2vw, 34px)",
                      background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    ₹{totalAmount}
                  </Text>
                </Group>

                <Button
                  onClick={placeOrder}
                  loading={loading}
                  variant="gradient"
                  gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                  radius="xl"
                  size="lg"
                  fullWidth
                  rightSection={!loading && <FaArrowRight size={18} />}
                  style={{
                    fontWeight: 600,
                    height: 50,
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
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 25px rgba(79, 70, 229, 0.35)";
                  }}
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </Button>

                <Button
                  component={Link}
                  to="/cart"
                  variant="outline"
                  color="blue"
                  radius="xl"
                  fullWidth
                  size="sm"
                  leftSection={<FaArrowLeft size={14} />}
                >
                  Back to Cart
                </Button>

                <Text size="xs" c="dimmed" ta="center">
                  By placing order, you agree to our terms and conditions
                </Text>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Complete your order details with pickup location
          </Text>
          <Text size="xs" c="dimmed">
            {cartItems.length} items • ₹{totalAmount}
          </Text>
        </Group>
      </Container>
    </Box>
  );
};

export default Checkout;
