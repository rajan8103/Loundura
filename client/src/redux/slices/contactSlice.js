import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as contactService from "../../services/contactService";

const initialState = {
  contacts: [],
  selectedContact: null,
  stats: {
    total: 0,
    newMessages: 0,
    readMessages: 0,
    repliedMessages: 0,
    resolvedMessages: 0,
    recentTrend: [],
  },
  loading: false,
  success: false,  // ✅ Important
  error: null,
};

// ==========================================
// SUBMIT CONTACT FORM
// ==========================================
export const submitContact = createAsyncThunk(
  "contact/submit",
  async (data, { rejectWithValue }) => {
    try {
      return await contactService.submitContact(data);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ==========================================
// GET ALL CONTACTS
// ==========================================
export const fetchAllContacts = createAsyncThunk(
  "contact/fetchAll",
  async (status = "all", { rejectWithValue }) => {
    try {
      return await contactService.getAllContacts(status);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ==========================================
// GET CONTACT STATS
// ==========================================
export const fetchContactStats = createAsyncThunk(
  "contact/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      return await contactService.getContactStats();
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ==========================================
// GET SINGLE CONTACT
// ==========================================
export const fetchContactById = createAsyncThunk(
  "contact/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      return await contactService.getContactById(id);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ==========================================
// UPDATE CONTACT STATUS
// ==========================================
export const updateContactStatus = createAsyncThunk(
  "contact/updateStatus",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      return await contactService.updateContactStatus(id, data);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ==========================================
// DELETE CONTACT
// ==========================================
export const deleteContact = createAsyncThunk(
  "contact/delete",
  async (id, { rejectWithValue }) => {
    try {
      return await contactService.deleteContact(id);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    clearContactState: (state) => {
      state.loading = false;
      state.success = false;  // ✅ CRITICAL: Reset success
      state.error = null;
    },
    clearSelectedContact: (state) => {
      state.selectedContact = null;
    },
    resetContactStats: (state) => {
      state.stats = {
        total: 0,
        newMessages: 0,
        readMessages: 0,
        repliedMessages: 0,
        resolvedMessages: 0,
        recentTrend: [],
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // ===== SUBMIT CONTACT =====
      .addCase(submitContact.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(submitContact.fulfilled, (state) => {
        state.loading = false;
        state.success = true;  // ✅ Set success to true
      })
      .addCase(submitContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ===== FETCH ALL CONTACTS =====
      .addCase(fetchAllContacts.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(fetchAllContacts.fulfilled, (state, action) => {
        state.loading = false;
        state.success = false;  // ✅ Don't set success to true for fetch
        state.contacts = action.payload?.contacts || [];
      })
      .addCase(fetchAllContacts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ===== FETCH CONTACT STATS =====
      .addCase(fetchContactStats.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(fetchContactStats.fulfilled, (state, action) => {
        state.loading = false;
        state.success = false;  // ✅ Don't set success to true for stats
        state.stats = action.payload?.stats || state.stats;
      })
      .addCase(fetchContactStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ===== FETCH SINGLE CONTACT =====
      .addCase(fetchContactById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(fetchContactById.fulfilled, (state, action) => {
        state.loading = false;
        state.success = false;  // ✅ Don't set success to true
        state.selectedContact = action.payload?.contact || null;
      })
      .addCase(fetchContactById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ===== UPDATE CONTACT STATUS =====
      .addCase(updateContactStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateContactStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;  // ✅ Set success to true
        const updatedContact = action.payload?.contact;
        if (updatedContact) {
          state.contacts = state.contacts.map((c) =>
            c._id === updatedContact._id ? updatedContact : c
          );
          if (state.selectedContact?._id === updatedContact._id) {
            state.selectedContact = updatedContact;
          }
        }
        // ✅ Clear success after 2 seconds (will be called by component)
      })
      .addCase(updateContactStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // ===== DELETE CONTACT =====
      .addCase(deleteContact.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;  // ✅ Set success to true
        const deletedId = action.meta?.arg;
        state.contacts = state.contacts.filter((c) => c._id !== deletedId);
        if (state.selectedContact?._id === deletedId) {
          state.selectedContact = null;
        }
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const {
  clearContactState,
  clearSelectedContact,
  resetContactStats,
} = contactSlice.actions;

export default contactSlice.reducer;