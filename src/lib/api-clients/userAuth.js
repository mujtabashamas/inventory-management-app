import { publicAxios, privateAxios } from "../axios";


export const getUsers   = async () => {
    try {
        const response = await publicAxios.get('/users');
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.error || error.response?.data?.message || 'Failed to fetch users';
        throw new Error(errorMessage);
    }
};

export const getProfile = async () => {
    try {
        const response = await privateAxios.get('/users/profile');
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.error || error.response?.data?.message || 'Failed to fetch profile';
        throw new Error(errorMessage);
    }
};

export const updateProfile = async (profileData) => {
    try {
        const response = await privateAxios.put('/users/profile', profileData);
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.error || error.response?.data?.message || 'Failed to update profile';
        throw new Error(errorMessage);
    }
};

export const deleteProfile = async () => {
    try {
        const response = await privateAxios.delete('/users/profile');
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.error || error.response?.data?.message || 'Failed to delete profile';
        throw new Error(errorMessage);
    }
};