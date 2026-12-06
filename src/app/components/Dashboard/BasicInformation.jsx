"use client";

import React from "react";

const BasicInformation = ({
  formData,
  onChange,
  categories,
  flavors,
  weights,
  badges,
}) => {
  return (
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
  );
};

export default BasicInformation;