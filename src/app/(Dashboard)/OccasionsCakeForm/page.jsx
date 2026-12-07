
"use client";

import React, { useState } from "react";
import Link from "next/link";
import OccasionCakeFormComponent from "../../components/Dashboard/OccasionCakesForm/OccasionCakeFormComponent";
import LiveOccasionCardPreview from "../../components/Dashboard/OccasionCakesForm/LiveOccasionCardPreview";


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
  "3.0 lbs",
  "4.0 lbs",
  "5.0 lbs",
  "6.0 lbs",
];

const freeCakeOptions = [
  {
    label: "Free Bento Cake (0.5 lb)",
    value: "Free Bento Cake (0.5 lb)",
    minPrice: 2000,
    code: "FREEBENTO",
  },
  {
    label: "Free 4-Cupcake Tasting Box",
    value: "Free 4-Cupcake Tasting Box",
    minPrice: 2500,
    code: "PARTYBOX4",
  },
  {
    label: "Free Mini Chocolate Cake (0.5 lb)",
    value: "Free Mini Chocolate Cake (0.5 lb)",
    minPrice: 1800,
    code: "MINICHOCO",
  },
  {
    label: "Free Celebration Cupcake Duo",
    value: "Free Celebration Cupcake Duo",
    minPrice: 1500,
    code: "SWEETDUO",
  },
];

const OccasionsCakeForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    occasion: "Birthday",
    price: "",
    weight: "2.0 lbs",
    freePerk: "Free Sparkler Candle + Custom Name Topper",
    image: "",
    description: "",
    includeFreeCake: true,
    freeCakeType: freeCakeOptions[0].value,
    minOrderAmount: "2000",
    promoCode: "FREEBENTO",
    freeDelivery: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "freeCakeType") {
      const matchedOption = freeCakeOptions.find((opt) => opt.value === value);
      setFormData((prev) => ({
        ...prev,
        freeCakeType: value,
        minOrderAmount: matchedOption ? String(matchedOption.minPrice) : prev.minOrderAmount,
        promoCode: matchedOption ? matchedOption.code : prev.promoCode,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/occasions-cakes endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    const payload = {
      name: formData.name,
      occasion: formData.occasion,
      price: Number(formData.price),
      weight: formData.weight,
      freePerk: formData.freePerk,
      image: formData.image,
      description: formData.description,
      freeCakeOffer: formData.includeFreeCake
        ? {
            enabled: true,
            freeCake: formData.freeCakeType,
            minOrderAmount: Number(formData.minOrderAmount) || 0,
            promoCode: formData.promoCode.trim().toUpperCase() || null,
            freeDelivery: formData.freeDelivery,
          }
        : { enabled: false },
    };

    console.log("Occasion Cake Payload:", payload);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      occasion: "Birthday",
      price: "",
      weight: "2.0 lbs",
      freePerk: "Free Sparkler Candle + Custom Name Topper",
      image: "",
      description: "",
      includeFreeCake: true,
      freeCakeType: freeCakeOptions[0].value,
      minOrderAmount: "2000",
      promoCode: "FREEBENTO",
      freeDelivery: true,
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Occasions & Freebies
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add <span className="text-pink-600">Occasion Cake</span> & Free Offer
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Create celebration cakes and attach a complimentary free cake or bonus box offer.
          </p>
        </div>

        <Link
          href="/OccasionsCake"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View Occasion Cakes
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>🎁</span>
            <span>
              <strong>{formData.name || "Occasion Cake"}</strong> saved
              {formData.includeFreeCake ? ` with ${formData.freeCakeType}` : ""}!
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
          >
            Add Another
          </button>
        </div>
      )}

      {/* Main Content Split: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OccasionCakeFormComponent
          formData={formData}
          loading={loading}
          occasions={occasions}
          weights={weights}
          freeCakeOptions={freeCakeOptions}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveOccasionCardPreview formData={formData} />
      </div>
    </div>
  );
};

export default OccasionsCakeForm;



