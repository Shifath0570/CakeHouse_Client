"use client";

import React, { useEffect, useState } from "react";

const occasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const weights = [
  "1.0 lbs",
  "1.5 lbs",
  "2.0 lbs",
  "2.5 lbs",
  "3.0 lbs",
  "4.0 lbs",
  "5.0 lbs",
  "6.0 lbs",
];

const EditOccasionCakeModal = ({
  cake,
  isOpen,
  saving = false,
  onSave,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    occasion: "Birthday",
    price: "",
    weight: "2.0 lbs",
    freePerk: "",
    image: "",
    description: "",
    enabled: false,
    freeCake: "",
    minOrderAmount: "0",
    promoCode: "",
    freeDelivery: false,
    status: "pending",
    active: true,
  });

  useEffect(() => {
    if (cake && isOpen) {
      setFormData({
        name: cake.name || "",
        occasion: cake.occasion || "Birthday",
        price: cake.price ?? "",
        weight: cake.weight || "2.0 lbs",
        freePerk: cake.freePerk || "",
        image: cake.image || "",
        description: cake.description || "",
        enabled: Boolean(cake.enabled ?? cake.freeCakeOffer?.enabled),
        freeCake: cake.freeCake ?? cake.freeCakeOffer?.freeCake ?? "",
        minOrderAmount: String(
          cake.minOrderAmount ?? cake.freeCakeOffer?.minOrderAmount ?? 0
        ),
        promoCode: cake.promoCode ?? cake.freeCakeOffer?.promoCode ?? "",
        freeDelivery: Boolean(
          cake.freeDelivery ?? cake.freeCakeOffer?.freeDelivery
        ),
        status: cake.status === "published" ? "published" : "pending",
        active: cake.active !== undefined ? Boolean(cake.active) : true,
      });
    }
  }, [cake, isOpen]);

  if (!isOpen || !cake) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e, targetStatus) => {
    e.preventDefault();

    const payload = {
      name: formData.name.trim(),
      occasion: formData.occasion,
      price: Number(formData.price),
      weight: formData.weight.trim(),
      freePerk: formData.freePerk.trim(),
      image: formData.image.trim(),
      altText: formData.name.trim(),
      description: formData.description.trim(),
      enabled: Boolean(formData.enabled),
      freeCake: formData.enabled ? formData.freeCake.trim() : "",
      minOrderAmount: formData.enabled
        ? Number(formData.minOrderAmount) || 0
        : 0,
      promoCode:
        formData.enabled && formData.promoCode.trim()
          ? formData.promoCode.trim().toUpperCase()
          : null,
      freeDelivery: formData.enabled ? Boolean(formData.freeDelivery) : false,
      status: targetStatus || formData.status,
      active: Boolean(formData.active),
    };

    onSave(cake._id || cake.id || cake.occasionCode, payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={saving ? undefined : onClose}
    >
      <div
        className="bg-white rounded-3xl border border-pink-100 shadow-xl w-full max-w-2xl p-6 sm:p-8 my-8 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
              Edit Occasion Cake • {cake.occasionCode || "Occasion"}
            </span>
            <h2 className="text-xl font-extrabold text-gray-900 mt-1">
              Update {cake.name}
            </h2>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={(e) => handleSubmit(e, formData.status)}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Cake Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Occasion
              </label>
              <select
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white"
              >
                {occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white"
              >
                <option value="pending">Pending</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Price (BDT)
              </label>
              <input
                type="number"
                name="price"
                min="0"
                required
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Weight
              </label>
              <select
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white"
              >
                {weights.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Free Accessory Perk
              </label>
              <input
                type="text"
                name="freePerk"
                value={formData.freePerk}
                onChange={handleChange}
                placeholder="e.g. Free Sparkler Candle + Custom Name Topper"
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="url"
                name="image"
                required
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                required
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            {/* Free Cake Offer Section */}
            <div className="sm:col-span-2 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-3">
              <label className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 cursor-pointer">
                <input
                  type="checkbox"
                  name="enabled"
                  checked={formData.enabled}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                Enable Free Cake Offer
              </label>

              {formData.enabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Free Cake Name
                    </label>
                    <input
                      type="text"
                      name="freeCake"
                      value={formData.freeCake}
                      onChange={handleChange}
                      placeholder="e.g. Free Bento Cake (0.5 lb)"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Min Order Amount (BDT)
                    </label>
                    <input
                      type="number"
                      name="minOrderAmount"
                      min="0"
                      value={formData.minOrderAmount}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Promo Code
                    </label>
                    <input
                      type="text"
                      name="promoCode"
                      value={formData.promoCode}
                      onChange={handleChange}
                      placeholder="e.g. FREEBENTO"
                      className="w-full px-3.5 py-2 text-sm uppercase font-mono rounded-xl border border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        name="freeDelivery"
                        checked={formData.freeDelivery}
                        onChange={handleChange}
                        className="w-4 h-4 accent-emerald-600 rounded"
                      />
                      Include Free Delivery
                    </label>
                  </div>
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active}
                  onChange={handleChange}
                  className="w-4 h-4 accent-pink-600 rounded"
                />
                Visible (Live) on Storefront
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-gray-100">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-xs font-semibold text-pink-700 bg-pink-50 border border-pink-200 rounded-full hover:bg-pink-100 transition disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            {formData.status !== "published" && (
              <button
                type="button"
                disabled={saving}
                onClick={(e) => handleSubmit(e, "published")}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 rounded-full hover:bg-emerald-700 transition shadow-sm disabled:opacity-60"
              >
                {saving ? "Publishing..." : "Publish Now"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditOccasionCakeModal;
