"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useUserStore from "@/store/userStore";
import { createWorkspace } from "@/lib/api-clients/workspace";
import { createStoreroom } from "@/lib/api-clients/storeroom";
import toast from "react-hot-toast";

const OnboardingWizard = () => {
  const router = useRouter();
  const { user, setOnboarded, setOnboardingData, setBonusPoints, setUser } =
    useUserStore();

  useEffect(() => {
    if (user) {
      setSetupData((prev) => ({
        ...prev,
        companyInfo: { ...prev.companyInfo, email: user?.email || "" },
      }));
    }
  }, [user]);

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [workspaceId, setWorkspaceId] = useState(null);
  const [setupData, setSetupData] = useState({
    // Company Information
    companyInfo: {
      name: "",
      description: "",
      industry: "",
      address: "",
      phone: "",
      email: user?.email || "", // Prefill with user's email
      website: "",
    },
    // Storeroom Setup
    storeroom: {
      defaultStoreroom: "",
      createNew: false,
      storeroomName: "",

      // location: "",
    },
    // Preferences
    preferences: {
      notifications: {
        lowStock: true,
        newRequests: true,
        email: true,
        push: false,
      },
      quickActions: ["check-in", "check-out", "request-item"],
      dashboardWidgets: [
        "recent-activity",
        "low-stock-alerts",
        "pending-requests",
      ],
      theme: "light",
    },
  });

  console.log("storeroom", setupData.storeroom);
  const totalSteps = 3;

  const availableStorerooms = [
    {
      id: "main-warehouse",
      name: "Main Warehouse",
      // , location: "Building A"
    },
    {
      id: "stockroom-b2",
      name: "Stockroom B2",
      // location: "Building B, Floor 2",
    },
    {
      id: "mobile-storage",
      name: "Mobile Storage",
      // location: "Truck 001"
    },
  ];

  const quickActionOptions = [
    { id: "check-in", name: "Check In Items", icon: "📦" },
    { id: "check-out", name: "Check Out Items", icon: "📤" },
    { id: "request-item", name: "Request Item", icon: "🔍" },
    { id: "report-issue", name: "Report Issue", icon: "⚠️" },
    { id: "scan-barcode", name: "Scan Barcode", icon: "📱" },
    { id: "create-report", name: "Create Report", icon: "📊" },
  ];

  const availableWidgets = [
    {
      id: "recent-activity",
      name: "Recent Activity",
      description: "Your latest actions and updates",
    },
    {
      id: "low-stock-alerts",
      name: "Low Stock Alerts",
      description: "Items running low in inventory",
    },
    {
      id: "pending-requests",
      name: "Pending Requests",
      description: "Items awaiting your approval",
    },
    {
      id: "quick-stats",
      name: "Quick Statistics",
      description: "Overview of key metrics",
    },
    {
      id: "calendar",
      name: "Calendar",
      description: "Upcoming maintenance and tasks",
    },
    { id: "charts", name: "Usage Charts", description: "Visual data insights" },
  ];

  const handleChange = (section, field, value) => {
    // Validate phone number input - only allow digits, spaces, parentheses, hyphens, and plus
    if (field === "phone") {
      const phoneRegex = /^[0-9\s\(\)\-\+]*$/;
      if (!phoneRegex.test(value)) {
        return; // Don't update state if invalid characters
      }
    }

    setSetupData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleNestedChange = (section, subsection, field, value) => {
    setSetupData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: { ...prev[section][subsection], [field]: value },
      },
    }));
  };

  const handleArrayChange = (section, field, value, checked) => {
    setSetupData((prev) => {
      const currentArray = prev[section][field];
      const newArray = checked
        ? [...currentArray, value]
        : currentArray.filter((item) => item !== value);

      return {
        ...prev,
        [section]: { ...prev[section], [field]: newArray },
      };
    });
  };

  const nextStep = async () => {
    // If moving from step 1 (Company Information), validate and create workspace
    if (currentStep === 1) {
      // validate required fields before calling API
      const required = [
        { key: "name", label: "Company name" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "address", label: "Address" },
        { key: "website", label: "Website" },
      ];

      const missing = required.filter((r) => {
        const val = (setupData.companyInfo?.[r.key] || "").toString().trim();
        return !val;
      });

      if (missing.length > 0) {
        const labels = missing.map((m) => m.label).join(", ");
        toast.error(`Please fill required fields: ${labels}`);
        return;
      }

      // Validate email format - use user's email directly
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const userEmail = user?.email || "";
      if (!emailRegex.test(userEmail)) {
        toast.error("Invalid user email address");
        return;
      }

      // Validate website URL
      if (
        setupData.companyInfo.website &&
        setupData.companyInfo.website.trim()
      ) {
        try {
          new URL(setupData.companyInfo.website);
        } catch {
          toast.error(
            "Please enter a valid website URL (include http:// or https://)"
          );
          return;
        }
      }

      // proceed to create workspace
      try {
        setIsLoading(true);

        // Prepare workspace data
        const workspaceData = {
          name: setupData.companyInfo.name,
          description: setupData.companyInfo.description,
          industry: setupData.companyInfo.industry,
          address: setupData.companyInfo.address,
          phone: setupData.companyInfo.phone,
          email: user?.email || "", // Always use user's email
          website: setupData.companyInfo.website,
        };

        // Call createWorkspace API
        const response = await createWorkspace(workspaceData);

        setWorkspaceId(response.data.id);

        toast.success("Workspace created successfully!");

        // Continue to next step
        if (currentStep < totalSteps) {
          setCurrentStep(currentStep + 1);
        } else {
          handleFinishSetup();
        }
      } catch (error) {
        toast.error(error?.message || "Failed to create workspace");
      } finally {
        setIsLoading(false);
      }
    } else if (currentStep === 2) {
      try {
        setIsLoading(true);
        console.log("storeroom name", setupData.storeroom.storeroomName);
        const response = await createStoreroom(
          setupData.storeroom.storeroomName,
          workspaceId
        );
        console.log(response);
        toast.success("Storeroom created successfully!");
        setCurrentStep(currentStep + 1);
      } catch (error) {
        toast.error(error?.message || "Failed to create storeroom");
      } finally {
        setIsLoading(false);
      }
    } else {
      // For other steps, just proceed normally
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        handleFinishSetup();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinishSetup = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to save onboarding data
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Save setup data using Zustand
      setOnboardingData(setupData);
      setOnboarded();

      // Award bonus points for completing onboarding
      const bonusPoints = 300;
      setBonusPoints(bonusPoints);

      // Update user data to mark as onboarded
      const currentUser = useUserStore.getState().user;
      if (currentUser) {
        setUser({ ...currentUser, isOnboarded: true });
      }

      // ✅ Show toast
      toast.success(`Onboarding completed!`);

      // Redirect to dashboard with success
      router.push("/dashboard?onboarding=completed");
    } catch (error) {
      console.error("Onboarding setup failed:", error);
      toast.error("Onboarding setup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-2">
              <h2 className="text-2xl font-bold text-charcoal mb-4">
                Company Information
              </h2>
              <p className="text-secondary-gray">Set up your company details</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    value={setupData.companyInfo.name}
                    onChange={(e) =>
                      handleChange("companyInfo", "name", e.target.value)
                    }
                    className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                    placeholder="Enter company name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Industry
                  </label>
                  <select
                    value={setupData.companyInfo.industry}
                    onChange={(e) =>
                      handleChange("companyInfo", "industry", e.target.value)
                    }
                    className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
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
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Description
                </label>
                <textarea
                  value={setupData.companyInfo.description || ""}
                  onChange={(e) =>
                    handleChange("companyInfo", "description", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                  rows="3"
                  placeholder="Describe your company..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={setupData.companyInfo.email || ""}
                    readOnly
                    disabled
                    className="w-full px-4 py-3 border border-light-gray rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    placeholder="user@example.com"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Email is automatically set from your account
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={setupData.companyInfo.phone || ""}
                    onChange={(e) =>
                      handleChange("companyInfo", "phone", e.target.value)
                    }
                    className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Address
                </label>
                <input
                  type="text"
                  value={setupData.companyInfo.address}
                  onChange={(e) =>
                    handleChange("companyInfo", "address", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                  placeholder="123 Main St, City, State, ZIP"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Website
                </label>
                <input
                  type="url"
                  value={setupData.companyInfo.website}
                  onChange={(e) =>
                    handleChange("companyInfo", "website", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                  placeholder="https://www.company.com"
                  required
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-charcoal mb-20">
                Choose Your Storeroom
              </h2>
              <p className="text-secondary-gray">
                Select your primary working location
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-charcoal">
                Available Storerooms
              </h3>
              {availableStorerooms.map((storeroom) => (
                <div
                  key={storeroom.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    setupData.storeroom.defaultStoreroom === storeroom.id
                      ? "border-primary-blue bg-primary-blue/5"
                      : "border-light-gray hover:border-primary-blue/50"
                  }`}
                  onClick={() => {
                    handleChange("storeroom", "defaultStoreroom", storeroom.id);
                    handleChange("storeroom", "storeroomName", storeroom.name);
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-charcoal">
                        {storeroom.name}
                      </h4>
                      {/* <p className="text-secondary-gray text-sm">
                        {storeroom.location}
                      </p> */}
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        setupData.storeroom.defaultStoreroom === storeroom.id
                          ? "border-primary-blue bg-primary-blue"
                          : "border-light-gray"
                      }`}
                    >
                      {setupData.storeroom.defaultStoreroom ===
                        storeroom.id && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={setupData.storeroom.createNew}
                  onChange={(e) => {
                    handleChange("storeroom", "createNew", e.target.checked);
                    handleChange("storeroom", "storeroomName", "");
                    handleChange("storeroom", "defaultStoreroom", "");
                  }}
                  className="h-4 w-4 text-primary-blue focus:ring-primary-blue border-light-gray rounded"
                />
                <label className="text-sm font-medium text-charcoal">
                  Create a new storeroom
                </label>
              </div>

              {setupData.storeroom.createNew && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Storeroom Name
                    </label>
                    <input
                      type="text"
                      value={setupData.storeroom.storeroomName}
                      onChange={(e) =>
                        handleChange(
                          "storeroom",
                          "storeroomName",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                      placeholder="New storeroom name"
                    />
                  </div>
                  <div>
                    {/* <label className="block text-sm font-medium text-charcoal mb-2">
                      Location
                    </label> */}
                    {/* <input
                      type="text"
                      value={setupData.storeroom.location}
                      onChange={(e) =>
                        handleChange("storeroom", "location", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none text-gray-800 focus:ring-2 focus:ring-primary-blue"
                      placeholder="Building, floor, room"
                    /> */}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-charcoal mb-2">
                Customize Your Experience
              </h2>
              <p className="text-secondary-gray">
                Set up your preferences and quick actions
              </p>
            </div>

            <div className="space-y-6">
              {/* Notifications */}
              <div>
                <h3 className="font-semibold text-charcoal mb-4">
                  Notification Preferences
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-charcoal">Low Stock Alerts</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={setupData.preferences.notifications.lowStock}
                        onChange={(e) =>
                          handleNestedChange(
                            "preferences",
                            "notifications",
                            "lowStock",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className='w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-blue'></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-charcoal">Email Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={setupData.preferences.notifications.email}
                        onChange={(e) =>
                          handleNestedChange(
                            "preferences",
                            "notifications",
                            "email",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className='w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-blue'></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="font-semibold text-charcoal mb-4">
                  Quick Actions (Select 3-4)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {quickActionOptions.map((action) => (
                    <div
                      key={action.id}
                      className={`p-3 border-2 rounded-lg cursor-pointer transition-all text-center ${
                        setupData.preferences.quickActions.includes(action.id)
                          ? "border-primary-blue bg-primary-blue/5"
                          : "border-light-gray hover:border-primary-blue/50"
                      }`}
                      onClick={() => {
                        const isSelected =
                          setupData.preferences.quickActions.includes(
                            action.id
                          );
                        const currentActions =
                          setupData.preferences.quickActions;

                        if (isSelected) {
                          handleArrayChange(
                            "preferences",
                            "quickActions",
                            action.id,
                            false
                          );
                        } else if (currentActions.length < 4) {
                          handleArrayChange(
                            "preferences",
                            "quickActions",
                            action.id,
                            true
                          );
                        }
                      }}
                    >
                      <div className="text-2xl mb-2">{action.icon}</div>
                      <h4 className="font-medium text-sm text-charcoal">
                        {action.name}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dashboard Widgets */}
              <div>
                <h3 className="font-semibold text-charcoal mb-4">
                  Dashboard Widgets
                </h3>
                <div className="space-y-2">
                  {availableWidgets.slice(0, 4).map((widget) => (
                    <div
                      key={widget.id}
                      className="flex items-center justify-between p-3 border border-light-gray rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-charcoal">
                          {widget.name}
                        </h4>
                        <p className="text-sm text-secondary-gray">
                          {widget.description}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={setupData.preferences.dashboardWidgets.includes(
                          widget.id
                        )}
                        onChange={(e) =>
                          handleArrayChange(
                            "preferences",
                            "dashboardWidgets",
                            widget.id,
                            e.target.checked
                          )
                        }
                        className="h-4 w-4 text-primary-blue focus:ring-primary-blue border-light-gray rounded"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-success-light border border-success/30 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <span className="text-success">🎉</span>
                <div>
                  <p className="text-success-dark font-medium">Almost there!</p>
                  <p className="text-success-dark text-sm">
                    Complete setup to earn 300 bonus points and access your
                    dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-page rounded-tl-lg flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mt-16">
          {renderStepContent()}

          {/* Navigation Buttons */}
          <div className="grid grid-cols-3 mt-8 pt-6 border-t border-light-gray">
            <div className="flex justify-start">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-6 py-3 border border-light-gray text-secondary-gray hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                Previous
              </button>
            </div>

            <div className="flex justify-end col-span-2">
              <button
                type="button"
                onClick={nextStep}
                disabled={
                  isLoading ||
                  (currentStep === 1 && !setupData.companyInfo.name.trim())
                }
                className="px-9 py-3 bg-primary-blue hover:bg-secondary-blue disabled:bg-secondary-gray text-white font-semibold rounded-lg transition-colors duration-200"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Setting up...</span>
                  </div>
                ) : currentStep === totalSteps ? (
                  "Complete Setup"
                ) : (
                  "Next"
                )}
              </button>
            </div>

            <div></div>
          </div>
        </div>

        {/* Skip Option */}
        {/* <div className="text-center mt-6">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-white/80 hover:text-white text-sm underline"
          >
            Skip setup for now
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default OnboardingWizard;
