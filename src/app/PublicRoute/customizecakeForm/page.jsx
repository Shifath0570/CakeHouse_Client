
"use client";

import React, { useState } from "react";
import CustomizeCakeFormComponent from "../../components/Public/CustomizeCakeForm/CustomizeCakeFormComponent";
import LiveCustomCakeSummary from "../../components/Public/CustomizeCakeForm/LiveCustomCakeSummary";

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

const initialFormState = {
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
};

const CustomizeCakeForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSelectColorTheme = (colorTheme) => {
    setFormData((prev) => ({
      ...prev,
      colorTheme,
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
    setFormData(initialFormState);
    setSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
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
        <CustomizeCakeFormComponent
          formData={formData}
          loading={loading}
          shapes={shapes}
          weights={weights}
          spongeFlavors={spongeFlavors}
          fillings={fillings}
          frostingStyles={frostingStyles}
          colorThemes={colorThemes}
          addOnToppers={addOnToppers}
          onChange={handleChange}
          onSelectColorTheme={handleSelectColorTheme}
          onToggleAddOn={toggleAddOn}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveCustomCakeSummary
          formData={formData}
          selectedWeightObj={selectedWeightObj}
          selectedShapeObj={selectedShapeObj}
          addOnsTotal={addOnsTotal}
          estimatedTotal={estimatedTotal}
        />
      </div>
    </div>
  );
};

export default CustomizeCakeForm;






