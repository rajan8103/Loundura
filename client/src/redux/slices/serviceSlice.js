import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as serviceAPI from "../../services/serviceService";

const initialState = {
  services: [],
  selectedService: null,
  loading: false,
  success: false,
  error: null,
};

// ==============================
// GET ALL SERVICES
// ==============================

export const fetchServices = createAsyncThunk(
  "services/fetchServices",
  async (_, thunkAPI) => {
    try {
      const response = await serviceAPI.getServices();
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// ==============================
// GET SINGLE SERVICE
// ==============================

export const fetchServiceById = createAsyncThunk(
  "services/fetchServiceById",
  async (id, thunkAPI) => {
    try {
      const response = await serviceAPI.getSingleService(id);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// ==============================
// CREATE SERVICE
// ==============================

export const addService = createAsyncThunk(
  "services/addService",
  async (formData, thunkAPI) => {
    try {
      const response = await serviceAPI.createService(formData);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// ==============================
// UPDATE SERVICE
// ==============================

export const editService = createAsyncThunk(
  "services/editService",
  async ({ id, data }, thunkAPI) => {
    try {
      const response = await serviceAPI.updateService(id, data);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// ==============================
// DELETE SERVICE
// ==============================

export const removeService = createAsyncThunk(
  "services/removeService",
  async (id, thunkAPI) => {
    try {
      await serviceAPI.deleteService(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const serviceSlice = createSlice({
  name: "services",

  initialState,

  reducers: {
    resetServiceState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },

    clearSelectedService: (state) => {
      state.selectedService = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ============================
      // FETCH ALL
      // ============================

      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.services = action.payload?.services || [];
      })

      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ============================
      // FETCH ONE
      // ============================

      .addCase(fetchServiceById.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchServiceById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedService = action.payload?.service || null;
      })

      .addCase(fetchServiceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ============================
      // CREATE
      // ============================

      .addCase(addService.pending, (state) => {
        state.loading = true;
      })

      .addCase(addService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        if (action.payload?.service) {
          state.services.unshift(action.payload.service);
        }
      })

      .addCase(addService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ============================
      // UPDATE
      // ============================

      .addCase(editService.pending, (state) => {
        state.loading = true;
      })

      .addCase(editService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const updated = action.payload?.service;

        if (updated) {
          state.services = state.services.map((item) =>
            item._id === updated._id ? updated : item
          );
        }
      })

      .addCase(editService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ============================
      // DELETE
      // ============================

      .addCase(removeService.pending, (state) => {
        state.loading = true;
      })

      .addCase(removeService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.services = state.services.filter(
          (item) => item._id !== action.payload
        );
      })

      .addCase(removeService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  resetServiceState,
  clearSelectedService,
} = serviceSlice.actions;

export default serviceSlice.reducer;