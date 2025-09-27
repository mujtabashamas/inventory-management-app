"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  getStoreroomById,
  getStoreroomLocations,
} from "@/lib/api-clients/storeroom";
import {
  createLocation,
  updateLocation,
  deleteLocation,
} from "@/lib/api-clients/location";
import {
  FaPlus,
  FaChevronDown,
  FaChevronRight,
  FaSearch,
  FaFilter,
} from "react-icons/fa";

export default function StoreroomPage() {
  const { id } = useParams();
  const [storeroom, setStoreroom] = useState(null);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingLoc, setEditingLoc] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    type: "",
  });

  // Collapse state for locations
  const [expandedLocations, setExpandedLocations] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const [storeroomRes, locationsRes] = await Promise.all([
        getStoreroomById(id),
        getStoreroomLocations(id, {
          page: 1,
          limit: 50,
          search: searchTerm,
          type: typeFilter,
        }),
      ]);

      if (storeroomRes?.data) setStoreroom(storeroomRes.data);

      if (locationsRes?.data?.locations) {
        setLocations(locationsRes.data.locations);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch storeroom details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  useEffect(() => {
    // Debounced search
    const timeoutId = setTimeout(() => {
      if (id) fetchData();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, typeFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingLoc) {
        await updateLocation(editingLoc.id, formData);
        toast.success("Location updated successfully");
      } else {
        await createLocation(id, formData);
        toast.success("New location created");
      }
      setShowForm(false);
      setFormData({ name: "", description: "", image: "", type: "" });
      setEditingLoc(null);
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error("Action failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (locId) => {
    if (!confirm("Are you sure you want to remove this location?")) return;
    try {
      await deleteLocation(locId);
      toast.success("Location deleted");
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  const handleLocationImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleLocation = (locId) => {
    const newExpanded = new Set(expandedLocations);
    if (newExpanded.has(locId)) {
      newExpanded.delete(locId);
    } else {
      newExpanded.add(locId);
    }
    setExpandedLocations(newExpanded);
  };

  const getTypeStyles = (type) => {
    const styles = {
      shelf: {
        bg: "bg-blue-50 border-blue-200",
        headerBg: "bg-blue-100 border-blue-300",
        text: "text-blue-800",
        badge: "bg-blue-200 text-blue-800",
      },
      drawer: {
        bg: "bg-green-50 border-green-200",
        headerBg: "bg-green-100 border-green-300",
        text: "text-green-800",
        badge: "bg-green-200 text-green-800",
      },
      bin: {
        bg: "bg-orange-50 border-orange-200",
        headerBg: "bg-orange-100 border-orange-300",
        text: "text-orange-800",
        badge: "bg-orange-200 text-orange-800",
      },
    };
    return (
      styles[type] || {
        bg: "bg-gray-50 border-gray-200",
        headerBg: "bg-gray-100 border-gray-300",
        text: "text-gray-800",
        badge: "bg-gray-200 text-gray-800",
      }
    );
  };

  const getTypeDisplayName = (type) => {
    const names = {
      shelf: "Shelf",
      drawer: "Drawer",
      bin: "Bin",
    };
    return names[type] || "Unknown";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary-blue/20 border-t-primary-blue rounded-full animate-spin"></div>
          <div className="text-center">
            <p className="text-lg font-semibold text-charcoal">
              Loading Storeroom...
            </p>
            <p className="text-secondary-gray">Preparing your inventory</p>
          </div>
        </div>
      </div>
    );
  }

  if (!storeroom) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">📦</span>
          </div>
          <h3 className="text-2xl font-bold text-red-600 mb-2">
            Storeroom Not Found
          </h3>
          <p className="text-secondary-gray">
            This storeroom doesn't exist. Please check the storeroom ID and try
            again.
          </p>
        </div>
      </div>
    );
  }

  const filteredLocations = locations.filter((loc) => {
    const matchesSearch =
      loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || loc.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 w-full px-4 sm:px-6 lg:px-8 py-6">
      {/* Enhanced Banner */}
      <div className="relative h-64 rounded-3xl overflow-hidden shadow-lg mb-8 border-2 border-white/20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              storeroom.image || "/storeroom-bg-light.jpg"
            })`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 backdrop-blur-[1px]"></div>

        <div className="relative h-full flex items-end p-8">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl border-4 border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-2xl">
                <img
                  src={storeroom.icon || "/storeroom-icon-light.png"}
                  alt="Storeroom Icon"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-blue rounded-full border-4 border-white flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {locations.length}
                </span>
              </div>
            </div>

            <div className="text-white">
              <h1 className="text-3xl font-bold mb-2 drop-shadow-lg">
                {storeroom.name}
              </h1>
              <p className="text-white/90 max-w-2xl drop-shadow">
                {storeroom.description || "Inventory management system"}
              </p>
              <div className="flex gap-4 mt-3">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                  {locations.length} Locations
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-charcoal mb-2">
              Location Inventory
            </h2>
            <p className="text-secondary-gray">
              Manage your storage locations and their contents
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-64">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            >
              <option value="">All Types</option>
              <option value="shelf">Shelf</option>
              <option value="drawer">Drawer</option>
              <option value="bin">Bin</option>
            </select>

            <button
              onClick={() => {
                setShowForm(true);
                setFormData({ name: "", description: "", image: "", type: "" });
                setEditingLoc(null);
              }}
              className="flex items-center px-6 py-3 bg-primary-blue text-white font-semibold rounded-xl hover:bg-secondary-blue transition-all duration-200"
            >
              <FaPlus className="mr-2" /> Add Location
            </button>
          </div>
        </div>

        {/* Filter Tags */}
        {(searchTerm || typeFilter) && (
          <div className="flex flex-wrap gap-2 mt-4">
            {searchTerm && (
              <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm("")}
                  className="ml-2 hover:text-blue-600"
                >
                  ×
                </button>
              </span>
            )}
            {typeFilter && (
              <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Type: {getTypeDisplayName(typeFilter)}
                <button
                  onClick={() => setTypeFilter("")}
                  className="ml-2 hover:text-green-600"
                >
                  ×
                </button>
              </span>
            )}
            {(searchTerm || typeFilter) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setTypeFilter("");
                }}
                className="text-sm text-gray-600 hover:text-gray-800 underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredLocations.length > 0 ? (
          filteredLocations.map((loc) => {
            const typeStyles = getTypeStyles(loc.type);

            return (
              <div
                key={loc.id}
                className={`rounded-2xl shadow-lg border overflow-hidden transition transform hover:scale-[1.02] hover:shadow-xl flex flex-col h-[35rem] ${typeStyles.bg}`}
              >
                {/* Image or placeholder */}
                <div className="h-[20rem] w-full border-b flex items-center justify-center overflow-hidden">
                  {loc.image ? (
                    <img
                      src={loc.image}
                      alt={loc.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <img
                        src="/location-placeholder.png"
                        alt="Placeholder"
                        className="w-16 h-16 opacity-40"
                      />
                      <span className="text-xs mt-2">No Image</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col">
                  {/* Type Badge */}

                  <div className="flex items-center justify-between gap-4 text-xl font-bold text-gray-900 mb-2">
                    {loc.name}{" "}
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold inline-block mb-3 ${typeStyles.badge}`}
                    >
                      {getTypeDisplayName(loc.type)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {loc.description || "No description provided"}
                  </p>

                  <p className="text-base font-semibold text-gray-800 mt-auto">
                    📦 {loc.items?.length || 0} items
                  </p>
                </div>

                {/* Footer Actions */}
                {/* Footer Actions */}
                <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        // navigate to location details page
                        window.open(`/dashboard/location/${loc.id}`, "_blank");
                      }}
                      className="text-blue-600 hover:underline text-sm font-medium"
                    >
                      👁️ See Location
                    </button>

                    <button
                      onClick={() => {
                        setEditingLoc(loc);
                        setFormData({
                          name: loc.name,
                          description: loc.description || "",
                          image: loc.image || "",
                          type: loc.type || "",
                        });
                        setShowForm(true);
                      }}
                      className="text-primary-blue hover:underline text-sm font-medium"
                    >
                      ✏️ Edit
                    </button>

                    <button
                      onClick={() => handleDelete(loc.id)}
                      className="text-red-600 hover:underline text-sm font-medium"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center py-12 bg-white rounded-xl shadow">
            <h3 className="text-lg font-semibold text-charcoal mb-2">
              No Locations Found
            </h3>
            <p className="text-gray-600">
              {searchTerm || typeFilter
                ? "Try adjusting your search filters"
                : "Get started by creating your first location"}
            </p>
          </div>
        )}
      </div>

      {/* Enhanced Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingLoc ? "Edit Location" : "Add New Location"}
                </h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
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

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    placeholder="Enter location name"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    placeholder="Enter location description"
                    rows={3}
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, type: e.target.value }))
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="shelf">Shelf</option>
                    <option value="drawer">Drawer</option>
                    <option value="bin">Bin</option>
                  </select>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location Image
                  </label>
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLocationImageUpload}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-blue/10 file:text-primary-blue hover:file:bg-primary-blue/20 transition-all"
                    />
                    {formData.image && (
                      <div className="mt-3 p-4 bg-green-50 rounded-xl border border-green-200">
                        <p className="text-sm text-green-700 font-medium mb-2">
                          Image uploaded successfully
                        </p>
                        <img
                          src={formData.image}
                          alt="Location preview"
                          className="w-full h-24 object-cover rounded-lg border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, image: "" }))
                          }
                          className="mt-2 text-sm text-red-600 hover:text-red-800 font-medium"
                        >
                          Remove image
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setFormData({
                        name: "",
                        description: "",
                        image: "",
                        type: "",
                      });
                      setEditingLoc(null);
                    }}
                    disabled={submitting}
                    className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all font-semibold disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={
                      submitting || !formData.name.trim() || !formData.type
                    }
                    className="flex-1 px-4 py-3 bg-primary-blue text-white rounded-xl hover:bg-secondary-blue transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting
                      ? "Saving..."
                      : editingLoc
                      ? "Update Location"
                      : "Create Location"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
