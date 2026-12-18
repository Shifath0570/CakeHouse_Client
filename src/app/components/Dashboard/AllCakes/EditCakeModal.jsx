"use client";

import React, { useEffect, useState } from "react";

const categories = [
  "Birthday",
  "Chocolate",
  "Wedding",
  "Cupcakes",
  "Fruit",
  "Custom",
];

const EditCakeModal = ({ cake, isOpen, saving = false, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "Birthday",
    price: "",
    discountPrice: "",
    weight: "1.5 lbs",
    flavor: "Belgian Chocolate",
    badge: "Bestseller",
    image: "",
    description: "",
    ingredients: "",
    egglessAvailable: true,
    inStock: true,
    status: "draft",
  });

  useEffect(() => {
    if (cake && isOpen) {
      setFormData({
        name: cake.name || "",
        category: cake.category || "Birthday",
        price: cake.price ?? "",
        discountPrice: cake.discountPrice ?? "",
        weight: cake.weight || "1.5 lbs",
        flavor: cake.flavor || "Belgian Chocolate",
        badge: cake.badge || "",
        image: cake.image || "",
        description: cake.description || "",
        ingredients: cake.ingredients || "",
        egglessAvailable: Boolean(cake.egglessAvailable),
        inStock: cake.inStock !== undefined ? Boolean(cake.inStock) : true,
        status: cake.status || "draft",
      });
    }
  }, [cake, isOpen]);

  if (!isOpen || !cake) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e, targetStatus) => {
    e.preventDefault();

    const payload = {
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      discountPrice:
        formData.discountPrice !== "" && formData.discountPrice !== null
          ? Number(formData.discountPrice)
          : null,
      weight: formData.weight.trim(),
      flavor: formData.flavor.trim(),
      badge: formData.badge.trim(),
      image: formData.image.trim(),
      altText: formData.name.trim(),
      description: formData.description.trim(),
      ingredients: formData.ingredients.trim(),
      egglessAvailable: Boolean(formData.egglessAvailable),
      inStock: Boolean(formData.inStock),
      status: targetStatus || formData.status,
    };

    onSave(cake._id || cake.id || cake.cakeCode, payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={saving ? undefined : onClose}
    >
      <div
        className="bg-white rounded-3xl border border-pink-100 shadow-xl w-full max-w-2xl p-6 sm:p-8 my-8 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
              Edit Cake • {cake.cakeCode || "Catalog"}
            </span>
            <h2 className="text-xl font-extrabold text-gray-900 mt-1">
              Update {cake.name}
            </h2>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>

        <form onSubmit={(e) => handleSubmit(e, formData.status)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Cake Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white"
              >
                <option value="draft">Pending (Draft)</option>
                <option value="published">Published</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Price (BDT)
              </label>
              <input
                type="number"
                name="price"
                min="0"
                required
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Discount Price (Optional)
              </label>
              <input
                type="number"
                name="discountPrice"
                min="0"
                value={formData.discountPrice}
                onChange={handleChange}
                placeholder="Leave blank for none"
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Weight
              </label>
              <input
                type="text"
                name="weight"
                required
                value={formData.weight}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Flavor
              </label>
              <input
                type="text"
                name="flavor"
                required
                value={formData.flavor}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Badge
              </label>
              <input
                type="text"
                name="badge"
                value={formData.badge}
                onChange={handleChange}
                placeholder="e.g. Bestseller"
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="url"
                name="image"
                required
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                required
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Ingredients
              </label>
              <input
                type="text"
                name="ingredients"
                value={formData.ingredients}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="egglessAvailable"
                  checked={formData.egglessAvailable}
                  onChange={handleChange}
                  className="w-4 h-4 accent-pink-600 rounded"
                />
                Eggless Available
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="inStock"
                  checked={formData.inStock}
                  onChange={handleChange}
                  className="w-4 h-4 accent-pink-600 rounded"
                />
                In Stock
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-gray-100">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-xs font-semibold text-pink-700 bg-pink-50 border border-pink-200 rounded-full hover:bg-pink-100 transition disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            {formData.status !== "published" && (
              <button
                type="button"
                disabled={saving}
                onClick={(e) => handleSubmit(e, "published")}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 rounded-full hover:bg-emerald-700 transition shadow-sm disabled:opacity-60"
              >
                {saving ? "Publishing..." : "Publish Now"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCakeModal;
