"use client";

import React from "react";

const PublicCustomerReviewCard = ({ item, copiedCode, onCopyCode }) => {
  const hasFreeCakeGift = Boolean(item.freeCakeGift?.enabled);
  const voucherCode = item.freeCakeGift?.voucherCode;

  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        {/* Delivered Cake Proof Photo */}
        <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
          <img
            src={item.proofImage}
            alt={item.cakeOrdered}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />

          {item.verified && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-emerald-600 text-white rounded-full shadow-sm">
              ✓ Verified Order #{item.id}
            </span>
          )}

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {item.occasion}
          </span>
        </div>

        {/* Review Body */}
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

          <p className="text-xs text-gray-600 leading-relaxed">
            &ldquo;{item.review}&rdquo;
          </p>

          {item.deliveryNote && (
            <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl font-medium">
              📦 {item.deliveryNote}
            </p>
          )}

          {/* Free Cake Thank-You Reward Badge */}
          {hasFreeCakeGift && (
            <div className="p-3 rounded-2xl bg-pink-50/80 border border-pink-100 text-pink-800 text-xs flex items-center justify-between gap-2">
              <span className="font-semibold">
                🎁 Gifted: {item.freeCakeGift.reward}
              </span>

              {voucherCode && (
                <button
                  type="button"
                  onClick={() => onCopyCode(voucherCode)}
                  title="Click to copy voucher code"
                  className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-pink-200 rounded-md text-pink-600 hover:bg-pink-100 transition shrink-0"
                >
                  {copiedCode === voucherCode ? "Copied!" : voucherCode}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Customer Info */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100">
        <p className="text-sm font-bold text-gray-800">{item.customerName}</p>
        <p className="text-xs text-gray-400">{item.location}</p>
      </div>
    </div>
  );
};

export default PublicCustomerReviewCard;