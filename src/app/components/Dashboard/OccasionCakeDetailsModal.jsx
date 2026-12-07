"use client";

import React from "react";

const OccasionCakeDetailsModal = ({ cake, onClose }) => {
  if (!cake) return null;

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
            src={cake.image}
            alt={cake.name}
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
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
              {cake.occasion} • {cake.weight}
            </span>
            <span className="text-lg font-extrabold text-gray-900">
              ৳{Number(cake.price).toLocaleString()}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900">
            {cake.name}
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed">
            {cake.description}
          </p>

          {cake.freeCakeOffer?.enabled && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-1">
              <p className="font-bold">
                🎂 Free Cake Offer: {cake.freeCakeOffer.freeCake}
              </p>
              <p>
                Min Order: ৳
                {Number(cake.freeCakeOffer.minOrderAmount || 0).toLocaleString()}{" "}
                • Promo Code:{" "}
                <span className="font-mono font-bold">
                  {cake.freeCakeOffer.promoCode || "NONE"}
                </span>
                {cake.freeCakeOffer.freeDelivery ? " • Free Delivery Included" : ""}
              </p>
            </div>
          )}

          {cake.freePerk && (
            <p className="text-xs text-pink-700 bg-pink-50 px-3.5 py-2 rounded-2xl font-medium">
              🎁 Extra Perk: {cake.freePerk}
            </p>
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

export default OccasionCakeDetailsModal;