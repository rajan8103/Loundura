import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as offerService from "../../services/offerService";

const initialState = {
  offers: [],
  loading: false,
  success: false,
  error: null,
};

// ==========================
// GET ALL OFFERS
// ==========================

export const fetchOffers = createAsyncThunk(
  "offers/fetchAll",
  async (_, thunkAPI) => {
    try {
      return await offerService.getOffers();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// ==========================
// CREATE OFFER
// ==========================

export const createOffer = createAsyncThunk(
  "offers/create",
  async (formData, thunkAPI) => {
    try {
      return await offerService.createOffer(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// ==========================
// UPDATE OFFER
// ==========================

export const updateOffer = createAsyncThunk(
  "offers/update",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await offerService.updateOffer(id, formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// ==========================
// DELETE OFFER
// ==========================

export const deleteOffer = createAsyncThunk(
  "offers/delete",
  async (id, thunkAPI) => {
    try {
      await offerService.deleteOffer(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

const offerSlice = createSlice({
  name: "offers",

  initialState,

  reducers: {
    resetOfferState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ==========================
      // FETCH
      // ==========================

      .addCase(fetchOffers.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.offers = action.payload.offers || [];
      })

      .addCase(fetchOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // CREATE
      // ==========================

      .addCase(createOffer.pending, (state) => {
        state.loading = true;
      })

      .addCase(createOffer.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.offers.unshift(action.payload.offer);
      })

      .addCase(createOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // UPDATE
      // ==========================

      .addCase(updateOffer.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateOffer.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.offers = state.offers.map((offer) =>
          offer._id === action.payload.offer._id ? action.payload.offer : offer,
        );
      })

      .addCase(updateOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ==========================
      // DELETE
      // ==========================

      .addCase(deleteOffer.pending, (state) => {
        state.loading = true;
      })

      .addCase(deleteOffer.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.offers = state.offers.filter(
          (offer) => offer._id !== action.payload,
        );
      })

      .addCase(deleteOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetOfferState } = offerSlice.actions;

export default offerSlice.reducer;
