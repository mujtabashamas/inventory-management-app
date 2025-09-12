import { publicAxios, privateAxios } from "../axios";

export const login = async (email, password) => {
  try {
    const response = await publicAxios.post("/auth/login", {
      email,
      password,
    });

    return {
      data: response.data,
      cookies: response.headers["set-cookie"],
    };
  } catch (error) {
    console.info("Error", error);
    throw error;
  }
};

export const register = async (firstName, lastName, email, password) => {
  try {
    const response = await publicAxios.post("/auth/register", {
      firstName,
      lastName,
      email,
      password,
    });
    return {
      data: response.data,
      cookies: response.headers["set-cookie"],
    };
  } catch (error) {
    throw error;
  }
};

export const getMe = async () => {
  try {
    const response = await privateAxios.get("/auth/me");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const logout = async () => {
  try {
    const response = await privateAxios.post("/auth/logout");
    return response.data;
  } catch (error) {
    throw error;
  }
};
