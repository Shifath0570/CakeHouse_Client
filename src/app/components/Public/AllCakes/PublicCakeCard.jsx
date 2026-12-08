"use client";

import React from "react";
import Link from "next/link";

const PublicCakeCard = ({ cake, onSelectCake, getOrderLink }) => {
  const displayPrice = cake.discountPrice || cake.price;

  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        {/* Cake Photo */}
        <div
          onClick={() => onSelectCake(cake)}
          className="relative h-56 w-full bg-pink-50 overflow-hidden cursor-pointer"
        >
          <img
            src={cake.image}
            alt={cake.name}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />

          {cake.badge && (
            <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
              {cake.badge}
            </span>
          )}

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {cake.weight}
          </span>
        </div>

        {/* Cake Info */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-pink-600 uppercase tracking-wide">
              {cake.category}
            </span>
            <span className="text-gray-400">{cake.flavor}</span>
          </div>

          <h2
            onClick={() => onSelectCake(cake)}
            className="text-lg font-bold text-gray-900 hover:text-pink-600 cursor-pointer transition"
          >
            {cake.name}
          </h2>

          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {cake.description}
          </p>

          {/* Dietary & Availability Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {cake.egglessAvailable && (
              <span className="px-2.5 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 rounded-full">
                Eggless Option
              </span>
            )}
            <span
              className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full ${
                cake.inStock
                  ? "bg-pink-50 text-pink-600"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {cake.inStock ? "● Same-Day Order" : "○ Pre-order Only"}
            </span>
          </div>
        </div>
      </div>

      {/* Price & Order Link Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] text-gray-400 block">Starting at</span>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-gray-900">
              ৳{Number(displayPrice).toLocaleString()}
            </span>
            {cake.discountPrice && (
              <span className="text-xs text-gray-400 line-through">
                ৳{Number(cake.price).toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCake(cake)}
            className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
          >
            Details
          </button>

          <Link
            href={getOrderLink(cake)}
            className="px-4 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            Order Now →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PublicCakeCard;