"use client";

import React from "react";

const CustomerReviewCard = ({
  item,
  onToggleVerified,
  onTogglePublished,
  onToggleFreeCakeGift,
  onSelectReview,
  onDeleteReview,
}) => {
  const hasGift = Boolean(item.freeCakeGift?.enabled);

  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        {/* Proof Photo */}
        <div className="relative h-52 w-full bg-pink-50 overflow-hidden">
          <img
            src={item.proofImage}
            alt={item.cakeOrdered}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />

          <button
            type="button"
            onClick={() => onToggleVerified(item.id)}
            title="Click to toggle verified badge"
            className={`absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full shadow-sm transition ${
              item.verified
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-white/90 text-gray-600 hover:bg-white"
            }`}
          >
            {item.verified ? `✓ Verified #${item.id}` : `Unverified #${item.id}`}
          </button>

          <button
            type="button"
            onClick={() => onTogglePublished(item.id)}
            className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full shadow-sm transition ${
              item.published
                ? "bg-pink-600 text-white hover:bg-pink-700"
                : "bg-gray-800/80 text-gray-200 hover:bg-gray-900"
            }`}
          >
            {item.published ? "Published" : "Draft"}
          </button>

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {item.occasion}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-amber-400 text-sm tracking-wide">
              {"★".repeat(item.rating)}
              <span className="text-gray-200">
                {"★".repeat(5 - item.rating)}
              </span>
            </div>
            <span className="text-xs text-gray-400">{item.date}</span>
          </div>

          <h2 className="text-base font-bold text-gray-900">
            {item.cakeOrdered}
          </h2>

          <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
            &ldquo;{item.review}&rdquo;
          </p>

          {item.deliveryNote && (
            <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl font-medium">
              📦 {item.deliveryNote}
            </p>
          )}

          {/* Free Cake Reward Box */}
          {hasGift ? (
            <div className="p-3 rounded-2xl bg-pink-50/80 border border-pink-100 text-pink-800 text-xs flex items-center justify-between gap-2">
              <span className="font-semibold">
                🎁 {item.freeCakeGift.reward}
              </span>
              {item.freeCakeGift.voucherCode && (
                <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-pink-200 rounded-md text-pink-600 shrink-0">
                  {item.freeCakeGift.voucherCode}
                </span>
              )}
            </div>
          ) : (
            <div className="p-2.5 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-400">
              No free cake reward attached
            </div>
          )}
        </div>
      </div>

      {/* Admin Controls Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-gray-800">
              {item.customerName}
            </p>
            <p className="text-xs text-gray-400">{item.location}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleFreeCakeGift(item.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition ${
              hasGift
                ? "text-amber-700 bg-amber-50 border-amber-200 hover:bg-amber-100"
                : "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
            }`}
          >
            {hasGift ? "Revoke Gift" : "+ Gift Free Cake"}
          </button>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onSelectReview(item)}
            className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => onDeleteReview(item.id)}
            className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviewCard;