"use client";

import React from "react";

const LiveOccasionCardPreview = ({ formData }) => {
  return (
    <div className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
        Live Occasion Card Preview
      </p>

      <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
        <div className="relative h-56 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
          {formData.image ? (
            <img
              src={formData.image}
              alt={formData.name || "Occasion Cake Preview"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center text-pink-300 space-y-1">
              <span className="text-4xl block">🎉</span>
              <span className="text-xs font-medium">Paste image URL to preview</span>
            </div>
          )}

          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
            {formData.occasion}
          </span>
          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {formData.weight}
          </span>
        </div>

        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-gray-900">
              {formData.name || "Occasion Cake Title"}
            </h3>
            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
              {formData.description ||
                "Your occasion cake description and celebration details will show here."}
            </p>

            {formData.includeFreeCake && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <span>🎂</span>
                  <span>{formData.freeCakeType}</span>
                </p>
                <p className="text-[11px] text-emerald-600">
                  {formData.minOrderAmount
                    ? `Orders ৳${Number(formData.minOrderAmount).toLocaleString()}+`
                    : "All orders"}
                  {formData.promoCode ? ` • Code: ${formData.promoCode.toUpperCase()}` : ""}
                  {formData.freeDelivery ? " • Free Delivery" : ""}
                </p>
              </div>
            )}

            {formData.freePerk && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 text-pink-700 text-xs font-medium">
                <span>🎁</span>
                <span>{formData.freePerk}</span>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 block">Starting at</span>
              <span className="text-lg font-extrabold text-gray-900">
                ৳{Number(formData.price || 0).toLocaleString()}
              </span>
            </div>

            <span className="px-4 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full">
              Order with Offer
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveOccasionCardPreview;

