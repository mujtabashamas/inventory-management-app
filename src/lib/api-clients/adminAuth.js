import { publicAxios } from "../axios";

// export const addToWaitlist = async (email) => {
//   try {
//     const response = await publicAxios.post("/admin/waitlist", { email });
//     return response.data;
//   } catch (error) {
//     const errorMessage =
//       error.response?.data?.error || error.response?.data?.message || "Failed to add to waitlist";
//     throw new Error(errorMessage);
//   }
// };

export const getWaitlist = async () => {
  try {
    const response = await publicAxios.get('/admin/waitlist');
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || 'Failed to fetch waitlist';
    throw new Error(errorMessage);
  }
};

export default {
//   addToWaitlist,
  getWaitlist,
};
