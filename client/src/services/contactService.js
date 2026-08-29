import API from "./api.js";

// ==========================================
// SUBMIT CONTACT FORM (Public)
// ==========================================
export const submitContact = async (data) => {
  try {
    const response = await API.post("/contact", data);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to send message. Please try again.";
  }
};

// ==========================================
// GET ALL CONTACTS (Admin)
// ==========================================
export const getAllContacts = async (status = "all") => {
  try {
    const response = await API.get(`/contact/admin/all?status=${status}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch contacts.";
  }
};

// ==========================================
// GET CONTACT STATS (Admin)
// ==========================================
export const getContactStats = async () => {
  try {
    const response = await API.get("/contact/admin/stats");
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch contact statistics.";
  }
};

// ==========================================
// GET SINGLE CONTACT (Admin)
// ==========================================
export const getContactById = async (id) => {
  try {
    const response = await API.get(`/contact/admin/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch contact details.";
  }
};

// ==========================================
// UPDATE CONTACT STATUS (Admin)
// ==========================================
export const updateContactStatus = async (id, data) => {
  try {
    const response = await API.put(`/contact/admin/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to update contact status.";
  }
};

// ==========================================
// DELETE CONTACT (Admin)
// ==========================================
export const deleteContact = async (id) => {
  try {
    const response = await API.delete(`/contact/admin/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to delete contact.";
  }
};