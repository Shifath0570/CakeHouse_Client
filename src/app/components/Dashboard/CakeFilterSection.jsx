"use client";

import React from "react";

const CakeFilterSection = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition ${
              selectedCategory === cat
                ? "bg-pink-600 text-white shadow-sm"
                : "bg-pink-50/60 text-gray-600 hover:bg-pink-100 hover:text-pink-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="w-full lg:w-72">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search cake name or flavor..."
          className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
        />
      </div>
    </div>
  );
};

export default CakeFilterSection;


