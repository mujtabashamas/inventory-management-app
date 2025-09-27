import { publicAxios, privateAxios } from "../axios";

export const login = async (email, password) => {
  try {
    const response = await publicAxios.post("/auth/login", {
      email,
      password,
    });

    return response.data;
  } catch (error) {
    // Extract error message from backend response
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Login failed";
    throw new Error(errorMessage);
  }
};

export const register = async (
  firstName,
  lastName,
  email,
  password,
  invitation,
  workspaceRole
) => {
  try {
    console.log("publicacios", publicAxios);
    const response = await publicAxios.post("/auth/register", {
      firstName,
      lastName,
      email,
      password,
      invitation,
      workspaceRole,
    });

    return response.data;
  } catch (error) {
    // Extract error message from backend response
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Registration failed";
    throw new Error(errorMessage);
  }
};

export const getMe = async () => {
  try {
    const response = await privateAxios.get("/auth/me");
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to get user data";
    throw new Error(errorMessage);
  }
};

export const logoutUser = async () => {
  try {
    const response = await privateAxios.post("/auth/logout");
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Logout failed";
    throw new Error(errorMessage);
  }
};

export const forgotPassword = async (email) => {
  try {
    const response = await publicAxios.post("/auth/forgot-password", {
      email,
    });

    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to send reset email";
    throw new Error(errorMessage);
  }
};

export const resetPassword = async (token, password) => {
  try {
    const response = await publicAxios.post("/auth/reset-password", {
      token,
      password,
    });

    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to reset password";
    throw new Error(errorMessage);
  }
};

export const changePassword = async (oldPassword, newPassword) => {
  try {
    const response = await privateAxios.post("/auth/change-password", {
      oldPassword,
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

export const verifyEmailCode = async (email, code) => {
  try {
    const response = await publicAxios.post("/auth/verify-code", {
      email,
      code,
    });

    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to verify email code";
    throw new Error(errorMessage);
  }
};

export const resendVerification = async (email) => {
  try {
    // Backend exposes `/auth/resend-verification` to resend email verification codes
    const response = await publicAxios.post("/auth/resend-verification", {
      email,
    });

    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to verify login code";
    throw new Error(errorMessage);
  }
};

export const resendLoginCode = async (email) => {
  try {
    // If backend had a separate resend-login-code route we'd call it here.
    // Fallback to `/auth/resend-verification` which will send a new code for the given email.
    const response = await publicAxios.post("/auth/resend-verification", {
      email,
    });
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to resend code";
    throw new Error(errorMessage);
  }
};
