import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as authService from "../../services/authService";

// ======================================
// Initial State
// ======================================

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,

  loading: false,
  success: false,
  error: null,

  otpSent: false,
  verified: false,
};

// ======================================
// SEND OTP
// ======================================

export const sendOTP = createAsyncThunk(
  "auth/sendOTP",
  async (userData, thunkAPI) => {
    try {
      return await authService.sendOTP(userData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Failed to send OTP");
    }
  }
);

// ======================================
// VERIFY OTP
// ======================================

export const verifyOTP = createAsyncThunk(
  "auth/verifyOTP",
  async (otpData, thunkAPI) => {
    try {
      return await authService.verifyOTP(otpData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Invalid OTP");
    }
  }
);

// ======================================
// REGISTER (kept for compatibility)
// ======================================

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, thunkAPI) => {
    try {
      return await authService.register(userData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Registration failed");
    }
  }
);

// ======================================
// LOGIN
// ======================================

export const loginUser = createAsyncThunk(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      return await authService.login(userData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Login failed");
    }
  }
);

// ======================================
// PROFILE
// ======================================

export const getProfile = createAsyncThunk(
  "auth/profile",
  async (_, thunkAPI) => {
    try {
      return await authService.getProfile();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Failed to fetch profile");
    }
  }
);

// ======================================
// LOGOUT
// ======================================

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  authService.logout();
  return true;
});

// ======================================
// Slice
// ======================================

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    resetState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },

    resetOTPState: (state) => {
      state.otpSent = false;
      state.verified = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // ======================================
      // SEND OTP
      // ======================================

      .addCase(sendOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(sendOTP.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.otpSent = true;
      })

      .addCase(sendOTP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ======================================
      // VERIFY OTP
      // ======================================

      .addCase(verifyOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(verifyOTP.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.verified = true;
      })

      .addCase(verifyOTP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ======================================
      // REGISTER
      // ======================================

      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ======================================
      // LOGIN
      // ======================================

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.user = action.payload.user;
        state.token = action.payload.token;

        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ======================================
      // PROFILE
      // ======================================

      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })

      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ======================================
      // LOGOUT
      // ======================================

      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.loading = false;
        state.success = false;
        state.error = null;
        state.otpSent = false;
        state.verified = false;
      });
  },
});

export const { resetState, resetOTPState } = authSlice.actions;

export default authSlice.reducer;