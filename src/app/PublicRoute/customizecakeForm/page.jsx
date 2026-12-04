"use client";

import React, { useState } from "react";
import Link from "next/link";

const shapes = [
  { label: "Round Classic", extra: 0 },
  { label: "Heart Shape", extra: 200 },
  { label: "Square Tier", extra: 250 },
  { label: "Two-Tier Luxury", extra: 1200 },
  { label: "Bento Mini Box", extra: -400 },
];

const weights = [
  { label: "0.5 lb (Bento)", basePrice: 850 },
  { label: "1.0 lb", basePrice: 1350 },
  { label: "1.5 lbs", basePrice: 1850 },
  { label: "2.0 lbs", basePrice: 2350 },
  { label: "3.0 lbs", basePrice: 3400 },
  { label: "5.0 lbs (2-Tier)", basePrice: 5600 },
];

const spongeFlavors = [
  "Belgian Dark Chocolate",
  "Classic Red Velvet",
  "Madagascar Vanilla Bean",
  "Fresh Strawberry Cream",
  "Salted Caramel Butterscotch",
  "Ferrero Hazelnut Praline",
  "Lemon Blueberry Zest",
];

const fillings = [
  "Silky Chocolate Ganache",
  "Whipped Cream Cheese",
  "Fresh Strawberry Compote",
  "Roasted Hazelnut Crunch",
  "Salted Caramel Drizzle",
  "Vanilla Bean Custard",
];

const frostingStyles = [
  "Smooth Swiss Buttercream",
  "Whipped Fresh Cream",
  "Rich Chocolate Drip",
  "Vintage Lambeth Piping",
  "Semi-Naked Floral Finish",
  "Fondant Theme Sculpting",
];

const colorThemes = [
  { name: "Blush Pink & Gold", swatch: "bg-pink-400" },
  { name: "Ivory White & Pastel", swatch: "bg-amber-100 border border-gray-300" },
  { name: "Midnight Chocolate", swatch: "bg-stone-800" },
  { name: "Sky Blue & Cloud", swatch: "bg-sky-400" },
  { name: "Lavender & Silver", swatch: "bg-purple-400" },
  { name: "Sage Green & Cream", swatch: "bg-emerald-500" },
];

const addOnToppers = [
  { id: "sparkler", label: "Gold Sparkler Candle", price: 80 },
  { id: "acrylic", label: "Custom Acrylic Name Topper", price: 220 },
  { id: "macarons", label: "4 French Macarons Crown", price: 320 },
  { id: "roses", label: "Fresh Edible Garden Roses", price: 280 },
  { id: "ferrero", label: "6 Ferrero Rocher Chocolates", price: 350 },
];

