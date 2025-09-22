import { publicAxios, privateAxios } from "../axios";

export const getUsers = async () => {
  try {
    const response = await publicAxios.get("/admin/users");
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch users";
    throw new Error(errorMessage);
  }
};

// export const getProfile = async (userId) => {
//   try {
//     const response = await privateAxios.get(`/admin/users/${userId}`);
//     return response.data;
//   } catch (error) {
//     const errorMessage =
//       error.response?.data?.error ||
//       error.response?.data?.message ||
//       "Failed to fetch profile";
//     throw new Error(errorMessage);
//   }
// };

export const getProfile = async () => {
  try {
    const response = await privateAxios.get('/users/profile');
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch profile";
    throw new Error(errorMessage);
  }
};


export const createUser = async (profileData) => {
  try {
    const response = await privateAxios.post(`/admin/users`, profileData);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to create profile";
    throw new Error(errorMessage);
  }
};

export const updateProfile = async (profileData, userId) => {
  try {
    const response = await privateAxios.put(
      `/admin/users/${userId}`,
      profileData
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to update profile";
    throw new Error(errorMessage);
  }
};

export const deleteProfile = async (userId) => {
  try {
    const response = await privateAxios.delete(`/admin/users/${userId}`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to delete profile";
    throw new Error(errorMessage);
  }
};
