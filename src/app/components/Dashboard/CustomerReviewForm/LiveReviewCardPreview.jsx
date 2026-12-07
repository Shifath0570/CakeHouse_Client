"use client";

import React from "react";

const LiveReviewCardPreview = ({ formData }) => {
  return (
    <div className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
        Live Review Card Preview
      </p>

      <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
        <div className="relative h-56 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
          {formData.proofImage ? (
            <img
              src={formData.proofImage}
              alt={formData.cakeOrdered || "Order Proof"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center text-pink-300 space-y-1">
              <span className="text-4xl block">📸</span>
              <span className="text-xs font-medium">Paste proof photo URL</span>
            </div>
          )}

          {formData.verified && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-emerald-600 text-white rounded-full shadow-sm">
              ✓ Verified Order #{formData.orderId || "ORD-8505"}
            </span>
          )}

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {formData.occasion}
          </span>
        </div>

        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-amber-400 text-sm tracking-wide">
                {"★".repeat(formData.rating)}
                <span className="text-gray-200">
                  {"★".repeat(5 - formData.rating)}
                </span>
              </div>
              <span className="text-xs text-gray-400">{formData.deliveryDate}</span>
            </div>

            <h3 className="text-base font-bold text-gray-900">
              {formData.cakeOrdered || "Cake Ordered Title"}
            </h3>

            <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
              &ldquo;
              {formData.review ||
                "Customer review feedback will appear here once entered."}
              &rdquo;
            </p>
          </div>

          <div className="pt-3 border-t border-gray-100 space-y-2">
            {formData.deliveryNote && (
              <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl font-medium">
                📦 {formData.deliveryNote}
              </p>
            )}

            {formData.grantFreeCakeReward && (
              <p className="text-xs text-pink-700 bg-pink-50 border border-pink-100 px-3 py-1.5 rounded-xl font-semibold">
                🎁 Gifted: {formData.freeCakeReward} ({formData.rewardCode})
              </p>
            )}

            <div className="flex items-center justify-between pt-1">
              <div>
                <p className="text-sm font-bold text-gray-800">
                  {formData.customerName || "Customer Name"}
                </p>
                <p className="text-xs text-gray-400">
                  {formData.location || "Chattogram"}
                </p>
              </div>

              <span className="text-xs font-semibold text-pink-600">
                Order Similar →
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveReviewCardPreview;