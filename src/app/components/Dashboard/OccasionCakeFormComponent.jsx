"use client";

import React from "react";

const OccasionCakeFormComponent = ({
  formData,
  loading,
  occasions,
  weights,
  freeCakeOptions,
  onChange,
  onSubmit,
  onReset,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Occasion Cake Details */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          Occasion Cake Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Cake Title *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={onChange}
              placeholder="e.g. Velvet Rose & Gold Heart Cake"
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Price (৳ BDT) *
            </label>
            <input
              type="number"
              name="price"
              min="1"
              required
              value={formData.price}
              onChange={onChange}
              placeholder="2100"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Cake Weight *
            </label>
            <select
              name="weight"
              value={formData.weight}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              {weights.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Image URL *
          </label>
          <input
            type="url"
            name="image"
            required
            value={formData.image}
            onChange={onChange}
            placeholder="https://images.unsplash.com/photo-..."
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Description *
          </label>
          <textarea
            rows={3}
            name="description"
            required
            value={formData.description}
            onChange={onChange}
            placeholder="Describe flavors, decorations, and celebration appeal..."
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
          />
        </div>
      </div>

      {/* Free Cake & Celebration Perks */}
      <div className="space-y-4 bg-pink-50/50 border border-pink-100 rounded-2xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span>🎁</span>
              <span>Free Cake Offer</span>
            </h2>
            <p className="text-xs text-gray-500">
              Give customers a free mini cake or tasting box with this occasion item.
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-bold text-pink-600 cursor-pointer">
            <input
              type="checkbox"
              name="includeFreeCake"
              checked={formData.includeFreeCake}
              onChange={onChange}
              className="w-4 h-4 accent-pink-600 rounded"
            />
            <span>Enable Free Cake</span>
          </label>
        </div>

        {formData.includeFreeCake && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Complimentary Free Cake
              </label>
              <select
                name="freeCakeType"
                value={formData.freeCakeType}
                onChange={onChange}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
              >
                {freeCakeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Minimum Order (৳ BDT)
              </label>
              <input
                type="number"
                name="minOrderAmount"
                min="0"
                value={formData.minOrderAmount}
                onChange={onChange}
                placeholder="2000"
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Promo Code
              </label>
              <input
                type="text"
                name="promoCode"
                value={formData.promoCode}
                onChange={onChange}
                placeholder="FREEBENTO"
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Extra Free Accessory Note
            </label>
            <input
              type="text"
              name="freePerk"
              value={formData.freePerk}
              onChange={onChange}
              placeholder="e.g. Free Sparkler Candle + Handwritten Card"
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            />
          </div>

          <div className="flex items-end pb-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                name="freeDelivery"
                checked={formData.freeDelivery}
                onChange={onChange}
                className="w-4 h-4 accent-pink-600 rounded"
              />
              <span>Also include Free Delivery</span>
            </label>
          </div>
        </div>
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
          {loading ? "Saving..." : "Publish Occasion Cake"}
        </button>
      </div>
    </form>
  );
};

export default OccasionCakeFormComponent;