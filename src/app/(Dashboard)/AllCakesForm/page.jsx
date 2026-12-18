
"use client";

import React, { useState } from "react";
import Link from "next/link";
import CakeFormComponent from "../../components/Dashboard/AllCakesForm/CakeFormComponent";
import LiveStorefrontPreview from "../../components/Dashboard/AllCakesForm/LiveStorefrontPreview";

const categories = ["Birthday", "Chocolate", "Wedding", "Cupcakes", "Fruit", "Custom"];
const badges = ["Bestseller", "Popular", "Fresh Today", "Chef's Pick", "Seasonal", "Premium"];
const weights = ["0.5 lbs", "1.0 lbs", "1.5 lbs", "2.0 lbs", "3.0 lbs", "5.0 lbs", "Box of 6", "Box of 12"];
const flavors = [
  "Belgian Chocolate",
  "Red Velvet",
  "Vanilla Bean",
  "Strawberry",
  "Salted Caramel",
  "Hazelnut",
  "Lemon Blueberry",
];

const initialFormState = {
  name: "",
  category: "Birthday",
  price: "",
  discountPrice: "",
  weight: "1.5 lbs",
  flavor: "Belgian Chocolate",
  badge: "Bestseller",
  image: "",
  description: "",
  ingredients: "",
  egglessAvailable: true,
  inStock: true,
  status: "pending",
};

const AllCakesForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setError("");

    const payload = {
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      discountPrice:
        formData.discountPrice !== "" && formData.discountPrice !== null
          ? Number(formData.discountPrice)
          : null,
      weight: formData.weight,
      flavor: formData.flavor,
      badge: formData.badge,
      image: formData.image.trim(),
      description: formData.description.trim(),
      ingredients: formData.ingredients.trim(),
      egglessAvailable: Boolean(formData.egglessAvailable),
      inStock: Boolean(formData.inStock),
      status: "pending",
    };

    try {
      const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiURL}/api/allcakes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to save cake.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong while saving the cake.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setSubmitted(false);
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Catalog Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add New <span className="text-pink-600">Cake</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            New cakes are saved as <strong>Pending</strong> until published from All Cakes.
          </p>
        </div>

        <Link
          href="/AllCakes"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View All Cakes
        </Link>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError("")}
            className="text-xs font-bold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>✅</span>
            <span>
              <strong>{formData.name || "Cake"}</strong> has been saved as{" "}
              <strong>Pending</strong>. Publish it from the All Cakes page.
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

      {/* Main Layout: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CakeFormComponent
          formData={formData}
          loading={loading}
          categories={categories}
          badges={badges}
          weights={weights}
          flavors={flavors}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveStorefrontPreview formData={formData} />
      </div>
    </div>
  );
};

export default AllCakesForm;






