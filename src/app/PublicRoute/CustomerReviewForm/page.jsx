
"use client";

import React, { useState } from "react";
import Link from "next/link";
import CustomerReviewFormComponent from "../../components/Public/CustomerReviewForm/CustomerReviewFormComponent";
import LiveReviewCardPreview from "../../components/Public/CustomerReviewForm/LiveReviewCardPreview";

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
    deliveryDate: "2026-12-09",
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
      deliveryDate: "2026-12-09",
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
    <section className="min-h-screen bg-pink-50/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              Social Proof & Rewards
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Share Your <span className="text-pink-600">Cake Review</span> & Free Gift
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Post your delivered cake photo and feedback to unlock a complimentary mini cake voucher on your next order.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/PublicRoute/customerreviews"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
            >
              ← All Customer Reviews
            </Link>
            <Link
              href="/PublicRoute/allcakes"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
            >
              Browse Cakes →
            </Link>
          </div>
        </div>

        {/* Success Banner */}
        {submitted && (
          <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2 font-medium">
              <span>🎂</span>
              <span>
                Thank you, <strong>{formData.customerName || "Customer"}</strong>! Your review has been submitted
                {formData.grantFreeCakeReward
                  ? ` with ${formData.freeCakeReward} (${formData.rewardCode})`
                  : ""}
                .
              </span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="self-start sm:self-center text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
            >
              Submit Another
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
    </section>
  );
};

export default CustomerReviewForm;


