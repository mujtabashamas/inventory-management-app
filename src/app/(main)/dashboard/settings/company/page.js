"use client";

import { useState, useEffect } from "react";
import { updateWorkspace } from "@/lib/api-clients/workspace";
import useUserStore from "@/store/userStore";
import toast from "react-hot-toast";

export default function WorkspaceSettingsPage() {
  const { user } = useUserStore();
  const [isSaving, setIsSaving] = useState(false);
  const [currentWorkspace, setCurrentWorkspace] = useState(null);
  const [workspaceData, setWorkspaceData] = useState({
    name: "",
    description: "",
    industry: "",
    address: "",
    phone: "",
    email: "",
    website: "",
  });

  console.log("user", user);

  useEffect(() => {
    if (user) {
      if (user.userType === "owner") {
        setCurrentWorkspace(user?.workspaces[0]);
        console.log("currentWorkspace", currentWorkspace);
      }
      if (user?.workspaces.length > 0) {
        setWorkspaceData({
          name: user?.workspaces[0].name || "",
          description: user?.workspaces[0].description || "",
          industry: user?.workspaces[0].industry || "",
          address: user?.workspaces[0].address || "",
          phone: user?.workspaces[0].phone || "",
          email: user?.workspaces[0].email || "",
          website: user?.workspaces[0].website || "",
        });
      }
    }
  }, [user, currentWorkspace]);

  const handleChange = (field, value) => {
    // Validate phone number input - only allow digits, spaces, parentheses, hyphens, and plus
    if (field === "phone") {
      const phoneRegex = /^[0-9\s\(\)\-\+]*$/;
      if (!phoneRegex.test(value)) {
        return; // Don't update state if invalid characters
      }
    }

    setWorkspaceData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentWorkspace) return;

    // Validate required fields
    const requiredFields = [
      { key: "name", label: "Company Name" },
      { key: "email", label: "Contact Email" },
      { key: "phone", label: "Phone Number" },
      { key: "address", label: "Address" },
    ];

    const missingFields = requiredFields.filter((field) => {
      const value = (workspaceData[field.key] || "").toString().trim();
      return !value;
    });

    if (missingFields.length > 0) {
      const missingLabels = missingFields
        .map((field) => field.label)
        .join(", ");
      toast.error(`Please fill required fields: ${missingLabels}`);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workspaceData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Validate website URL if provided
    if (workspaceData.website && workspaceData.website.trim()) {
      try {
        new URL(workspaceData.website);
      } catch {
        toast.error(
          "Please enter a valid website URL (include http:// or https://)"
        );
        return;
      }
    }

    setIsSaving(true);
    try {
      console.log("Updating workspace with data:", workspaceData);
      console.log("Workspace ID:", currentWorkspace.id);
      const result = await updateWorkspace(currentWorkspace.id, workspaceData);
      console.log("Update result:", result);
      toast.success("Company updated successfully!");
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error.message || "Failed to update company");
    } finally {
      setIsSaving(false);
    }
  };

  // Show loading if user or workspace data is not available yet
  // if (!user || !currentWorkspace) {
  //   return (
  //     <div className="min-h-screen bg-page p-6">
  //       <div className="max-w-4xl mx-auto">
  //         <div className="flex items-center justify-center py-12">
  //           <div className="flex items-center space-x-2 text-secondary-gray">
  //             <div className="w-5 h-5 border-2 border-secondary-gray/30 border-t-secondary-gray rounded-full animate-spin"></div>
  //             <span>Loading workspace...</span>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-page">
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-charcoal mb-2">
            Company Settings
          </h1>
          <p className="text-secondary-gray">
            Manage your company information and company details
          </p>
        </div>

        <div className="bg-container-primary rounded-2xl shadow-lg border border-light-gray">
          {/* Company Info Header */}
          {/* <div className="p-6 border-b border-light-gray">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary-blue rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {currentWorkspace?.name?.charAt(0)?.toUpperCase() || "C"}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-charcoal">
                  {currentWorkspace?.name || "Company Name"}
                </h2>
                <p className="text-secondary-gray text-sm">
                  Created{" "}
                  {currentWorkspace?.createdAt
                    ? new Date(currentWorkspace.createdAt).toLocaleDateString()
                    : "Recently"}
                </p>
              </div>
            </div>
          </div> */}

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-charcoal mb-2"
                >
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  value={workspaceData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors text-charcoal"
                  placeholder="Enter company name"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="industry"
                  className="block text-sm font-medium text-charcoal mb-2"
                >
                  Industry
                </label>
                <select
                  id="industry"
                  value={workspaceData.industry}
                  onChange={(e) => handleChange("industry", e.target.value)}
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors text-charcoal"
                >
                  <option value="">Select industry</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="retail">Retail</option>
                  <option value="technology">Technology</option>
                  <option value="construction">Construction</option>
                  <option value="education">Education</option>
                  <option value="logistics">Logistics</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-charcoal mb-2"
              >
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                value={workspaceData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors resize-none text-charcoal"
                placeholder="Describe your company and its purpose..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-charcoal mb-2"
                >
                  Contact Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={workspaceData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors text-charcoal"
                  placeholder="user@example.com"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-charcoal mb-2"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={workspaceData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors text-charcoal"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-charcoal mb-2"
              >
                Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="address"
                value={workspaceData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors text-charcoal"
                placeholder="123 Main St, City, State, ZIP"
                required
              />
            </div>

            <div>
              <label
                htmlFor="website"
                className="block text-sm font-medium text-charcoal mb-2"
              >
                Website
              </label>
              <input
                type="url"
                id="website"
                value={workspaceData.website}
                onChange={(e) => handleChange("website", e.target.value)}
                className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors text-charcoal"
                placeholder="https://www.company.com"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-6 border-t border-light-gray">
              <button
                type="submit"
                disabled={isSaving || !workspaceData.name.trim()}
                className="px-8 py-3 bg-primary-blue hover:bg-secondary-blue disabled:bg-secondary-gray text-white font-semibold rounded-lg transition-colors duration-200 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Saving...</span>
                  </div>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Additional Settings */}
        {/* <div className='mt-8 bg-container-primary rounded-2xl shadow-lg border border-light-gray p-6'>
          <h3 className='text-lg font-semibold text-charcoal mb-4'>Workspace Status</h3>
          <div className='flex items-center justify-between p-4 bg-success-light border border-success/20 rounded-lg'>
            <div className='flex items-center space-x-3'>
              <div className='w-3 h-3 bg-success rounded-full'></div>
              <div>
                <p className='font-medium text-success-dark'>Active Workspace</p>
                <p className='text-sm text-success-dark/70'>
                  Your workspace is active and accessible to all members
                </p>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
