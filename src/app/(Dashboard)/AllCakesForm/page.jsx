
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

const AllCakesForm = () => {
  const [formData, setFormData] = useState({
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/cakes endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log("New Cake Data:", {
      ...formData,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
    });

    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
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
    });
    setSubmitted(false);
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
            Publish a new cake item to the cakeHouse store catalog.
          </p>
        </div>

        <Link
          href="/AllCakes"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View All Cakes
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>✅</span>
            <span>
              <strong>{formData.name || "Cake"}</strong> has been added to the catalog!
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


