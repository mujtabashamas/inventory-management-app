"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useUserStore from "@/store/userStore";
import { getProfile, updateProfile } from "@/lib/api-clients/admin";
import { changePassword } from "@/lib/api-clients/auth";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isInitialized, isLoading, initializeAuth } = useUserStore();

  // Profile state
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [updating, setUpdating] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    isPublic: false,
  });

  // Password change state
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Initialize auth on mount
  useEffect(() => {
    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, initializeAuth]);

  // Redirect if not logged in (only after initialization)
  useEffect(() => {
    if (!isInitialized || isLoading) return; // Wait for initialization

    if (!user) {
      router.push("/login");
    }
  }, [user, router, isInitialized, isLoading]);

  // Fetch profile data on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await getProfile();
        const profileData = response.data.user;

        setProfile(profileData);
        setProfileForm({
          firstName: profileData.firstName || "",
          lastName: profileData.lastName || "",
          bio: profileData.bio || "",
          phone: profileData.phone || "",
          dateOfBirth: profileData.dateOfBirth
            ? profileData.dateOfBirth.split("T")[0]
            : "",
          address: profileData.address || "",
          isPublic: profileData.isPublic || false,
        });
      } catch (error) {
        toast.error(error.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user]);

  // Handle profile form changes
  const handleProfileChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfileForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle password form changes
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      const response = await updateProfile(profileForm);
      setProfile(response.data.user);
      setEditMode(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setUpdating(false);
    }
  };

  // Change password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    // Validate passwords match
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    // Validate password length
    if (passwordForm.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long");
      return;
    }

    try {
      setChangingPassword(true);
      await changePassword(passwordForm.oldPassword, passwordForm.newPassword);
      toast.success("Password changed successfully!");
      setShowPasswordForm(false);
      setPasswordForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to change password");
    } finally {
      setChangingPassword(false);
    }
  };

  // Loading state
  if (!isInitialized || isLoading || loading) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-page">
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-container-primary rounded-xl shadow-lg p-8 border border-light-gray">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-primary-blue">
                  My Profile
                </h1>
                <p className="text-secondary-gray mt-2">
                  Manage your account information and security settings
                </p>
              </div>
              <div className="w-20 h-20 bg-gradient-to-br from-primary-blue to-teal-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">
                  {profile?.firstName?.charAt(0)}
                  {profile?.lastName?.charAt(0)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Profile Information */}
          <div className="bg-container-primary rounded-xl shadow-lg border border-light-gray">
            <div className="p-6 border-b border-light-gray">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-charcoal">
                  Profile Information
                </h2>
                <button
                  onClick={() => {
                    setEditMode(!editMode);
                    if (editMode) {
                      // Reset form when canceling
                      setProfileForm({
                        firstName: profile.firstName || "",
                        lastName: profile.lastName || "",
                        bio: profile.bio || "",
                        phone: profile.phone || "",
                        dateOfBirth: profile.dateOfBirth
                          ? profile.dateOfBirth.split("T")[0]
                          : "",
                        address: profile.address || "",
                        isPublic: profile.isPublic || false,
                      });
                    }
                  }}
                  className="flex items-center space-x-2 px-5 py-2 text-sm font-medium text-white bg-teal-accent hover:bg-teal-600 rounded-lg transition-colors"
                >
                  <span>{editMode ? "Cancel" : "Edit Profile"}</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              {editMode ? (
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={profileForm.firstName}
                        onChange={handleProfileChange}
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={profileForm.lastName}
                        onChange={handleProfileChange}
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="bio"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      rows={4}
                      value={profileForm.bio}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent resize-none transition-colors"
                      placeholder="Tell us about yourself..."
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={profileForm.phone}
                        onChange={handleProfileChange}
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dateOfBirth"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={profileForm.dateOfBirth}
                        onChange={handleProfileChange}
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={profileForm.address}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                      placeholder="Enter your address"
                      required
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isPublic"
                      name="isPublic"
                      checked={profileForm.isPublic}
                      onChange={handleProfileChange}
                      className="h-4 w-4 text-primary-blue focus:ring-primary-blue border-light-gray rounded"
                    />
                    <label
                      htmlFor="isPublic"
                      className="ml-2 text-sm text-charcoal"
                    >
                      Make my profile public
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={updating}
                      className="flex items-center space-x-2 px-6 py-3 bg-teal-accent text-white font-medium rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {updating ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>Updating...</span>
                        </>
                      ) : (
                        <span>Save Changes</span>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-secondary-gray mb-1">
                        First Name
                      </label>
                      <p className="text-charcoal">
                        {profile.firstName || "Not provided"}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-gray mb-1">
                        Last Name
                      </label>
                      <p className="text-charcoal">
                        {profile.lastName || "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-gray mb-1">
                      Email
                    </label>
                    <p className="text-charcoal">{profile.email}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-gray mb-1">
                      Bio
                    </label>
                    <p className="text-charcoal">
                      {profile.bio || "No bio provided"}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-secondary-gray mb-1">
                        Phone
                      </label>
                      <p className="text-charcoal">
                        {profile.phone || "Not provided"}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-gray mb-1">
                        Date of Birth
                      </label>
                      <p className="text-charcoal">
                        {profile.dateOfBirth
                          ? new Date(profile.dateOfBirth).toLocaleDateString()
                          : "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-gray mb-1">
                      Address
                    </label>
                    <p className="text-charcoal">
                      {profile.address || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-gray mb-1">
                      Profile Visibility
                    </label>
                    <p className="text-charcoal">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          profile.isPublic
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {profile.isPublic ? "Public" : "Private"}
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-container-primary rounded-xl shadow-lg border border-light-gray">
            <div className="p-6 border-b border-light-gray">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-charcoal">
                  Security Settings
                </h2>
                <button
                  onClick={() => {
                    setShowPasswordForm(!showPasswordForm);
                    if (showPasswordForm) {
                      setPasswordForm({
                        oldPassword: "",
                        newPassword: "",
                        confirmPassword: "",
                      });
                    }
                  }}
                  className="flex items-center space-x-2 px-5 py-2 text-sm font-medium text-white bg-primary-blue hover:bg-blue-700 rounded-lg transition-colors"
                >
                  <span>{showPasswordForm ? "Cancel" : "Change Password"}</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              {showPasswordForm ? (
                <form onSubmit={handleChangePassword} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label
                        htmlFor="oldPassword"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Current Password
                      </label>
                      <input
                        type="password"
                        id="oldPassword"
                        name="oldPassword"
                        value={passwordForm.oldPassword}
                        onChange={handlePasswordChange}
                        required
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        placeholder="Enter your current password"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="newPassword"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        New Password
                      </label>
                      <input
                        type="password"
                        id="newPassword"
                        name="newPassword"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        required
                        minLength={6}
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        placeholder="Enter your new password"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="confirmPassword"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={passwordForm.confirmPassword}
                        onChange={handlePasswordChange}
                        required
                        minLength={6}
                        className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors"
                        placeholder="Confirm your new password"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={changingPassword}
                      className="flex items-center space-x-2 px-6 py-3 bg-primary-blue text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {changingPassword ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>Changing...</span>
                        </>
                      ) : (
                        <span>Update Password</span>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    🔒
                  </div>
                  <h3 className="text-lg font-semibold text-charcoal mb-2">
                    Password Security
                  </h3>
                  <p className="text-secondary-gray mb-1">
                    Keep your account secure by using a strong password.
                  </p>
                  <p className="text-sm text-secondary-gray">
                    Last password change:{" "}
                    <span className="font-medium">Never</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
