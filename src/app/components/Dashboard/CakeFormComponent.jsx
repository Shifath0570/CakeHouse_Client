
"use client";

import React from "react";

const CakeFormComponent = ({
  formData,
  loading,
  categories,
  badges,
  weights,
  flavors,
  onChange,
  onSubmit,
  onReset,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Basic Information */}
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
              onChange={onChange}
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
              onChange={onChange}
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
              onChange={onChange}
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
              onChange={onChange}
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
              onChange={onChange}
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
              onChange={onChange}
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
              onChange={onChange}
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
            onChange={onChange}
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
            onChange={onChange}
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
            onChange={onChange}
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
              onChange={onChange}
              className="w-4 h-4 accent-pink-600 rounded"
            />
            <span>Eggless option available</span>
          </label>

          <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              name="inStock"
              checked={formData.inStock}
              onChange={onChange}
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
          onClick={onReset}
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
  );
};

export default CakeFormComponent;
