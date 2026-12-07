"use client";

import React from "react";

const CustomerReviewDetailsModal = ({ review, onClose }) => {
  if (!review) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 w-full bg-pink-50">
          <img
            src={review.proofImage}
            alt={review.cakeOrdered}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="px-3 py-1 font-semibold text-pink-600 bg-pink-50 rounded-full">
              {review.occasion} • Order #{review.id}
            </span>
            <span className="text-gray-400">{review.date}</span>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              {review.cakeOrdered}
            </h2>
            <p className="text-xs text-gray-500">
              {review.customerName} — {review.location}
            </p>
          </div>

          <div className="text-amber-400 text-base">
            {"★".repeat(review.rating)}
            <span className="text-gray-200">
              {"★".repeat(5 - review.rating)}
            </span>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            &ldquo;{review.review}&rdquo;
          </p>

          {review.deliveryNote && (
            <p className="text-xs text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-2xl font-medium">
              📦 {review.deliveryNote}
            </p>
          )}

          {review.freeCakeGift?.enabled && (
            <div className="p-3.5 rounded-2xl bg-pink-50 border border-pink-200 text-xs text-pink-800 space-y-1">
              <p className="font-bold">
                🎁 Free Cake Reward: {review.freeCakeGift.reward}
              </p>
              <p>
                Voucher Code:{" "}
                <span className="font-mono font-bold">
                  {review.freeCakeGift.voucherCode || "NONE"}
                </span>
              </p>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviewDetailsModal;