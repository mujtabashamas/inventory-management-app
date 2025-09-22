import { privateAxios } from "../axios";

// Create a new workspace
export const createWorkspace = async (workspaceData) => {
  try {
    const response = await privateAxios.post('/workspaces', workspaceData);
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
    const response = await privateAxios.get('/workspaces');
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
    const response = await privateAxios.put(`/workspaces/${workspaceId}`, workspaceData);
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
    const response = await privateAxios.patch(`/workspaces/${workspaceId}/toggle-status`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to toggle workspace status";
    throw new Error(errorMessage);
  }
};

// Get workspace stats
export const getWorkspaceStats = async (workspaceId) => {
  try {
    const response = await privateAxios.get(`/workspaces/${workspaceId}/stats`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch workspace stats";
    throw new Error(errorMessage);
  }
};

// Get workspace invitations
export const getWorkspaceInvitations = async (workspaceId) => {
  try {
    const response = await privateAxios.get(`/workspaces/${workspaceId}/invitations`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Failed to fetch workspace invitations";
    throw new Error(errorMessage);
  }
};
