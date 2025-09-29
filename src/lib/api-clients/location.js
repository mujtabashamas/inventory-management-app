import { privateAxios } from "../axios";

// Create location
export const createLocation = async (storeroomId, locationData) => {
  try {
    const response = await privateAxios.post(`/locations/`, {
      ...locationData,
      storeroomId, // ensure backend gets it
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update location
export const updateLocation = async (locationId, locationData) => {
  try {
    const response = await privateAxios.put(
      `/locations/${locationId}`,
      locationData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete location
export const deleteLocation = async (locationId) => {
  try {
    const response = await privateAxios.delete(`/locations/${locationId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get location by ID
export const getLocationById = async (locationId, params) => {
  try {
    const response = await privateAxios.get(`/locations/${locationId}`, {
      params,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getItemsByLocationId = async (locationId, params) => {
  try {
    const response = await privateAxios.get(`/locations/${locationId}/items`, {
      params,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
