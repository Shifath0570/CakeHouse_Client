"use client";

import React from "react";

const CustomizeCakeFormComponent = ({
  formData,
  loading,
  shapes,
  weights,
  spongeFlavors,
  fillings,
  frostingStyles,
  colorThemes,
  addOnToppers,
  onChange,
  onSelectColorTheme,
  onToggleAddOn,
  onSubmit,
  onReset,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Step 1: Size, Shape & Occasion */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          1. Cake Size, Shape & Occasion
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Wedding">Wedding</option>
              <option value="Baby Shower">Baby Shower</option>
              <option value="Graduation">Graduation</option>
              <option value="Corporate">Corporate Event</option>
            </select>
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
                <option key={w.label} value={w.label}>
                  {w.label} — ৳{w.basePrice.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Cake Shape *
            </label>
            <select
              name="shape"
              value={formData.shape}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              {shapes.map((s) => (
                <option key={s.label} value={s.label}>
                  {s.label}{" "}
                  {s.extra > 0
                    ? `(+৳${s.extra})`
                    : s.extra < 0
                    ? `(-৳${Math.abs(s.extra)})`
                    : ""}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Step 2: Sponge, Filling & Frosting */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          2. Sponge Flavor, Filling & Frosting
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Sponge Flavor *
            </label>
            <select
              name="flavor"
              value={formData.flavor}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              {spongeFlavors.map((fl) => (
                <option key={fl} value={fl}>
                  {fl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Inner Layer Filling *
            </label>
            <select
              name="filling"
              value={formData.filling}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              {fillings.map((fil) => (
                <option key={fil} value={fil}>
                  {fil}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Exterior Frosting *
            </label>
            <select
              name="frosting"
              value={formData.frosting}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              {frostingStyles.map((fr) => (
                <option key={fr} value={fr}>
                  {fr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Color Palette Swatches */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2">
            Color Theme
          </label>
          <div className="flex flex-wrap gap-2">
            {colorThemes.map((theme) => {
              const active = formData.colorTheme === theme.name;
              return (
                <button
                  key={theme.name}
                  type="button"
                  onClick={() => onSelectColorTheme(theme.name)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-full border transition ${
                    active
                      ? "border-pink-600 bg-pink-50 text-pink-700"
                      : "border-gray-200 text-gray-600 hover:border-pink-300"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full ${theme.swatch}`}
                  />
                  <span>{theme.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl cursor-pointer">
          <input
            type="checkbox"
            name="eggless"
            checked={formData.eggless}
            onChange={onChange}
            className="w-4 h-4 accent-emerald-600 rounded"
          />
          <span>Bake 100% Eggless Sponge (+৳150)</span>
        </label>
      </div>

      {/* Step 3: Message, Toppers & Reference Image */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          3. Message on Cake, Toppers & Design Reference
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Piped Message on Cake
            </label>
            <input
              type="text"
              name="cakeMessage"
              value={formData.cakeMessage}
              onChange={onChange}
              placeholder="e.g. Happy 25th Birthday, Nusrat!"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Inspiration Photo URL (Optional)
            </label>
            <input
              type="url"
              name="referenceImage"
              value={formData.referenceImage}
              onChange={onChange}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>

        {/* Toppers & Add-ons */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2">
            Optional Toppers & Luxury Garnishes
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {addOnToppers.map((item) => {
              const checked = formData.selectedAddOns.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                    checked
                      ? "border-pink-600 bg-pink-50/70 text-pink-800"
                      : "border-gray-200 text-gray-700 hover:border-pink-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleAddOn(item.id)}
                      className="w-4 h-4 accent-pink-600 rounded"
                    />
                    <span>{item.label}</span>
                  </span>
                  <span className="text-pink-600">+৳{item.price}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Decoration Notes / Dietary Allergies
          </label>
          <textarea
            rows={3}
            name="specialInstructions"
            value={formData.specialInstructions}
            onChange={onChange}
            placeholder="Tell us about piping style, ribbon color, less sugar preference, or nut allergies..."
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
          />
        </div>
      </div>

      {/* Step 4: Customer & Delivery Details */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
          4. Contact & Delivery Schedule
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              name="customerName"
              required
              value={formData.customerName}
              onChange={onChange}
              placeholder="e.g. Shariful Amin"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={onChange}
              placeholder="017XXXXXXXX"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Delivery Date *
            </label>
            <input
              type="date"
              name="deliveryDate"
              required
              value={formData.deliveryDate}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Delivery Time Slot
            </label>
            <select
              name="deliverySlot"
              value={formData.deliverySlot}
              onChange={onChange}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
            >
              <option value="Morning (10:00 AM – 1:00 PM)">
                Morning (10:00 AM – 1:00 PM)
              </option>
              <option value="Afternoon (2:00 PM – 5:00 PM)">
                Afternoon (2:00 PM – 5:00 PM)
              </option>
              <option value="Evening (5:00 PM – 8:00 PM)">
                Evening (5:00 PM – 8:00 PM)
              </option>
              <option value="Midnight Surprise (11:30 PM)">
                Midnight Surprise (11:30 PM)
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Delivery Address *
            </label>
            <input
              type="text"
              name="deliveryArea"
              required
              value={formData.deliveryArea}
              onChange={onChange}
              placeholder="House, Road, Area (Chattogram)"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>
      </div>

      {/* Submit & Reset */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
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
          {loading ? "Submitting Design..." : "Submit Custom Order"}
        </button>
      </div>
    </form>
  );
};

export default CustomizeCakeFormComponent;