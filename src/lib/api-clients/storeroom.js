import { privateAxios, publicAxios } from "../axios";

export const createStoreroom = async (name, workspaceId) => {
  try {
    const response = await privateAxios.post("/storerooms", {
      name,
      workspaceId,
    });
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to create storeroom";
    throw new Error(errorMessage);
  }
};

export const getStoreroomById = async (id) => {
  try {
    const response = await privateAxios.get(`/storerooms/${id}`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to get storerooms";
    throw new Error(errorMessage);
  }
};

export const updateStoreroom = async (id, body) => {
  try {
    const response = await privateAxios.put(`/storerooms/${id}`, body);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to update storeroom";
    throw new Error(errorMessage);
  }
};

export const deleteStoreroom = async (id) => {
  try {
    const response = await privateAxios.delete(`/storerooms/${id}`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to delete storeroom";
    throw new Error(errorMessage);
  }
};
