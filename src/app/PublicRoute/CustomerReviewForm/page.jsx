
"use client";

import React, { useState } from "react";
import Link from "next/link";
import CustomerReviewFormComponent from "../../components/Dashboard/CustomerReviewForm/CustomerReviewFormComponent";
import LiveReviewCardPreview from "../../components/Dashboard/CustomerReviewForm/LiveReviewCardPreview";


const occasions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const freeCakeRewards = [
  {
    label: "Free Bento Cake (0.5 lb) on Next Order",
    value: "Free Bento Cake (0.5 lb)",
    code: "REVIEWBENTO",
  },
  {
    label: "Free 2-Piece Rose Swirl Cupcake Box",
    value: "Free 2-Piece Rose Swirl Cupcake Box",
    code: "SWEETTHANKS2",
  },
  {
    label: "Free Mini Chocolate Truffle Jar Cake",
    value: "Free Mini Chocolate Truffle Jar Cake",
    code: "CHOCOJARFREE",
  },
  {
    label: "Free Custom Name Topper + Sparkler",
    value: "Free Custom Name Topper + Sparkler",
    code: "PARTYPERK",
  },
];

const CustomerReviewForm = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    location: "",
    orderId: "",
    cakeOrdered: "",
    occasion: "Birthday",
    rating: 5,
    deliveryDate: "2026-12-02",
    proofImage: "",
    deliveryNote: "Verified Photo Proof • Delivered on time",
    review: "",
    verified: true,
    grantFreeCakeReward: true,
    freeCakeReward: freeCakeRewards[0].value,
    rewardCode: freeCakeRewards[0].code,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "freeCakeReward") {
      const matched = freeCakeRewards.find((item) => item.value === value);
      setFormData((prev) => ({
        ...prev,
        freeCakeReward: value,
        rewardCode: matched ? matched.code : prev.rewardCode,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/reviews endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    const payload = {
      id: formData.orderId.trim() || `ORD-${Math.floor(8500 + Math.random() * 499)}`,
      customerName: formData.customerName,
      location: formData.location || "Chattogram",
      cakeOrdered: formData.cakeOrdered,
      occasion: formData.occasion,
      date: formData.deliveryDate,
      rating: Number(formData.rating),
      verified: formData.verified,
      review: formData.review,
      proofImage: formData.proofImage,
      deliveryNote: formData.deliveryNote,
      freeCakeGift: formData.grantFreeCakeReward
        ? {
            enabled: true,
            reward: formData.freeCakeReward,
            voucherCode: formData.rewardCode.trim().toUpperCase(),
          }
        : { enabled: false },
    };

    console.log("New Customer Review & Free Cake Reward:", payload);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      customerName: "",
      location: "",
      orderId: "",
      cakeOrdered: "",
      occasion: "Birthday",
      rating: 5,
      deliveryDate: "2026-12-02",
      proofImage: "",
      deliveryNote: "Verified Photo Proof • Delivered on time",
      review: "",
      verified: true,
      grantFreeCakeReward: true,
      freeCakeReward: freeCakeRewards[0].value,
      rewardCode: freeCakeRewards[0].code,
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Social Proof & Rewards
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add <span className="text-pink-600">Customer Review</span> & Free Cake
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Publish verified delivery proofs and reward customers with a complimentary mini cake on their next order.
          </p>
        </div>

        <Link
          href="/CustomerReview"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View All Reviews
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>🎂</span>
            <span>
              Review from <strong>{formData.customerName || "Customer"}</strong> published
              {formData.grantFreeCakeReward
                ? ` with ${formData.freeCakeReward} (${formData.rewardCode})`
                : ""}
              !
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
        <CustomerReviewFormComponent
          formData={formData}
          loading={loading}
          occasions={occasions}
          freeCakeRewards={freeCakeRewards}
          onChange={handleChange}
          onRatingChange={handleRatingChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveReviewCardPreview formData={formData} />
      </div>
    </div>
  );
};

export default CustomerReviewForm;



