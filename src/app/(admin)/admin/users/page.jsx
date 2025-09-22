"use client";

import { useState, useEffect } from "react";
import useUserStore from "@/store/userStore";
import toast from "react-hot-toast";
import {
  getUsers,
  updateProfile,
  deleteProfile,
  createUser,
} from "@/lib/api-clients/admin";

export default function UsersPage() {
  const { user, isInitialized, initializeAuth } = useUserStore();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "user",
    password: "",
  });

  useEffect(() => {
    // Initialize auth if not already done
    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, initializeAuth]);

  // Fetch users from API once auth is initialized
  useEffect(() => {
    let mounted = true;
    
    const initData = async () => {
      if (!isInitialized) return;
      
      try {
        setLoading(true);
        setError(null);
        await fetchUsers();
      } catch (err) {
        if (mounted) {
          setError(err.message || "Failed to load users");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    
    initData();
    
    return () => {
      mounted = false;
    };
  }, [isInitialized]);

  // At the top of your component
  const fetchUsers = async () => {
    const res = await getUsers();

    const findArray = (obj) => {
      if (!obj) return null;
      if (Array.isArray(obj)) return obj;
      if (typeof obj !== "object") return null;
      for (const key of Object.keys(obj)) {
        const val = obj[key];
        if (Array.isArray(val)) return val;
      }
      for (const key of Object.keys(obj)) {
        const val = obj[key];
        if (val && typeof val === "object") {
          for (const k2 of Object.keys(val)) {
            if (Array.isArray(val[k2])) return val[k2];
          }
        }
      }
      return null;
    };

    let list = findArray(res) || findArray(res?.data) || [];
    if (!Array.isArray(list)) list = [];
    setUsers(list);
  };

  // Filter users based on search and role filter
  const filteredUsers = users.filter((user) => {
    const matchesSearch = `${user.firstName || ""} ${user.lastName || ""} ${
      user.email || ""
    }`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const createdUser = await createUser(newUser);
      setShowAddModal(false);
      setNewUser({
        firstName: "",
        lastName: "",
        email: "",
        role: "user",
        password: "",
      });
      toast.success("User added successfully");
      fetchUsers();
    } catch (error) {
      console.error("Failed to add user", error);
      toast.error(error.message || "Failed to add user");
    }
  };

  const handleEditUser = async (e) => {
    try {
      const updatedUser = await updateProfile(selectedUser, selectedUser.id);

      setShowEditModal(false);
      setSelectedUser(null);
      toast.success("User updated successfully");
      fetchUsers();
    } catch (error) {
      console.error("Failed to update user", error);
      toast.error(error.message || "Failed to update user");
    }
  };

  const handleDeleteUser = async () => {
    try {
      await deleteProfile(selectedUser.id);
      setShowDeleteModal(false);
      setSelectedUser(null);
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (error) {
      console.error("Failed to delete user", error);
      toast.error(error.message || "Failed to delete user");
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8 rounded-tl-lg bg-page">
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-primary-blue border-t-transparent rounded-full animate-spin"></div>
            <p className="text-secondary-gray">Loading users...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8 rounded-tl-lg bg-page">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-error-light rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-charcoal mb-2">Failed to Load</h3>
            <p className="text-error mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-secondary-blue transition-colors duration-200"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8 rounded-tl-lg bg-page">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-primary-blue">Users</h1>
              <p className="text-secondary-gray mt-2">
                Manage system users and their permissions
              </p>
            </div>

            {/* Filters and Search */}
            <div className="flex gap-2">
              <div className="fbg-container-primary rounded-xl shadow-lg p-0 border border-light-gray">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-light-gray focus:outline-none text-black min-w-[30rem] rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
                  />
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary px-6 py-3 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200"
              >
                Add User
              </button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-container-primary rounded-xl shadow-lg border border-light-gray overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-light-gray">
              <thead className="bg-info-light">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider">
                    Is Verified
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-secondary-gray uppercase tracking-wider">
                    Is Active
                  </th>

                  <th className="px-6 py-3 text-right text-xs font-medium text-secondary-gray uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-light-gray">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-info-light transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {(() => {
                              const fn = user.firstName || "";
                              const ln = user.lastName || "";
                              if (fn || ln)
                                return `${(fn.charAt(0) || "").toUpperCase()}${(
                                  ln.charAt(0) || ""
                                ).toUpperCase()}`;
                              const e = user.email || "";
                              return e.slice(0, 2).toUpperCase();
                            })()}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-charcoal">
                            {user.firstName} {user.lastName}
                          </div>
                          <div className="text-sm text-secondary-gray">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full text-gray-600`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.isVerified
                            ? "bg-success-light text-success-dark"
                            : "bg-warning-light text-warning-dark"
                        }`}
                      >
                        {user.isVerified ? "Verified" : "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.isActive
                            ? "bg-success-light text-success-dark"
                            : "bg-error-light text-error-dark"
                        }`}
                      >
                        {user.isActive ? "Active" : "Deleted"}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setShowEditModal(true);
                          }}
                          disabled={!user.isActive}
                          className={`text-teal-accent hover:text-teal-light p-1 rounded transition-colors ${
                            !user.isActive ? "opacity-50" : "cursor-pointer"
                          }`}
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setShowDeleteModal(true);
                          }}
                          disabled={!user.isActive}
                          className={`text-error hover:text-error-dark p-1 rounded transition-colors ${
                            !user.isActive ? "opacity-50" : "cursor-pointer"
                          }`}
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-light-gray mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
              </svg>
              <p className="text-secondary-gray">
                No users found matching your criteria
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="bg-primary-blue p-5 rounded-t-xl">
              <h3 className="text-xl font-semibold text-white">Add New User</h3>
            </div>
            <form onSubmit={handleAddUser} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newUser.firstName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, firstName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newUser.lastName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, lastName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Role
                </label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                >
                  <option value="owner">User (Owner)</option>
                  <option value="technician">User (Technician)</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setNewUser({
                      firstName: "",
                      lastName: "",
                      email: "",
                      role: "user",
                      password: "",
                    });
                  }}
                  className="flex-1 px-4 py-3 border border-light-gray text-secondary-gray rounded-lg hover:bg-info-light transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary-blue text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {console.log("selectedUser", selectedUser)}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="bg-primary-blue p-5 rounded-t-xl">
              <h3 className="text-xl font-semibold text-white">Edit User</h3>
            </div>
            <form onSubmit={handleEditUser} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={selectedUser.firstName}
                  onChange={(e) =>
                    setSelectedUser({
                      ...selectedUser,
                      firstName: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={selectedUser.lastName}
                  onChange={(e) =>
                    setSelectedUser({
                      ...selectedUser,
                      lastName: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={selectedUser.email}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Role
                </label>
                <select
                  value={selectedUser.role}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, role: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
                >
                  <option value="owner">User (Owner)</option>
                  <option value="technician">User (Technician)</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="emailVerified"
                  checked={selectedUser.isEmailVerified}
                  onChange={(e) =>
                    setSelectedUser({
                      ...selectedUser,
                      isEmailVerified: e.target.checked,
                    })
                  }
                  className="rounded border-light-gray text-primary-blue focus:ring-primary-blue h-4 w-4"
                />
                <label
                  htmlFor="emailVerified"
                  className="text-sm text-charcoal"
                >
                  Email Verified
                </label>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedUser(null);
                  }}
                  className="flex-1 px-4 py-3 border border-light-gray text-secondary-gray rounded-lg hover:bg-info-light transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary-blue text-white px-4 py-3 rounded-lg font-semibold hover:bg-secondary-blue transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Modal */}
      {showDeleteModal && selectedUser && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-primary-blue p-5 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01M12 5a7 7 0 100 14a7 7 0 000-14z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">Delete User?</h3>
            </div>
            <div className="p-6 text-center">
              <p className="text-secondary-gray mb-6">
                Are you sure you want to delete{" "}
                <strong className="text-charcoal">
                  {selectedUser.firstName} {selectedUser.lastName}
                </strong>
                ?<br />
                This action cannot be undone.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-3 border border-light-gray text-secondary-gray rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteUser}
                  className="flex-1 px-4 py-3 rounded-lg font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
