import { privateAxios, publicAxios } from "../axios";

// Get user profile
export const getProfile = async () => {
  try {
    const response = await privateAxios.get("/users/profile");
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch profile";
    throw new Error(errorMessage);
  }
};

// Update user profile - Note: Backend updateProfile is commented out
export const updateProfile = async (profileData) => {
  try {
    // Since backend updateProfile is commented out, we'll call the auth endpoint for now
    const response = await privateAxios.put("/users/profile", profileData);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to update profile - endpoint may not be implemented";
    throw new Error(errorMessage);
  }
};

// Change user password
export const changePassword = async (currentPassword, newPassword) => {
  try {
    const response = await privateAxios.post("/users/change-password", {
      currentPassword,
      newPassword,
    });
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to change password";
    throw new Error(errorMessage);
  }
};

export const getStoreroomLocations = async (storeroomId) => {
  try {
    const response = await privateAxios.get(
      `/storerooms/${storeroomId}/locations`
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch storeroom locations";
    throw new Error(errorMessage);
  }
};
