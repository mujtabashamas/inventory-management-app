import { privateAxios } from "../axios";

// Create item
export const createItem = async (locationId, itemData) => {
  try {
    const response = await privateAxios.post(`/items/`, {
      ...itemData,
      locationId,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createItemFromScraper = async (url, locationId) => {
  try {
    const response = await privateAxios.post(`/items/scrape`, {
      url,
      locationId,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createItemFromAI = async (description, locationId) => {
  try {
    const response = await privateAxios.post(`/items/generate`, {
      description,
      locationId,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update item
export const updateItem = async (itemId, itemData) => {
  try {
    const response = await privateAxios.put(`/items/${itemId}`, {
      ...itemData,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete item
export const deleteItem = async (itemId) => {
  try {
    const response = await privateAxios.delete(`/items/${itemId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get item by ID
export const getItemById = async (itemId) => {
  try {
    const response = await privateAxios.get(`/items/${itemId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
