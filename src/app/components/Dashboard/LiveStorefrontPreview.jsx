"use client";

import React from "react";

const LiveStorefrontPreview = ({ formData }) => {
  return (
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
  );
};

export default LiveStorefrontPreview;


