"use client";

import React from "react";
import Link from "next/link";

const PublicCakeDetailsModal = ({ cake, onClose, getOrderLink }) => {
  if (!cake) return null;

  const displayPrice = cake.discountPrice || cake.price;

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
            aria-label="Close cake details"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
              {cake.category} • {cake.flavor}
            </span>
            <span className="text-xs font-semibold text-gray-500">
              {cake.weight}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900">
            {cake.name}
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed">
            {cake.description}
          </p>

          {cake.ingredients && (
            <div className="p-3 rounded-2xl bg-pink-50/60 border border-pink-100 text-xs text-gray-600">
              <strong className="text-gray-800">Ingredients: </strong>
              {cake.ingredients}
            </div>
          )}

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-pink-600">
                ৳{Number(displayPrice).toLocaleString()}
              </span>
              {cake.discountPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ৳{Number(cake.price).toLocaleString()}
                </span>
              )}
            </div>

            <Link
              href={getOrderLink(cake)}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
            >
              Order This Cake →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicCakeDetailsModal;