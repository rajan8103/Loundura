import API from "./api";

// ===================================
// Get All Offers
// ===================================

export const getOffers = async () => {
  const response = await API.get("/offers");

  return response.data;
};

// ===================================
// Create Offer
// ===================================

export const createOffer = async (formData) => {
  const response = await API.post("/offers", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// ===================================
// Update Offer
// ===================================

export const updateOffer = async (id, formData) => {
  const response = await API.put(`/offers/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// ===================================
// Delete Offer
// ===================================

export const deleteOffer = async (id) => {
  const response = await API.delete(`/offers/${id}`);

  return response.data;
};