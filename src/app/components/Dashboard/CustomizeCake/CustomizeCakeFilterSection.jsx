"use client";

import React from "react";

const CustomizeCakeFilterSection = ({
  statusOptions,
  selectedStatus,
  onSelectStatus,
  egglessOnly,
  onToggleEgglessOnly,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {statusOptions.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => onSelectStatus(st)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition ${
              selectedStatus === st
                ? "bg-pink-600 text-white shadow-sm"
                : "bg-pink-50/70 text-gray-600 hover:bg-pink-100 hover:text-pink-600"
            }`}
          >
            {st}
          </button>
        ))}

        <label className="inline-flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={egglessOnly}
            onChange={(e) => onToggleEgglessOnly(e.target.checked)}
            className="w-3.5 h-3.5 accent-emerald-600 rounded"
          />
          <span>Eggless Only</span>
        </label>
      </div>

      <div className="w-full lg:w-72">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search ID, customer, flavor..."
          className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
        />
      </div>
    </div>
  );
};

export default CustomizeCakeFilterSection;