const CustomizeCakeForm = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    occasion: "Birthday",
    shape: "Round Classic",
    weight: "1.5 lbs",
    flavor: "Belgian Dark Chocolate",
    filling: "Silky Chocolate Ganache",
    frosting: "Smooth Swiss Buttercream",
    colorTheme: "Blush Pink & Gold",
    cakeMessage: "",
    referenceImage: "",
    specialInstructions: "",
    deliveryDate: "2026-12-06",
    deliverySlot: "Evening (5:00 PM – 8:00 PM)",
    deliveryArea: "GEC Circle, Chattogram",
    eggless: false,
    selectedAddOns: ["sparkler"],
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleAddOn = (id) => {
    setFormData((prev) => ({
      ...prev,
      selectedAddOns: prev.selectedAddOns.includes(id)
        ? prev.selectedAddOns.filter((item) => item !== id)
        : [...prev.selectedAddOns, id],
    }));
  };

  // Dynamic Price Calculation
  const selectedWeightObj =
    weights.find((w) => w.label === formData.weight) || weights[2];
  const selectedShapeObj =
    shapes.find((s) => s.label === formData.shape) || shapes[0];
  const addOnsTotal = formData.selectedAddOns.reduce((sum, id) => {
    const found = addOnToppers.find((item) => item.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const egglessFee = formData.eggless ? 150 : 0;
  const estimatedTotal = Math.max(
    650,
    selectedWeightObj.basePrice +
      selectedShapeObj.extra +
      addOnsTotal +
      egglessFee
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/custom-cakes endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    const payload = {
      id: `CUST-${Math.floor(4100 + Math.random() * 899)}`,
      ...formData,
      addOns: addOnToppers.filter((item) =>
        formData.selectedAddOns.includes(item.id)
      ),
      estimatedPrice: estimatedTotal,
      status: "Pending Confirmation",
    };

    console.log("Custom Cake Order Payload:", payload);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      customerName: "",
      phone: "",
      occasion: "Birthday",
      shape: "Round Classic",
      weight: "1.5 lbs",
      flavor: "Belgian Dark Chocolate",
      filling: "Silky Chocolate Ganache",
      frosting: "Smooth Swiss Buttercream",
      colorTheme: "Blush Pink & Gold",
      cakeMessage: "",
      referenceImage: "",
      specialInstructions: "",
      deliveryDate: "2026-12-06",
      deliverySlot: "Evening (5:00 PM – 8:00 PM)",
      deliveryArea: "GEC Circle, Chattogram",
      eggless: false,
      selectedAddOns: ["sparkler"],
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Bespoke Bakery Studio
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Customize Your <span className="text-pink-600">Dream Cake</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Pick your sponge, filling, frosting style, toppers, and message—we bake it fresh to order.
          </p>
        </div>

        <Link
          href="/PublicRoute/allcakes"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← Ready-Made Menu
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>🎂</span>
            <span>
              Custom cake request submitted for{" "}
              <strong>{formData.customerName || "Customer"}</strong> (Est.{" "}
              <strong>৳{estimatedTotal.toLocaleString()}</strong>)! Our pastry team will call to confirm design details.
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900 self-start sm:self-center"
          >
            Design Another
          </button>
        </div>
      )}

      {/* Main Layout: Customizer Form (Left 2/3) + Live Spec & Price Summary (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          colorTheme: theme.name,
                        }))
                      }
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-full border transition ${
                        active
                          ? "border-pink-600 bg-pink-50 text-pink-700"
                          : "border-gray-200 text-gray-600 hover:border-pink-300"
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full ${theme.swatch}`} />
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
                onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                          onChange={() => toggleAddOn(item.id)}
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
                onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
              onClick={handleReset}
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

        {/* Live Cake Blueprint & Price Estimator */}
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
            Live Custom Cake Summary
          </p>

          <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
            <div className="relative h-52 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
              {formData.referenceImage ? (
                <img
                  src={formData.referenceImage}
                  alt="Custom Cake Inspiration"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-pink-400 space-y-1 px-4">
                  <span className="text-4xl block">🎨</span>
                  <span className="text-xs font-semibold block">
                    {formData.shape} • {formData.weight}
                  </span>
                  <span className="text-[11px] text-pink-300">
                    Paste a reference photo URL to preview inspiration
                  </span>
                </div>
              )}

              <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
                {formData.occasion}
              </span>
              {formData.eggless && (
                <span className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold bg-emerald-600 text-white rounded-full shadow-sm">
                  Eggless
                </span>
              )}
            </div>

            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-gray-900">
                  Custom {formData.flavor}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {formData.shape} ({formData.weight}) • {formData.colorTheme}
                </p>
              </div>

              <div className="space-y-2 text-xs text-gray-600 bg-pink-50/50 border border-pink-100 rounded-2xl p-3.5">
                <div className="flex justify-between">
                  <span className="text-gray-400">Filling:</span>
                  <span className="font-semibold text-gray-800">{formData.filling}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Frosting:</span>
                  <span className="font-semibold text-gray-800">{formData.frosting}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery:</span>
                  <span className="font-semibold text-gray-800">{formData.deliveryDate}</span>
                </div>
                {formData.cakeMessage && (
                  <div className="pt-1.5 border-t border-pink-100">
                    <span className="text-gray-400 block">Cake Message:</span>
                    <span className="font-semibold text-pink-600">
                      &ldquo;{formData.cakeMessage}&rdquo;
                    </span>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Base ({formData.weight})</span>
                  <span>৳{selectedWeightObj.basePrice.toLocaleString()}</span>
                </div>
                {selectedShapeObj.extra !== 0 && (
                  <div className="flex justify-between text-gray-500">
                    <span>Shape ({formData.shape})</span>
                    <span>
                      {selectedShapeObj.extra > 0
                        ? `+৳${selectedShapeObj.extra}`
                        : `-৳${Math.abs(selectedShapeObj.extra)}`}
                    </span>
                  </div>
                )}
                {addOnsTotal > 0 && (
                  <div className="flex justify-between text-gray-500">
                    <span>Toppers & Add-ons ({formData.selectedAddOns.length})</span>
                    <span>+৳{addOnsTotal.toLocaleString()}</span>
                  </div>
                )}
                {formData.eggless && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Eggless Sponge</span>
                    <span>+৳150</span>
                  </div>
                )}

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900">Estimated Total</span>
                  <span className="text-xl font-extrabold text-pink-600">
                    ৳{estimatedTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizeCakeForm;








