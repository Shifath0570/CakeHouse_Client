"use client";

import React from "react";

const CustomerReviewFormComponent = ({
  formData,
  loading,
  occasions,
  freeCakeRewards,
  onChange,
  onRatingChange,
  onSubmit,
  onReset,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Customer & Order Info */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          Customer & Order Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Customer Name *
            </label>
            <input
              type="text"
              name="customerName"
              required
              value={formData.customerName}
              onChange={onChange}
              placeholder="e.g. Nusrat Jahan"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Delivery Area / Location *
            </label>
            <input
              type="text"
              name="location"
              required
              value={formData.location}
              onChange={onChange}
              placeholder="e.g. GEC Circle, Chattogram"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Order ID
            </label>
            <input
              type="text"
              name="orderId"
              value={formData.orderId}
              onChange={onChange}
              placeholder="ORD-8505"
              className="w-full px-4 py-2.5 text-sm font-mono uppercase border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Cake Ordered *
            </label>
            <input
              type="text"
              name="cakeOrdered"
              required
              value={formData.cakeOrdered}
              onChange={onChange}
              placeholder="e.g. Belgian Chocolate (2.0 lbs)"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Occasion *
            </label>
            <select
              name="occasion"
              value={formData.occasion}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              {occasions.map((occ) => (
                <option key={occ} value={occ}>
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Star Rating *
            </label>
            <div className="flex items-center gap-1.5 pt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => onRatingChange(star)}
                  className={`text-2xl transition ${
                    star <= formData.rating ? "text-amber-400" : "text-gray-200"
                  }`}
                  aria-label={`Rate ${star} stars`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Proof Photo & Feedback */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          Delivery Proof & Customer Feedback
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Delivered Cake Proof Photo URL *
            </label>
            <input
              type="url"
              name="proofImage"
              required
              value={formData.proofImage}
              onChange={onChange}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Delivery Proof Badge Note
            </label>
            <input
              type="text"
              name="deliveryNote"
              value={formData.deliveryNote}
              onChange={onChange}
              placeholder="Delivered on time • Custom message piped"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Customer Review Text *
          </label>
          <textarea
            rows={3}
            name="review"
            required
            value={formData.review}
            onChange={onChange}
            placeholder="Paste or write the customer's feedback on taste, design, and delivery..."
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
          />
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            name="verified"
            checked={formData.verified}
            onChange={onChange}
            className="w-4 h-4 accent-pink-600 rounded"
          />
          <span>Mark as Verified Order Proof</span>
        </label>
      </div>

      {/* Free Cake Thank-You Gift Section */}
      <div className="space-y-4 bg-pink-50/50 border border-pink-100 rounded-2xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span>🎁</span>
              <span>Free Cake Thank-You Reward</span>
            </h2>
            <p className="text-xs text-gray-500">
              Gift a complimentary mini cake or cupcake voucher for leaving a photo review.
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-bold text-pink-600 cursor-pointer">
            <input
              type="checkbox"
              name="grantFreeCakeReward"
              checked={formData.grantFreeCakeReward}
              onChange={onChange}
              className="w-4 h-4 accent-pink-600 rounded"
            />
            <span>Include Free Cake</span>
          </label>
        </div>

        {formData.grantFreeCakeReward && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Free Cake Gift
              </label>
              <select
                name="freeCakeReward"
                value={formData.freeCakeReward}
                onChange={onChange}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
              >
                {freeCakeRewards.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Claim Voucher Code
              </label>
              <input
                type="text"
                name="rewardCode"
                value={formData.rewardCode}
                onChange={onChange}
                placeholder="REVIEWBENTO"
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
              />
            </div>
          </div>
        )}
      </div>

      {/* Submit & Reset */}
      <div className="pt-2 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onReset}
          className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-7 py-2.5 text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition disabled:opacity-50"
        >
          {loading ? "Publishing..." : "Publish Review"}
        </button>
      </div>
    </form>
  );
};

export default CustomerReviewFormComponent;