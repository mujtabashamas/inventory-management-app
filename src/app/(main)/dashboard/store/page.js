"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import useUserStore from "@/store/userStore";
import {
  getStoreroomById,
  createStoreroom,
  updateStoreroom,
  deleteStoreroom,
  getStoreroomsByWorkspace
} from "@/lib/api-clients/storeroom";
import { toast } from "react-hot-toast";


export default function StorePage() {


  const { user, isInitialized, isLoading, initializeAuth } = useUserStore();
  console.log("user in store page", user, isInitialized, isLoading);
  const router = useRouter();


  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stores, setStores] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    workspaceId: ''
  });

  // Mock store data - replace with real data later
  const generateStoreData = (count) => {
    return Array.from({ length: count }, (_, index) => ({
      id: index + 1,
      name: `St${index + 1}`,
      type: ["Warehouse", "Retail", "Distribution", "Storage"][index % 4],
      location: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"][index % 5],
      capacity: `${Math.floor(Math.random() * 1000) + 100} items`,
      status: ["Active", "Inactive", "Maintenance"][index % 3],
      manager: `Manager ${index + 1}`,
      lastUpdated: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toLocaleDateString()
    }));
  };

  const allStores = generateStoreData(50); // Generate 50 stores for demo
  
  // Filter and search logic
  const filteredStores = allStores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || store.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  // Pagination logic
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredStores.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentStores = filteredStores.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleProfileImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };


  const handleAddStore = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error("Store name is required");
      return;
    }
    
    setLoading(true);
    try {
      const storeData = {
        name: formData.name.trim(),
        description: formData.description?.trim() || null,
        location: formData.location?.trim() || null,
        workspaceId: user.workspaces[0].id
        // user.workspace[0].id
      };
      
      const response = await createStoreroom(storeData);
      toast.success("Store added successfully!");
      setShowAddModal(false);
      setFormData({ name: '', description: '', location: ''});
      // Refresh the stores list if you implement real data fetching
    } catch (error) {
      console.error("Error adding store:", error);
      toast.error(error.message || "Failed to add store. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStore = async (storeId, updatedData) => {
    setLoading(true);
    try {
      const response = await updateStoreroom(storeId, updatedData);
      toast.success("Store updated successfully!");
      
      // Refresh the stores list if you implement real data fetching
    } catch (error) {
      console.error("Error updating store:", error);
      toast.error(error.message || "Failed to update store. Please try again.");
    } finally {
      response.data && setFormData({ ...formData, ...response.data });
      setLoading(false);
    }
  };


  const handleDeleteStore = async (storeId, storeName) => {
    if (!confirm(`Are you sure you want to delete store "${storeName}"? This action cannot be undone.`)) {
      return;
    }
    
    setLoading(true);
    try {
      await deleteStoreroom(storeId);
      toast.success("Store deleted successfully!");
      // Refresh the stores list if you implement real data fetching
    } catch (error) {
      console.error("Error deleting store:", error);
      toast.error(error.message || "Failed to delete store. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetStoreById = async (storeId) => {
    setLoading(true);
    try {
      const response = await getStoreroomById(storeId);
      return response.data.storeroom;
    } catch (error) {
      console.error("Error fetching store:", error);
      toast.error(error.message || "Failed to fetch store. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // const fetchStoresByWorkspace = async (workspaceId) => {
  //   setLoading(true);
  //   try {
  //     const response = await getStoreroomsByWorkspace(workspaceId);
  //     setStores(response.data || []);
  //   } catch (error) {
  //     console.error("Error fetching stores:", error);
  //     toast.error(error.message || "Failed to fetch stores. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleEditStore = async (store) => {
    // For now, we'll show an alert. You can implement edit modal later
    const newName = prompt('Enter new store name:', store.name);
    if (newName && newName.trim() !== store.name) {
      await handleUpdateStore(store.id, { name: newName.trim() });
    }
  };

  const handleViewDetails = async (store) => {
    const storeDetails = await handleGetStoreById(store.id);
    if (storeDetails) {
      alert(`Store Details:\nName: ${storeDetails.name}\nDescription: ${storeDetails.description || 'N/A'}\nLocation: ${storeDetails.location || 'N/A'}`);
    }
  };

  const triggerFileUpload = () => {
    document.getElementById('profileImageInput').click();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200";
      case "Inactive":
        return "bg-red-100 text-red-800 border-red-200";
      case "Maintenance":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-page relative">
      {/* Background Banner */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 via-teal-accent/5 to-safety-yellow/10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-teal-accent/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-primary-blue/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Header Section */}
      <div className="bg-white border-b border-light-gray sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            {/* Profile Section with Edit Button */}
            <div className="flex items-center ">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-blue to-teal-accent rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  )}
                </div>
                <button 
                  onClick={triggerFileUpload}
                  className="absolute -bottom-1 -right-1 w-6 h-6 bg-safety-yellow rounded-full flex items-center justify-center shadow-md hover:bg-yellow-400 transition-colors cursor-pointer"
                >
                  <svg className="w-3 h-3 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <input 
                  id="profileImageInput"
                  type="file" 
                  accept="image/*" 
                  onChange={handleProfileImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Page Title - Center Left */}
            <div className="flex items-center space-x-4 flex-1 justify-center mr-110">
              <div className="p-3 bg-primary-blue rounded-xl shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-charcoal">
                  Store
                </h1>
                <p className="text-secondary-gray mt-1">Manage your store locations and inventory</p>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-secondary-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search stores..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-72 pl-12 pr-4 py-3 bg-white border border-light-gray rounded-xl focus:ring-2 focus:ring-teal-accent focus:border-transparent shadow-sm text-charcoal placeholder-secondary-gray transition-all duration-200"
                />
              </div>

              {/* Filter Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                  className="flex items-center space-x-2 px-4 py-3 bg-white border border-light-gray rounded-xl hover:bg-light-gray transition-all duration-200 shadow-sm"
                >
                  <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
                  </svg>
                  <span className="text-charcoal font-medium">Filter</span>
                  <svg className={`w-4 h-4 text-secondary-gray transition-transform ${showFilterDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showFilterDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-light-gray z-50">
                    <div className="py-2">
                      {["All", "Warehouse", "Retail", "Distribution", "Storage"].map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setFilterType(type.toLowerCase());
                            setShowFilterDropdown(false);
                            setCurrentPage(1);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-light-gray transition-colors ${
                            filterType === type.toLowerCase() ? 'bg-light-gray text-teal-accent font-medium' : 'text-charcoal'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Add Button */}
              <button
                onClick={ () => setShowAddModal(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-primary-blue text-white rounded-xl hover:bg-secondary-blue transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="font-semibold">Add Store</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Store Cards Grid */}
      <div className="px-6 py-8 relative z-10">
        {currentStores.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentStores.map((store, index) => (
              <div
                key={store.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 overflow-hidden"
              >
                {/* Card Header */}
                <div className="relative">
                  <div className="h-32 bg-primary-blue relative overflow-hidden">
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white">{store.name}</h3>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(store.status)}`}>
                        {store.status}
                      </span>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/10 rounded-full"></div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Store Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-secondary-gray font-medium">Type</p>
                        <p className="text-charcoal font-semibold">{store.type}</p>
                      </div>
                      <div>
                        <p className="text-sm text-secondary-gray font-medium">Location</p>
                        <p className="text-charcoal font-semibold">{store.location}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-secondary-gray font-medium">Capacity</p>
                        <p className="text-charcoal font-semibold">{store.capacity}</p>
                      </div>
                      <div>
                        <p className="text-sm text-secondary-gray font-medium">Manager</p>
                        <p className="text-charcoal font-semibold">{store.manager}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-light-gray">
                      <p className="text-xs text-secondary-gray">Last updated: {store.lastUpdated}</p>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex space-x-2">
                    <button 
                      onClick={() => handleViewDetails(store)}
                      disabled={loading}
                      className="flex-1 bg-primary-blue text-white py-2 px-4 rounded-lg hover:bg-secondary-blue transition-all duration-200 font-medium disabled:opacity-50"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => handleEditStore(store)}
                      disabled={loading}
                      className="px-4 py-2 border border-light-gray text-charcoal rounded-lg hover:bg-light-gray transition-colors disabled:opacity-50"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteStore(store.id, store.name)}
                      disabled={loading}
                      className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 disabled:opacity-50"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-light-gray rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-secondary-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-charcoal mb-2">No stores found</h3>
            <p className="text-secondary-gray mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setFilterType("all");
                setCurrentPage(1);
              }}
              className="bg-primary-blue text-white px-6 py-2 rounded-lg hover:bg-secondary-blue transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center">
            <div className="flex items-center space-x-2 bg-white rounded-xl shadow-lg border border-gray-200 p-2">
              {/* Previous Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-all ${
                  currentPage === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Page Numbers */}
              {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1;
                const isCurrentPage = page === currentPage;
                
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      isCurrentPage
                        ? 'bg-primary-blue text-white shadow-md'
                        : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              {/* Next Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-all ${
                  currentPage === totalPages
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Store Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Add New Store</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleAddStore} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Store Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border text-black border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Enter store name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 text-black rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Enter store description"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-black focus:border-transparent"
                    placeholder="Enter location"
                  />
                </div>

                {/* <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Workspace ID</label>
                  <input
                    type="text"
                    value={formData.workspaceId}
                    onChange={(e) => setFormData(prev => ({ ...prev, workspaceId: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-black focus:border-transparent"
                    placeholder="Enter workspace ID"
                  />
                </div> */}

                <div className="flex space-x-3 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setFormData({ name: '', description: '', location: '' });
                    }}
                    disabled={loading}
                    className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !formData.name.trim()}
                    className="flex-1 px-4 py-3 bg-primary-blue text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Adding...' : 'Add Store'}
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