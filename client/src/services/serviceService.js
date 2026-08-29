import API from "./api";

// ==============================
// GET ALL SERVICES
// ==============================

export const getServices = async () => {
  const { data } = await API.get("/services");
  return data;
};

// ==============================
// GET SINGLE SERVICE
// ==============================

export const getSingleService = async (id) => {
  const { data } = await API.get(`/services/${id}`);
  return data;
};

// ==============================
// CREATE SERVICE
// ==============================

export const createService = async (formData) => {
  const { data } = await API.post("/services", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

// ==============================
// UPDATE SERVICE
// ==============================

export const updateService = async (id, formData) => {
  const { data } = await API.put(`/services/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

// ==============================
// DELETE SERVICE
// ==============================

export const deleteService = async (id) => {
  const { data } = await API.delete(`/services/${id}`);
  return data;
};