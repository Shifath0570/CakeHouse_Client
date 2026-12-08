"use client";

import React from "react";
import Link from "next/link";

const PublicOccasionDetailsModal = ({
  cake,
  copiedCode,
  onCopyCode,
  onClose,
  buildOrderLink,
}) => {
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
        <div className="relative h-64 w-full bg-pink-50">
          <img
            src={cake.image}
            alt={cake.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details modal"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
          >
            ✕
          </button>
          <span className="absolute bottom-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
            ID: {cake.id}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
              {cake.occasion} • {cake.weight}
            </span>
            <span className="text-xl font-extrabold text-gray-900">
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
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold">
                  🎂 Complimentary Offer: {cake.freeCakeOffer.freeCake}
                </p>
                {cake.freeCakeOffer.promoCode && (
                  <button
                    type="button"
                    onClick={() => onCopyCode(cake.freeCakeOffer.promoCode)}
                    className="px-2.5 py-0.5 font-mono text-[11px] font-bold bg-white border border-emerald-200 rounded-md text-emerald-700 hover:bg-emerald-100 transition"
                  >
                    {copiedCode === cake.freeCakeOffer.promoCode
                      ? "Copied!"
                      : cake.freeCakeOffer.promoCode}
                  </button>
                )}
              </div>
              <p className="text-emerald-700">
                Min Order: ৳
                {Number(cake.freeCakeOffer.minOrderAmount || 0).toLocaleString()}
                {cake.freeCakeOffer.freeDelivery
                  ? " • Free Delivery Included"
                  : ""}
              </p>
            </div>
          )}

          {cake.freePerk && (
            <p className="text-xs text-pink-700 bg-pink-50 px-3.5 py-2.5 rounded-2xl font-medium">
              🎁 Celebration Perk: {cake.freePerk}
            </p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition"
            >
              Close
            </button>
            <Link
              href={buildOrderLink(cake)}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
            >
              {cake.freeCakeOffer?.enabled
                ? "Order with Free Cake →"
                : "Order Now →"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicOccasionDetailsModal;