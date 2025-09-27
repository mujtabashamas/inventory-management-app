import { privateAxios } from "../axios";

// Create a new workspace
export const createWorkspace = async (workspaceData) => {
  try {
    const response = await privateAxios.post("/workspaces", workspaceData);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to create workspace";
    throw new Error(errorMessage);
  }
};

// Get user's workspaces
export const getUserWorkspaces = async () => {
  try {
    const response = await privateAxios.get("/workspaces");
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch workspaces";
    throw new Error(errorMessage);
  }
};

// Get workspace by ID
export const getWorkspaceById = async (workspaceId) => {
  try {
    const response = await privateAxios.get(`/workspaces/${workspaceId}`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch workspace";
    throw new Error(errorMessage);
  }
};

// Update workspace
export const updateWorkspace = async (workspaceId, workspaceData) => {
  try {
    const response = await privateAxios.put(
      `/workspaces/${workspaceId}`,
      workspaceData
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to update workspace";
    throw new Error(errorMessage);
  }
};

// Delete workspace
export const deleteWorkspace = async (workspaceId) => {
  try {
    const response = await privateAxios.delete(`/workspaces/${workspaceId}`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to delete workspace";
    throw new Error(errorMessage);
  }
};

// Toggle workspace status
export const toggleWorkspaceStatus = async (workspaceId) => {
  try {
    const response = await privateAxios.patch(
      `/workspaces/${workspaceId}/toggle-status`
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to toggle workspace status";
    throw new Error(errorMessage);
  }
};

export const addUserToWorkspace = async (workspaceId, emails, userRole) => {
  try {
    const response = await privateAxios.post(
      `/workspaces/${workspaceId}/invite`,
      { emails, userRole }
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to add user to workspace";
    throw new Error(errorMessage);
  }
};

export const removeUserFromWorkspace = async (workspaceId, memberId) => {
  try {
    const response = await privateAxios.delete(
      `/workspaces/${workspaceId}/remove-member/${memberId}`
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to remove user from workspace";
    throw new Error(errorMessage);
  }
};

export const removeInvitedMemberFromWorkspace = async (workspaceId, email) => {
  try {
    const response = await privateAxios.delete(
      `/workspaces/${workspaceId}/remove-invitedMember/${email}`
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to remove invited member from workspace";
    throw new Error(errorMessage);
  }
};

export const getWorkspaceMembers = async (workspaceId) => {
  try {
    const response = await privateAxios.get(
      `/workspaces/${workspaceId}/members`
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to get workspace members";
    throw new Error(errorMessage);
  }
};

export const getWorkspaceStorerooms = async (workspaceId) => {
  try {
    const response = await privateAxios.get(
      `/workspaces/${workspaceId}/storerooms`
    );
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to get workspace storerooms";
    throw new Error(errorMessage);
  }
};
