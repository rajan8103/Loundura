import API from "./api";

// =====================================
// SEND OTP
// =====================================

export const sendOTP = async (userData) => {
  try {
    const response = await API.post("/auth/send-otp", userData);

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Unable to send OTP.";
  }
};

// =====================================
// VERIFY OTP
// =====================================

export const verifyOTP = async (data) => {
  try {
    const response = await API.post("/auth/verify-otp", data);

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "OTP Verification Failed.";
  }
};

// =====================================
// REGISTER
// (Old route kept for compatibility)
// =====================================

export const register = async (userData) => {
  try {
    const response = await API.post("/auth/register", userData);

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Registration failed.";
  }
};

// =====================================
// LOGIN
// =====================================

export const login = async (userData) => {
  try {
    const response = await API.post("/auth/login", userData);

    // Store token and user data in localStorage
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Login failed.";
  }
};

// =====================================
// PROFILE
// =====================================

export const getProfile = async () => {
  try {
    const response = await API.get("/auth/profile");

    return response.data.user;
  } catch (error) {
    throw error.response?.data?.message || "Unable to fetch profile.";
  }
};

// =====================================
// LOGOUT
// =====================================

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "/login";
};
