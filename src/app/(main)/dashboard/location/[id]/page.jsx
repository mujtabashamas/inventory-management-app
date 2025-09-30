"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  getLocationById,
  getItemsByLocationId,
} from "@/lib/api-clients/location";
import { createItem, updateItem, deleteItem } from "@/lib/api-clients/items";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaGamepad,
  FaCube,
  FaCoins,
} from "react-icons/fa";
import {
  createItemFromScraper,
  createItemFromAI,
} from "@/lib/api-clients/items";

export default function LocationItemsPage() {
  const { id: locationId } = useParams();
  const [items, setItems] = useState([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [brandFilter, setBrandFilter] = useState("");

  // CRUD modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState("manual"); // "manual" | "scraper" | "ai"

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [previewMode, setPreviewMode] = useState(false); // if true → show editable preview

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    brand: "",
    quantity: "",
    unit: "",
    price: "",
    currency: "",
    image: "",
    url: "",
    descriptionPrompt: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [locRes, itemsRes] = await Promise.all([
        getLocationById(locationId),
        getItemsByLocationId(locationId, {
          page: 1,
          limit: 50,
          search: searchTerm,
          category: categoryFilter,
          brand: brandFilter,
        }),
      ]);
      if (locRes?.data) setLocation(locRes.data);
      if (itemsRes?.data?.items) setItems(itemsRes.data.items);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch location or items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (locationId) fetchData();
  }, [locationId]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (locationId) fetchData();
    }, 300);
    return () => clearTimeout(timeout);
  }, [searchTerm, categoryFilter, brandFilter]);

  // CRUD Handlers
  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const res = await createItem(locationId, formData);
      toast.success("Item created!");
      setShowAddModal(false);
      setFormData({
        name: "",
        description: "",
        category: "",
        brand: "",
        quantity: "",
        unit: "",
        price: "",
        currency: "",
        image: "",
      });
      res?.data?.item && setItems((prev) => [...prev, res.data.item]);
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add item");
    }
  };

  const handleEditItem = async (e) => {
    e.preventDefault();
    try {
      const res = await updateItem(editingItem.id, formData);
      toast.success("Item updated!");
      setShowEditModal(false);
      setEditingItem(null);
      res?.data?.item &&
        setItems((prev) =>
          prev.map((it) => (it.id === editingItem.id ? res.data.item : it))
        );
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update item");
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      await deleteItem(itemId);
      toast.success("Item deleted!");
      setItems((prev) => prev.filter((it) => it.id !== itemId));
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/") && file.size < 5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = (e) =>
        setFormData((prev) => ({ ...prev, image: e.target.result }));
      reader.readAsDataURL(file);
    } else {
      toast.error("Invalid file (must be image under 5MB)");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">Loading Inventory...</p>
        </div>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <p className="text-red-600 font-semibold text-lg">Location not found</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-page relative"
      style={{
        backgroundImage: location.image
          ? `url(${location.image})`
          : "linear-gradient(to bottom right, #eff6ff, #ffffff, #e0e7ff)",
      }}
    >
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-0"></div>
      <div className="relative z-10">
        {/* Gaming UI Elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-primary-blue"></div>
        {/* Header Section */}
        <div className="relative pt-8 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Location Header Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-l from-primary-blue/5 to-transparent rounded-full -translate-y-32 translate-x-32"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="p-4 bg-primary-blue rounded-2xl shadow-lg">
                      <FaGamepad className="text-3xl text-white" />
                    </div>
                    <div>
                      <h1 className="text-4xl font-bold text-charcoal mb-2">
                        {location.name}
                      </h1>
                      <p className="text-secondary-gray text-lg">
                        {location.description || "Your gaming inventory hub"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-center bg-light-gray rounded-xl px-6 py-3">
                      <div className="text-2xl font-bold text-primary-blue">
                        {items.length}
                      </div>
                      <div className="text-sm text-secondary-gray">Items</div>
                    </div>
                    <div className="text-center bg-light-gray rounded-xl px-6 py-3">
                      <div className="text-2xl font-bold text-teal-accent">
                        {items.reduce(
                          (total, item) =>
                            total + (parseInt(item.quantity) || 0),
                          0
                        )}
                      </div>
                      <div className="text-sm text-secondary-gray">
                        Total Stock
                      </div>
                    </div>
                  </div>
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
                      placeholder="Search items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal placeholder-secondary-gray focus:ring-2 focus:ring-teal-accent focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent transition-all"
                  >
                    <option value="">All Categories</option>
                    <option value="electronics">⚡ Electronics</option>
                    <option value="consumables">🍫 Consumables</option>
                    <option value="weapons">⚔️ Weapons</option>
                    <option value="armor">🛡️ Armor</option>
                    <option value="potions">🧪 Potions</option>
                  </select>

                  <select
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    className="px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent transition-all"
                  >
                    <option value="">All Brands</option>
                    <option value="brandA">🛠️ Epic Gear</option>
                    <option value="brandB">🚀 Legendary Items</option>
                    <option value="brandC">🌟 Mythical Crafts</option>
                  </select>

                  <button
                    onClick={() => {
                      setFormData({
                        name: "",
                        description: "",
                        category: "",
                        brand: "",
                        quantity: "",
                        unit: "",
                        price: "",
                        currency: "",
                        image: "",
                      });
                      setShowAddModal(true);
                    }}
                    className="flex items-center gap-3 px-6 py-3 cursor-pointer bg-primary-blue text-white font-bold rounded-xl shadow-lg hover:bg-secondary-blue hover:shadow-xl hover:scale-105 transition-all duration-200"
                  >
                    <FaPlus className="text-lg" />
                    <span>Add Item</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Items Grid */}
        <div className="px-6 pb-12">
          <div className="max-w-7xl mx-auto">
            {items.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                  >
                    {/* Item Image/Icon */}
                    <div className="relative h-48 bg-gradient-to-br from-light-gray to-gray-100 flex items-center justify-center overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="text-6xl">
                          {item.category === "electronics" && "⚡"}
                          {item.category === "consumables" && "🍫"}
                          {item.category === "weapons" && "⚔️"}
                          {item.category === "armor" && "🛡️"}
                          {item.category === "potions" && "🧪"}
                          {!item.category && "🎮"}
                        </div>
                      )}

                      {/* Rarity Border Effect */}
                      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-blue/20 rounded-2xl transition-colors"></div>

                      {/* Quick Actions Overlay */}
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <button
                          onClick={() => {
                            setEditingItem(item);
                            setFormData(item);
                            setShowEditModal(true);
                          }}
                          className="p-2 rounded-lg bg-primary-blue  text-white hover:text-primary-blue hover:bg-white border border-primary-blue cursor-pointer transition-colors"
                        >
                          <FaEdit className="text-sm" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-2 rounded-lg bg-red-500 cursor-pointer text-white hover:text-red-500 hover:bg-white border border-red-500 transition-colors"
                        >
                          <FaTrash className="text-sm" />
                        </button>
                      </div>
                    </div>

                    {/* Item Info */}
                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-charcoal mb-2 line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-secondary-gray text-sm line-clamp-2">
                          {item.description || "No description available"}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.category && (
                          <span className="px-3 py-1 bg-primary-blue/10 text-primary-blue text-xs font-medium rounded-full border border-primary-blue/20">
                            {item.category}
                          </span>
                        )}
                        {item.brand && (
                          <span className="px-3 py-1 bg-teal-accent/10 text-teal-accent text-xs font-medium rounded-full border border-teal-accent/20">
                            {item.brand}
                          </span>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1 text-charcoal">
                            <FaCube className="text-primary-blue" />
                            <span className="font-bold">{item.quantity}</span>
                            <span className="text-secondary-gray text-sm">
                              {item.unit}
                            </span>
                          </div>

                          {item.price && (
                            <div className="flex items-center space-x-1 text-charcoal">
                              <FaCoins className="text-safety-yellow" />
                              <span className="font-bold">{item.price}</span>
                              <span className="text-secondary-gray text-sm">
                                {item.currency}
                              </span>
                            </div>
                          )}
                        </div>

                        <button className="px-4 py-2 bg-light-gray text-charcoal rounded-lg hover:bg-primary-blue hover:text-white transition-colors text-sm font-medium">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-16 text-center">
                <div className="w-24 h-24 bg-light-gray rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaGamepad className="text-4xl text-secondary-gray" />
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-3">
                  No Items Found
                </h3>
                <p className="text-secondary-gray mb-6 max-w-md mx-auto">
                  This location is empty. Start by adding your first item to
                  build your inventory!
                </p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-8 py-3 bg-primary-blue text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                >
                  Add Your First Item
                </button>
              </div>
            )}
          </div>
        </div>
        {/* Add Item Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 mt-10">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-charcoal">
                    Add New Item
                  </h2>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="text-secondary-gray hover:text-charcoal transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b mb-6">
                  {["manual", "scraper", "ai"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 text-center font-medium capitalize ${
                        activeTab === tab
                          ? "border-b-2 border-primary-blue text-primary-blue"
                          : "text-secondary-gray hover:text-charcoal"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Manual Form (Existing) */}
                {activeTab === "manual" && (
                  <form onSubmit={handleAddItem} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Item Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                          placeholder="Enter item name"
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
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                          placeholder="Enter item description"
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Category
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              category: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                        >
                          <option value="">Select Category</option>
                          <option value="electronics">⚡ Electronics</option>
                          <option value="consumables">🍫 Consumables</option>
                          <option value="weapons">⚔️ Weapons</option>
                          <option value="armor">🛡️ Armor</option>
                          <option value="potions">🧪 Potions</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Brand
                        </label>
                        <select
                          value={formData.brand}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              brand: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                        >
                          <option value="">Select Brand</option>
                          <option value="brandA">🛠️ Epic Gear</option>
                          <option value="brandB">🚀 Legendary Items</option>
                          <option value="brandC">🌟 Mythical Crafts</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Quantity
                        </label>
                        <input
                          type="number"
                          value={formData.quantity}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              quantity: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                          placeholder="0"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Unit
                        </label>
                        <input
                          type="text"
                          value={formData.unit}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              unit: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                          placeholder="pcs, kg, etc."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Price
                        </label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              price: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                          placeholder="0.00"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Currency
                        </label>
                        <input
                          type="text"
                          value={formData.currency}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              currency: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal focus:ring-2 focus:ring-teal-accent focus:border-transparent"
                          placeholder="USD, EUR, etc."
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Item Image
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-blue file:text-white hover:file:bg-secondary-blue"
                      />
                    </div>

                    <div className="flex space-x-3 pt-6">
                      <button
                        type="button"
                        onClick={() => setShowAddModal(false)}
                        className="flex-1 px-4 py-3 bg-white border border-light-gray text-charcoal rounded-xl hover:bg-light-gray transition-colors font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-4 py-3 bg-primary-blue text-white rounded-xl hover:bg-secondary-blue hover:shadow-lg transition-all font-medium"
                      >
                        Add Item
                      </button>
                    </div>
                  </form>
                )}

                {/* Scraper Form */}
                {activeTab === "scraper" && !previewMode && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        const res = await createItemFromScraper(
                          formData.url,
                          locationId
                        );
                        if (res?.data) {
                          setFormData(res.data);
                          setPreviewMode(true);
                          toast.success("Scraped item preview ready!");
                        }
                      } catch (err) {
                        console.error(err);
                        toast.error(
                          err.response?.data?.error || "Scraping failed"
                        );
                      }
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Product URL *
                      </label>
                      <input
                        type="url"
                        value={formData.url || ""}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            url: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal"
                        placeholder="Enter product page URL"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-primary-blue text-white font-bold rounded-xl hover:bg-secondary-blue transition-colors"
                    >
                      Scrape Preview
                    </button>
                  </form>
                )}

                {/* AI Generate Form */}
                {activeTab === "ai" && !previewMode && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        const res = await createItemFromAI(
                          formData.descriptionPrompt,
                          locationId
                        );
                        if (res?.data) {
                          setFormData(res.data); // prefill formData
                          setPreviewMode(true); // switch to preview editable form
                          toast.success("AI generated item preview ready!");
                        }
                      } catch (err) {
                        console.error(err);
                        toast.error(
                          err.response?.data?.error || "AI generation failed"
                        );
                      }
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Item Description *
                      </label>
                      <textarea
                        value={formData.descriptionPrompt || ""}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            descriptionPrompt: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal"
                        placeholder="Describe the item you want AI to generate..."
                        rows={4}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-primary-blue text-white font-bold rounded-xl"
                    >
                      Generate Preview
                    </button>
                  </form>
                )}
                {previewMode && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        await createItem(locationId, formData);
                        toast.success("Item approved & saved!");
                        setShowAddModal(false);
                        setPreviewMode(false);
                        setFormData({
                          name: "",
                          description: "",
                          category: "",
                          brand: "",
                          quantity: "",
                          unit: "",
                          price: "",
                          currency: "",
                          image: "",
                          url: "",
                          descriptionPrompt: "",
                        });
                        fetchData();
                      } catch (err) {
                        console.error(err);
                        toast.error("Failed to save item");
                      }
                    }}
                    className="space-y-6"
                  >
                    {/* Reuse same inputs as manual form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Item Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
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
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                          rows={3}
                        />
                      </div>
                    </div>

                    {/* Category, Brand */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Category
                        </label>
                        <input
                          type="text"
                          value={formData.category}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              category: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Brand
                        </label>
                        <input
                          type="text"
                          value={formData.brand}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              brand: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                        />
                      </div>
                    </div>

                    {/* Quantity, Unit */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Quantity
                        </label>
                        <input
                          type="number"
                          value={formData.quantity}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              quantity: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Unit
                        </label>
                        <input
                          type="text"
                          value={formData.unit}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              unit: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                        />
                      </div>
                    </div>

                    {/* Price, Currency */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Price
                        </label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              price: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">
                          Currency
                        </label>
                        <input
                          type="text"
                          value={formData.currency}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              currency: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                        />
                      </div>
                    </div>

                    {/* Image */}
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Item Image
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full px-4 py-3 bg-white border border-light-gray rounded-xl text-charcoal"
                      />
                      {formData.image && (
                        <img
                          src={formData.image}
                          alt="Preview"
                          className="mt-2 w-32 h-32 object-cover rounded-lg"
                        />
                      )}
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-3 pt-6">
                      <button
                        type="button"
                        onClick={() => setPreviewMode(false)}
                        className="flex-1 px-4 py-3 bg-light-gray text-charcoal rounded-xl hover:bg-gray-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-4 py-3 bg-primary-blue text-white rounded-xl hover:bg-secondary-blue"
                      >
                        Approve & Save
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Edit Item Modal */}
        {showEditModal && editingItem && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-charcoal">
                    Edit Item
                  </h2>
                  <button
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingItem(null);
                    }}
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

                <form onSubmit={handleEditItem} className="space-y-4">
                  {/* Same form structure as Add Modal, but with editingItem data */}
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Item Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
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
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      >
                        <option value="">Select Category</option>
                        <option value="electronics">⚡ Electronics</option>
                        <option value="consumables">🍫 Consumables</option>
                        <option value="weapons">⚔️ Weapons</option>
                        <option value="armor">🛡️ Armor</option>
                        <option value="potions">🧪 Potions</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Brand
                      </label>
                      <select
                        value={formData.brand}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            brand: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      >
                        <option value="">Select Brand</option>
                        <option value="brandA">🛠️ Epic Gear</option>
                        <option value="brandB">🚀 Legendary Items</option>
                        <option value="brandC">🌟 Mythical Crafts</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Quantity
                      </label>
                      <input
                        type="number"
                        value={formData.quantity}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            quantity: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Unit
                      </label>
                      <input
                        type="text"
                        value={formData.unit}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            unit: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Price
                      </label>
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            price: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Currency
                      </label>
                      <input
                        type="text"
                        value={formData.currency}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            currency: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Item Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full px-4 py-3 bg-light-gray border border-gray-300 rounded-xl text-charcoal file:mr-4 file:py-2  file:px-4 file:rounded-lg file:cursor-pointer file:border-0 file:text-sm file:font-medium file:bg-primary-blue file:text-white hover:file:bg-secondary-blue"
                    />
                  </div>

                  <div className="flex space-x-3 pt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setShowEditModal(false);
                        setEditingItem(null);
                      }}
                      className="flex-1 px-4 py-3 bg-light-gray text-charcoal rounded-xl hover:bg-gray-200 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-3 bg-primary-blue
                      cursor-pointer text-white rounded-xl hover:shadow-lg transition-all font-medium"
                    >
                      Update Item
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
