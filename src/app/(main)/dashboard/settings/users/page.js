"use client";

import { useState, useEffect } from "react";
import {
  getWorkspaceById,
  addUserToWorkspace,
  removeUserFromWorkspace,
  removeInvitedMemberFromWorkspace,
  getWorkspaceMembers,
} from "@/lib/api-clients/workspace";
import toast from "react-hot-toast";
import useUserStore from "@/store/userStore";

export default function UserManagementPage() {
  const { user } = useUserStore();
  const [isLoading, setIsLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [members, setMembers] = useState([]);
  const [inviteEmails, setInviteEmails] = useState([""]);
  const [selectedRole, setSelectedRole] = useState("member");
  const [isInviting, setIsInviting] = useState(false);
  const [invitedMembers, setInvitedMembers] = useState([]);

  console.log("user", user);

  console.log("members", members);
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await getWorkspaceMembers(user?.workspaces[0].id);
      setMembers(res.data.members);
      setInvitedMembers(res.data.invitedMembers);
    } catch (error) {
      toast.error("Failed to load team members");
    } finally {
      setIsLoading(false);
    }
  };

  const addEmailField = () => {
    setInviteEmails([...inviteEmails, ""]);
  };

  const removeEmailField = (index) => {
    if (inviteEmails.length > 1) {
      setInviteEmails(inviteEmails.filter((_, i) => i !== index));
    }
  };

  const updateEmail = (index, value) => {
    const updatedEmails = [...inviteEmails];
    updatedEmails[index] = value;
    setInviteEmails(updatedEmails);
  };

  const handleInvite = async () => {
    const validEmails = inviteEmails.filter(
      (email) => email.trim() && email.includes("@")
    );

    if (validEmails.length === 0) {
      toast.error("Please enter at least one valid email address");
      return;
    }

    setIsInviting(true);
    try {
      console.log("selectedRole", selectedRole);
      const res = await addUserToWorkspace(
        user?.workspaces[0].id,
        validEmails,
        selectedRole
      );
      console.log("res", res);

      toast.success(`Invitations sent to ${validEmails.length} user(s)`);
      setShowInviteModal(false);
      setInviteEmails([""]);

      // Refresh member list
      await fetchMembers();
    } catch (error) {
      toast.error("Failed to send invitations");
    } finally {
      setIsInviting(false);
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "owner":
        return "bg-green-100 text-green-800";
      case "technician":
        return "bg-blue-100 text-blue-800";
      case "admin":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case true:
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case false:
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const removeMember = async (member) => {
    // confirm
    const isConfirmed = window.confirm(
      `Are you sure you want to remove ${member.firstName} ${member.lastName}?`
    );
    if (!isConfirmed) return;
    try {
      const res = await removeUserFromWorkspace(
        user?.workspaces[0].id,
        member.id
      );
      console.log("res", res);
      toast.success(`Removed ${member.firstName} ${member.lastName}`);
      await fetchMembers();
    } catch (error) {
      toast.error("Failed to remove member");
    }
  };

  const removeInvitedMember = async (member) => {
    // confirm
    const isConfirmed = window.confirm(
      `Are you sure you want to remove ${member.email}`
    );
    if (!isConfirmed) return;
    try {
      const res = await removeInvitedMemberFromWorkspace(
        user?.workspaces[0].id,
        member.email
      );
      console.log("res", res);
      toast.success(`Removed ${member.email}`);
      await fetchMembers();
    } catch (error) {
      toast.error("Failed to remove member");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-page w-full px-6 sm:px-8 lg:px-12 py-8">
        <div className="w-full">
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-2 text-secondary-gray">
              <div className="w-5 h-5 border-2 border-secondary-gray/30 border-t-secondary-gray rounded-full animate-spin"></div>
              <span>Loading team members...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page w-full px-6 sm:px-8 lg:px-12 py-8">
      <div className="w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-charcoal mb-2">
              User Management
            </h1>
            <p className="text-secondary-gray">
              Manage team members and workspace access
            </p>
          </div>
          <button
            onClick={() => setShowInviteModal(true)}
            className="px-6 py-3 bg-primary-blue hover:bg-secondary-blue text-white font-semibold rounded-lg transition-colors duration-200 flex items-center space-x-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            <span>Invite Members</span>
          </button>
        </div>

        {/* Members Table */}
        <div className="bg-container-primary rounded-2xl shadow-lg border border-light-gray overflow-hidden">
          <div className="p-6 border-b border-light-gray">
            <h2 className="text-xl font-semibold text-charcoal">
              Team Members
            </h2>
            <p className="text-secondary-gray text-sm mt-1">
              {members.length} member(s) in your workspace
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-light-gray">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                    Joined
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-gray">
                {members.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {member.firstName
                              ? `${member.firstName.charAt(0)}${
                                  member.lastName?.charAt(0) || ""
                                }`
                              : member.email.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-charcoal">
                            {member.firstName && member.lastName
                              ? `${member.firstName} ${member.lastName}`
                              : "Pending User"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-charcoal">{member.email}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(
                          member.userType
                        )}`}
                      >
                        {member.userType.charAt(0).toUpperCase() +
                          member.userType.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          member.isActive
                        )}`}
                      >
                        {member.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-secondary-gray">
                      {member.createdAt
                        ? new Date(member.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {member.userType !== "owner" && (
                          <>
                            {(user.userType === "owner" ||
                              (user.userType === "admin" &&
                                member.userType !== "admin")) && (
                              <button
                                onClick={() => removeMember(member)}
                                className="px-3 py-1 border border-red-600 text-red-600 hover:bg-red-50 rounded text-sm font-medium"
                              >
                                Remove
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* invitation member table */}
        {invitedMembers?.length > 0 && (
          <div className="bg-container-primary rounded-2xl shadow-lg border border-light-gray mt-4 overflow-hidden">
            <div className="p-6 border-b border-light-gray">
              <h2 className="text-xl font-semibold text-charcoal">
                Invitated Members
              </h2>
              <p className="text-secondary-gray text-sm mt-1">
                {invitedMembers ? invitedMembers.length : 0} member(s) in your
                workspace
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-light-gray">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-gray">
                  {invitedMembers && (
                    <>
                      {invitedMembers.map((member) => (
                        <tr
                          key={member.email}
                          className="hover:bg-gray-50/50 transition-colors text-secondary-gray"
                        >
                          <td className="px-6 py-4">{member.email}</td>
                          <td className="px-6 py-4">{member.role}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <button
                                onClick={() => removeInvitedMember(member)}
                                className="px-3 py-1 border border-red-600 text-red-600 hover:bg-red-50 rounded text-sm font-medium"
                              >
                                Remove
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Invite Modal */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
              <div className="p-6 border-b border-light-gray">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-charcoal">
                    Invite Team Members
                  </h3>
                  <button
                    onClick={() => setShowInviteModal(false)}
                    className="text-secondary-gray hover:text-charcoal transition-colors"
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <p className="text-secondary-gray text-sm mt-1">
                  Send invitations to new team members to join your workspace
                </p>
              </div>

              <div className="p-6">
                <div className="space-y-6">
                  {/* Role Selection */}
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Default Role
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue text-charcoal"
                    >
                      <option value="technician">Technician</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>

                  {/* Email Fields */}
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Email Addresses
                    </label>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {inviteEmails.map((email, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => updateEmail(index, e.target.value)}
                            className="flex-1 px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue text-charcoal"
                            placeholder="user@example.com"
                          />
                          {inviteEmails.length > 1 && (
                            <button
                              onClick={() => removeEmailField(index)}
                              className="text-red-600 hover:text-red-700 p-2"
                            >
                              <svg
                                className="w-5 h-5"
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
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={addEmailField}
                      className="mt-3 text-primary-blue hover:text-secondary-blue text-sm font-medium flex items-center space-x-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      <span>Add another email</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-light-gray bg-gray-50 flex justify-end space-x-3">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="px-6 py-3 text-secondary-gray hover:text-charcoal transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  disabled={isInviting}
                  className="px-8 py-3 bg-primary-blue hover:bg-secondary-blue disabled:bg-secondary-gray text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  {isInviting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </div>
                  ) : (
                    "Send Invitations"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
