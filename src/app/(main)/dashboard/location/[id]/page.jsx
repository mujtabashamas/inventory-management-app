"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  getLocationById,
  getItemsByLocationId,
} from "@/lib/api-clients/location";
import { createItem, updateItem, deleteItem } from "@/lib/api-clients/items";
import { FaSearch, FaPlus, FaEdit, FaTrash } from "react-icons/fa";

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
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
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
  });

  const fetchData = async () => {
    try {
      console.log("locationId", locationId);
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
      console.log("locRes", locRes);
      console.log("itemsRes", itemsRes);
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
      <div className="min-h-screen flex items-center justify-center bg-page">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-charcoal font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-page">
        <p className="text-red-500 font-semibold">Location not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page relative">
      {/* Decorative BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 via-teal-accent/5 to-safety-yellow/10 pointer-events-none"></div>

      {/* Banner */}
      <div className="relative h-64 rounded-3xl overflow-hidden shadow-xl m-6">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${location.image || "/location-bg.jpg"})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative h-full flex items-end p-8">
          <div className="text-white">
            <h1 className="text-3xl font-bold">{location.name}</h1>
            <p className="text-white/80">
              {location.description || "No description"}
            </p>
            <div className="flex gap-4 mt-3">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                {items.length} Items
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm capitalize">
                {location.type}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mx-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-3 border border-gray-200 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="consumables">Consumables</option>
        </select>
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="px-4 py-3 border border-gray-200 rounded-xl text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
        >
          <option value="">All Brands</option>
          <option value="brandA">Brand A</option>
          <option value="brandB">Brand B</option>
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
          className="flex items-center gap-2 px-5 py-3 bg-primary-blue text-white font-semibold rounded-xl hover:bg-secondary-blue transition focus:outline-none"
        >
          <FaPlus /> Add Item
        </button>
      </div>

      {/* Items Grid */}
      <div className="px-6 pb-12">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden flex flex-col border border-gray-200"
              >
                <div className="h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-400 text-3xl">📦</span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-charcoal mb-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {item.description || "No description"}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs mb-3">
                    {item.category && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                        {item.category}
                      </span>
                    )}
                    {item.brand && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full">
                        {item.brand}
                      </span>
                    )}
                  </div>
                  <div className="mt-auto flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      {item.quantity} {item.unit}
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      {item.price} {item.currency}
                    </span>
                  </div>
                </div>
                <div className="border-t bg-gray-50 p-3 flex justify-between text-sm">
                  <button className="text-blue-600 hover:underline focus:outline-none">
                    View
                  </button>
                  <button
                    className="text-yellow-600 hover:underline focus:outline-none"
                    onClick={() => {
                      setEditingItem(item);
                      setFormData(item);
                      setShowEditModal(true);
                    }}
                  >
                    <FaEdit className="inline mr-1" /> Edit
                  </button>
                  <button
                    className="text-red-600 hover:underline focus:outline-none"
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    <FaTrash className="inline mr-1" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white shadow rounded-2xl p-10 text-center">
            <p className="text-gray-600">No items found in this location</p>
          </div>
        )}
      </div>

      {/* Add Item Modal */}
      {showAddModal && (
        <ItemModal
          title="Add Item"
          formData={formData}
          setFormData={setFormData}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddItem}
          handleImageUpload={handleImageUpload}
        />
      )}

      {/* Edit Item Modal */}
      {showEditModal && editingItem && (
        <ItemModal
          title="Edit Item"
          formData={formData}
          setFormData={setFormData}
          onClose={() => {
            setShowEditModal(false);
            setEditingItem(null);
          }}
          onSubmit={handleEditItem}
          handleImageUpload={handleImageUpload}
        />
      )}
    </div>
  );
}

function ItemModal({
  title,
  formData,
  setFormData,
  onClose,
  onSubmit,
  handleImageUpload,
}) {
  const [activeTab, setActiveTab] = useState("manual"); // manual | scrape | ai
  const [scrapeUrl, setScrapeUrl] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (activeTab === "manual") {
      await onSubmit(e, "manual", formData);
    } else if (activeTab === "scrape") {
      await onSubmit(e, "scrape", { url: scrapeUrl });
    } else if (activeTab === "ai") {
      await onSubmit(e, "ai", { prompt: aiPrompt });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-charcoal">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          {["manual", "scrape", "ai"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium capitalize border-b-2 ${
                activeTab === tab
                  ? "border-primary-blue text-primary-blue"
                  : "border-transparent text-gray-500 hover:text-charcoal"
              }`}
            >
              {tab === "manual"
                ? "Manual Entry"
                : tab === "scrape"
                ? "Scrape from Link"
                : "AI Generate"}
            </button>
          ))}
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === "manual" && (
            <>
              <input
                type="text"
                placeholder="Item name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                required
                className="w-full px-4 py-3 border rounded-lg text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, description: e.target.value }))
                }
                className="w-full px-4 py-3 border rounded-lg text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, category: e.target.value }))
                  }
                  className="w-full px-4 py-3 border rounded-lg text-charcoal focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Brand"
                  value={formData.brand}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, brand: e.target.value }))
                  }
                  className="w-full px-4 py-3 border rounded-lg text-charcoal focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, quantity: e.target.value }))
                  }
                  className="w-full px-4 py-3 border rounded-lg text-charcoal focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Unit"
                  value={formData.unit}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, unit: e.target.value }))
                  }
                  className="w-full px-4 py-3 border rounded-lg text-charcoal focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Price"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, price: e.target.value }))
                  }
                  className="w-full px-4 py-3 border rounded-lg text-charcoal focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Currency"
                  value={formData.currency}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, currency: e.target.value }))
                  }
                  className="w-full px-4 py-3 border rounded-lg text-charcoal focus:outline-none"
                />
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-charcoal focus:outline-none"
              />
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-32 object-cover rounded-lg"
                />
              )}
            </>
          )}

          {activeTab === "scrape" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product URL
              </label>
              <input
                type="url"
                placeholder="Paste product link..."
                value={scrapeUrl}
                onChange={(e) => setScrapeUrl(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                The system will scrape details from this product link.
              </p>
            </div>
          )}

          {activeTab === "ai" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Description
              </label>
              <textarea
                placeholder="Describe your item in detail..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 border rounded-lg text-charcoal focus:ring-2 focus:ring-primary-blue focus:outline-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                AI will generate the item’s details (category, brand, price,
                etc.) from your description.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border rounded-lg text-gray-600 focus:outline-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-primary-blue text-white rounded-lg focus:outline-none"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
