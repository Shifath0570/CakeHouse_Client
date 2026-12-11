"use client";

import React from "react";

const LiveCustomCakeSummary = ({
  formData,
  selectedWeightObj,
  selectedShapeObj,
  addOnsTotal,
  estimatedTotal,
}) => {
  return (
    <div className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
        Live Custom Cake Summary
      </p>

      <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
        <div className="relative h-52 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
          {formData.referenceImage ? (
            <img
              src={formData.referenceImage}
              alt="Custom Cake Inspiration"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center text-pink-400 space-y-1 px-4">
              <span className="text-4xl block">🎨</span>
              <span className="text-xs font-semibold block">
                {formData.shape} • {formData.weight}
              </span>
              <span className="text-[11px] text-pink-300">
                Paste a reference photo URL to preview inspiration
              </span>
            </div>
          )}

          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
            {formData.occasion}
          </span>
          {formData.eggless && (
            <span className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold bg-emerald-600 text-white rounded-full shadow-sm">
              Eggless
            </span>
          )}
        </div>

        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-lg font-extrabold text-gray-900">
              Custom {formData.flavor}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {formData.shape} ({formData.weight}) • {formData.colorTheme}
            </p>
          </div>

          <div className="space-y-2 text-xs text-gray-600 bg-pink-50/50 border border-pink-100 rounded-2xl p-3.5">
            <div className="flex justify-between">
              <span className="text-gray-400">Filling:</span>
              <span className="font-semibold text-gray-800">
                {formData.filling}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Frosting:</span>
              <span className="font-semibold text-gray-800">
                {formData.frosting}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Delivery:</span>
              <span className="font-semibold text-gray-800">
                {formData.deliveryDate}
              </span>
            </div>
            {formData.cakeMessage && (
              <div className="pt-1.5 border-t border-pink-100">
                <span className="text-gray-400 block">Cake Message:</span>
                <span className="font-semibold text-pink-600">
                  &ldquo;{formData.cakeMessage}&rdquo;
                </span>
              </div>
            )}
          </div>

          {/* Price Breakdown */}
          <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-500">
              <span>Base ({formData.weight})</span>
              <span>৳{selectedWeightObj.basePrice.toLocaleString()}</span>
            </div>
            {selectedShapeObj.extra !== 0 && (
              <div className="flex justify-between text-gray-500">
                <span>Shape ({formData.shape})</span>
                <span>
                  {selectedShapeObj.extra > 0
                    ? `+৳${selectedShapeObj.extra}`
                    : `-৳${Math.abs(selectedShapeObj.extra)}`}
                </span>
              </div>
            )}
            {addOnsTotal > 0 && (
              <div className="flex justify-between text-gray-500">
                <span>Toppers & Add-ons ({formData.selectedAddOns.length})</span>
                <span>+৳{addOnsTotal.toLocaleString()}</span>
              </div>
            )}
            {formData.eggless && (
              <div className="flex justify-between text-emerald-700">
                <span>Eggless Sponge</span>
                <span>+৳150</span>
              </div>
            )}

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">
                Estimated Total
              </span>
              <span className="text-xl font-extrabold text-pink-600">
                ৳{estimatedTotal.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCustomCakeSummary;