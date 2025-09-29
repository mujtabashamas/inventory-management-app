import { privateAxios } from "../axios";

// Create a new storeroom
export const createStoreroom = async (storeroomData) => {
  try {
    const response = await privateAxios.post("/storerooms", storeroomData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get user's stormerooms
export const getUserStorerooms = async (params = {}) => {
  try {
    const response = await privateAxios.get("/storerooms", { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get storeroom by ID
export const getStoreroomById = async (storeroomId) => {
  try {
    const response = await privateAxios.get(`/storerooms/${storeroomId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Update storeroom
export const updateStoreroom = async (storeroomId, updateData) => {
  try {
    console.log("STOREID", storeroomId, updateData);
    const response = await privateAxios.put(
      `/storerooms/${storeroomId}`,
      updateData
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Delete storeroom
export const deleteStoreroom = async (storeroomId) => {
  try {
    const response = await privateAxios.delete(`/storerooms/${storeroomId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getStoreroomLocations = async (storeroomId, params = {}) => {
  try {
    const response = await privateAxios.get(
      `/storerooms/${storeroomId}/locations`,
      { params } // 👈 send query params properly
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
