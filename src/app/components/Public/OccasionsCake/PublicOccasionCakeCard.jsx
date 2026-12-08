"use client";

import React from "react";
import Link from "next/link";

const PublicOccasionCakeCard = ({
  cake,
  copiedCode,
  onCopyCode,
  onSelectCake,
  buildOrderLink,
}) => {
  const hasFreeCake = Boolean(cake.freeCakeOffer?.enabled);
  const promoCode = cake.freeCakeOffer?.promoCode;

  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        {/* Image */}
        <div
          onClick={() => onSelectCake(cake)}
          className="relative h-56 w-full bg-pink-50 overflow-hidden cursor-pointer"
        >
          <img
            src={cake.image}
            alt={cake.name}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />

          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
            {cake.occasion}
          </span>

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {cake.weight}
          </span>
        </div>

        {/* Card Details */}
        <div className="p-5 space-y-3">
          <h2
            onClick={() => onSelectCake(cake)}
            className="text-lg font-bold text-gray-900 hover:text-pink-600 cursor-pointer transition"
          >
            {cake.name}
          </h2>

          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {cake.description}
          </p>

          {/* Complimentary Free Cake Offer */}
          {hasFreeCake && (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold flex items-center gap-1.5">
                  <span>🎂</span>
                  <span>{cake.freeCakeOffer.freeCake}</span>
                </span>

                {promoCode && (
                  <button
                    type="button"
                    onClick={() => onCopyCode(promoCode)}
                    title="Click to copy promo code"
                    className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-emerald-200 rounded-md text-emerald-700 hover:bg-emerald-100 transition"
                  >
                    {copiedCode === promoCode ? "Copied!" : promoCode}
                  </button>
                )}
              </div>

              <p className="text-[11px] text-emerald-600">
                {cake.freeCakeOffer.minOrderAmount
                  ? `Min order ৳${Number(
                      cake.freeCakeOffer.minOrderAmount
                    ).toLocaleString()}`
                  : "All orders"}
                {cake.freeCakeOffer.freeDelivery ? " • Free Delivery" : ""}
              </p>
            </div>
          )}

          {/* Extra Celebration Perk */}
          {cake.freePerk && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 text-pink-700 text-xs font-medium">
              <span>🎁</span>
              <span>{cake.freePerk}</span>
            </div>
          )}
        </div>
      </div>

      {/* Price, Details & Order Link Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] text-gray-400 block">Starting at</span>
          <span className="text-lg font-extrabold text-gray-900">
            ৳{Number(cake.price).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCake(cake)}
            className="px-3.5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
          >
            Details
          </button>

          <Link
            href={buildOrderLink(cake)}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            {hasFreeCake ? "Order + Freebie →" : "Order Now →"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PublicOccasionCakeCard;


