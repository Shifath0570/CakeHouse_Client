"use client";

import React, { useState } from "react";
import Link from "next/link";

const categories = ["Birthday", "Chocolate", "Wedding", "Cupcakes", "Fruit", "Custom"];
const badges = ["Bestseller", "Popular", "Fresh Today", "Chef's Pick", "Seasonal", "Premium"];
const weights = ["0.5 lbs", "1.0 lbs", "1.5 lbs", "2.0 lbs", "3.0 lbs", "5.0 lbs", "Box of 6", "Box of 12"];
const flavors = ["Belgian Chocolate", "Red Velvet", "Vanilla Bean", "Strawberry", "Salted Caramel", "Hazelnut", "Lemon Blueberry"];

const AllCakesForm = () => {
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
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/cakes endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log("New Cake Data:", {
      ...formData,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
    });

    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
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
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Catalog Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add New <span className="text-pink-600">Cake</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Publish a new cake item to the cakeHouse store catalog.
          </p>
        </div>

        <Link
          href="/all-cakes"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View All Cakes
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>✅</span>
            <span>
              <strong>{formData.name || "Cake"}</strong> has been added to the catalog!
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
          >
            Add Another
          </button>
        </div>
      )}

      {/* Main Layout: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cake Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
        >
          {/* Basic Info */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
              Basic Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Cake Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Belgian Chocolate Truffle"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Base Flavor *
                </label>
                <select
                  name="flavor"
                  value={formData.flavor}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
                >
                  {flavors.map((fl) => (
                    <option key={fl} value={fl}>
                      {fl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Weight / Box Size *
                </label>
                <select
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
                >
                  {weights.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Highlight Badge
                </label>
                <select
                  name="badge"
                  value={formData.badge}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
                >
                  <option value="">None</option>
                  {badges.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Media */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
              Pricing & Photo
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Regular Price (৳ BDT) *
                </label>
                <input
                  type="number"
                  name="price"
                  min="1"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="1850"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Offer / Discount Price (Optional)
                </label>
                <input
                  type="number"
                  name="discountPrice"
                  min="1"
                  value={formData.discountPrice}
                  onChange={handleChange}
                  placeholder="1650"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Cake Image URL *
              </label>
              <input
                type="url"
                name="image"
                required
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
              />
            </div>
          </div>

          {/* Description & Options */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
              Description & Dietary Options
            </h2>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Short Description *
              </label>
              <textarea
                rows={3}
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe sponge texture, frosting layers, and toppings..."
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Key Ingredients / Allergens
              </label>
              <input
                type="text"
                name="ingredients"
                value={formData.ingredients}
                onChange={handleChange}
                placeholder="e.g. Dark Belgian chocolate, dairy cream, wheat flour, hazelnuts"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="egglessAvailable"
                  checked={formData.egglessAvailable}
                  onChange={handleChange}
                  className="w-4 h-4 accent-pink-600 rounded"
                />
                <span>Eggless option available</span>
              </label>

              <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="inStock"
                  checked={formData.inStock}
                  onChange={handleChange}
                  className="w-4 h-4 accent-pink-600 rounded"
                />
                <span>Available for same-day order</span>
              </label>
            </div>
          </div>

          {/* Submit & Reset Actions */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-2.5 text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition disabled:opacity-50"
            >
              {loading ? "Saving Cake..." : "Publish Cake"}
            </button>
          </div>
        </form>

        {/* Live Storefront Card Preview */}
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
            Live Storefront Preview
          </p>

          <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
            <div className="relative h-56 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
              {formData.image ? (
                <img
                  src={formData.image}
                  alt={formData.name || "Cake Preview"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-pink-300 space-y-1">
                  <span className="text-4xl block">🎂</span>
                  <span className="text-xs font-medium">Paste image URL to preview</span>
                </div>
              )}

              {formData.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/90 text-pink-600 rounded-full shadow-sm">
                  {formData.badge}
                </span>
              )}

              <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
                {formData.weight}
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-pink-600 uppercase tracking-wide">
                    {formData.category}
                  </span>
                  <span className="text-gray-400">{formData.flavor}</span>
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {formData.name || "Your Cake Title"}
                </h3>

                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                  {formData.description ||
                    "Your cake description will appear here as customers browse the store."}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {formData.egglessAvailable && (
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 rounded-full">
                      Eggless Option
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 text-[11px] font-medium rounded-full ${
                      formData.inStock
                        ? "bg-pink-50 text-pink-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {formData.inStock ? "In Stock" : "Pre-order Only"}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 block">Starting at</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-gray-900">
                      ৳{Number(formData.discountPrice || formData.price || 0).toLocaleString()}
                    </span>
                    {formData.discountPrice && formData.price && (
                      <span className="text-xs text-gray-400 line-through">
                        ৳{Number(formData.price).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <span className="px-4 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full">
                  Order Now
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllCakesForm;


