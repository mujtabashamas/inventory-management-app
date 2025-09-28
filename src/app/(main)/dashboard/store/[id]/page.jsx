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
  FaSearch,
  FaGamepad,
  FaMapMarkerAlt,
  FaCube,
  FaCoins,
  FaEdit,
  FaTrash,
  FaEye,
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

  const getTypeStyles = (type) => {
    const styles = {
      shelf: {
        bg: "bg-blue-50 border-blue-200",
        headerBg: "bg-blue-100 border-blue-300",
        text: "text-blue-800",
        badge: "bg-blue-500 text-white",
        icon: "📚",
      },
      drawer: {
        bg: "bg-green-50 border-green-200",
        headerBg: "bg-green-100 border-green-300",
        text: "text-green-800",
        badge: "bg-green-500 text-white",
        icon: "🗄️",
      },
      bin: {
        bg: "bg-orange-50 border-orange-200",
        headerBg: "bg-orange-100 border-orange-300",
        text: "text-orange-800",
        badge: "bg-orange-500 text-white",
        icon: "🧺",
      },
    };
    return (
      styles[type] || {
        bg: "bg-gray-50 border-gray-200",
        headerBg: "bg-gray-100 border-gray-300",
        text: "text-gray-800",
        badge: "bg-gray-500 text-white",
        icon: "📍",
      }
    );
  };

  const getTypeDisplayName = (type) => {
    const names = {
      shelf: "Shelf",
      drawer: "Drawer",
      bin: "Bin",
    };
    return names[type] || "Location";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-bold text-xl text-charcoal">
            Loading Storeroom...
          </p>
        </div>
      </div>
    );
  }

  if (!storeroom) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <p className="text-red-600 font-semibold text-lg">
          Storeroom not found
        </p>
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

  const totalItems = locations.reduce(
    (total, loc) => total + (loc.items?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 relative">
      {/* Gaming UI Elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-blue via-teal-accent to-safety-yellow"></div>

      {/* Header Section */}
      <div className="relative pt-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Storeroom Header Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8 relative overflow-hidden">
            {/* Background Image */}
            {storeroom.image && (
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{ backgroundImage: `url(${storeroom.image})` }}
              ></div>
            )}

            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-l from-primary-blue/5 to-transparent rounded-full -translate-y-32 translate-x-32"></div>

            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-6">
                  {/* Storeroom Icon */}
                  <div className="p-4 bg-primary-blue rounded-2xl shadow-lg">
                    {storeroom.icon ? (
                      <img
                        src={storeroom.icon}
                        alt={`${storeroom.name} icon`}
                        className="w-12 h-12 object-cover"
                      />
                    ) : (
                      <FaGamepad className="text-3xl text-white" />
                    )}
                  </div>

                  {/* Storeroom Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <h1 className="text-4xl font-bold text-charcoal">
                        {storeroom.name}
                      </h1>
                      <span className="px-3 py-1 bg-teal-accent/10 text-teal-accent text-sm font-medium rounded-full border border-teal-accent/20">
                        {storeroom.type || "Storage"}
                      </span>
                    </div>

                    <p className="text-secondary-gray text-lg mb-6 max-w-2xl">
                      {storeroom.description ||
                        "Your central storage hub for all inventory locations"}
                    </p>

                    {/* Quick Stats */}
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-blue">
                          {locations.length}
                        </div>
                        <div className="text-sm text-secondary-gray">
                          Locations
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-teal-accent">
                          {totalItems}
                        </div>
                        <div className="text-sm text-secondary-gray">
                          Total Items
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-safety-yellow">
                          {Math.round(totalItems / (locations.length || 1))}
                        </div>
                        <div className="text-sm text-secondary-gray">
                          Avg per Location
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Storeroom Image Preview */}
                {storeroom.image && (
                  <div className="hidden lg:block">
                    <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                      <img
                        src={storeroom.image}
                        alt={storeroom.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search Bar */}
              <div className="flex-1 w-full lg:w-auto">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-gray" />
                  <input
                    type="text"
                    placeholder="Search locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal placeholder-secondary-gray focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-4">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                >
                  <option value="">All Types</option>
                  <option value="shelf">📚 Shelf</option>
                  <option value="drawer">🗄️ Drawer</option>
                  <option value="bin">🧺 Bin</option>
                </select>

                <button
                  onClick={() => {
                    setShowForm(true);
                    setFormData({
                      name: "",
                      description: "",
                      image: "",
                      type: "",
                    });
                    setEditingLoc(null);
                  }}
                  className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary-blue to-teal-accent text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                >
                  <FaPlus className="text-lg" />
                  <span>Add Location</span>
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
        </div>
      </div>

      {/* Locations Grid */}
      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          {filteredLocations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredLocations.map((loc) => {
                const typeStyles = getTypeStyles(loc.type);
                const itemCount = loc.items?.length || 0;

                return (
                  <div
                    key={loc.id}
                    className={`group rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col border ${typeStyles.headerBg}`}
                  >
                    {/* Location Image/Icon */}
                    <div className="relative h-48 bg-gradient-to-br from-light-gray to-gray-100 flex items-center justify-center overflow-hidden">
                      {loc.image ? (
                        <img
                          src={loc.image}
                          alt={loc.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="text-6xl text-gray-400">
                          {typeStyles.icon}
                        </div>
                      )}

                      {/* Type Badge */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`px-3 py-1 ${typeStyles.badge} text-xs font-bold rounded-full shadow-lg`}
                        >
                          {getTypeDisplayName(loc.type)}
                        </span>
                      </div>

                      {/* Quick Actions → Always visible */}
                      <div className="absolute top-10 right-3 flex flex-col space-y-2">
                        <button
                          onClick={() =>
                            window.open(
                              `/dashboard/location/${loc.id}`,
                              "_blank"
                            )
                          }
                          className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary-blue hover:bg-primary-blue hover:text-white transition-colors"
                          title="View Location"
                        >
                          <FaEye className="text-sm" />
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
                          className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-teal-accent hover:bg-teal-accent hover:text-white transition-colors"
                          title="Edit Location"
                        >
                          <FaEdit className="text-sm" />
                        </button>
                        <button
                          onClick={() => handleDelete(loc.id)}
                          className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                          title="Delete Location"
                        >
                          <FaTrash className="text-sm" />
                        </button>
                      </div>
                    </div>

                    {/* Location Info (kept white for readability) */}
                    <div
                      className={`p-6 flex-1 flex flex-col rounded-b-2xl ${typeStyles.headerBg}`}
                    >
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-charcoal mb-2 line-clamp-1">
                          {loc.name}
                        </h3>
                        <p className="text-secondary-gray text-sm line-clamp-2">
                          {loc.description || "No description available"}
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="mt-auto pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-1 text-charcoal">
                            <FaCube className="text-primary-blue" />
                            <span className="font-bold">{itemCount}</span>
                            <span className="text-secondary-gray">items</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-secondary-gray">
                              Created:{" "}
                              {new Date(loc.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-16 text-center">
              <div className="w-24 h-24 bg-light-gray rounded-full flex items-center justify-center mx-auto mb-6">
                <FaMapMarkerAlt className="text-4xl text-secondary-gray" />
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-3">
                No Locations Found
              </h3>
              <p className="text-secondary-gray mb-6 max-w-md mx-auto">
                {searchTerm || typeFilter
                  ? "No locations match your search criteria. Try adjusting your filters."
                  : "This storeroom is empty. Start by creating your first location!"}
              </p>
              {!(searchTerm || typeFilter) && (
                <button
                  onClick={() => setShowForm(true)}
                  className="px-8 py-3 bg-gradient-to-r from-primary-blue to-teal-accent text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                >
                  Create First Location
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Location Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-charcoal">
                  {editingLoc ? "Edit Location" : "Add New Location"}
                </h2>
                <button
                  onClick={() => setShowForm(false)}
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

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Location Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    placeholder="Enter location name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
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
                    className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    placeholder="Enter location description"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Location Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, type: e.target.value }))
                    }
                    className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="shelf">📚 Shelf</option>
                    <option value="drawer">🗄️ Drawer</option>
                    <option value="bin">🧺 Bin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Location Image
                  </label>
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLocationImageUpload}
                      className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-blue file:text-white hover:file:bg-secondary-blue"
                    />
                    {formData.image && (
                      <div className="mt-3">
                        <p className="text-sm text-green-600 mb-2">
                          ✓ Image uploaded successfully
                        </p>
                        <img
                          src={formData.image}
                          alt="Location preview"
                          className="w-full h-20 object-cover rounded-lg border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, image: "" }))
                          }
                          className="mt-2 text-xs text-red-600 hover:text-red-800"
                        >
                          Remove image
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex space-x-3 pt-6">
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
                    className="flex-1 px-4 py-3 bg-light-gray text-charcoal rounded-xl hover:bg-gray-200 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={
                      submitting || !formData.name.trim() || !formData.type
                    }
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-blue to-teal-accent text-white rounded-xl hover:shadow-lg transition-all font-medium disabled:opacity-50"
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
