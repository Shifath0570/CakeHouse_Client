
"use client";

import React, { useState } from "react";
import Link from "next/link";

const publicReviewsData = [
  {
    id: "ORD-8504",
    customerName: "Nusrat Jahan",
    location: "GEC Circle, Chattogram",
    cakeOrdered: "Belgian Chocolate Truffle (2.0 lbs)",
    occasion: "Birthday",
    date: "2026-12-02",
    rating: 5,
    verified: true,
    review:
      "The Belgian chocolate sponge was super moist and rich without being overly sweet. Delivered right on time before the birthday dinner!",
    proofImage:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Verified Photo Proof • Delivered on time",
    freeCakeGift: {
      enabled: true,
      reward: "Free Bento Cake (0.5 lb)",
      voucherCode: "REVIEWBENTO",
    },
  },
  {
    id: "ORD-8502",
    customerName: "Farhana Islam",
    location: "Agrabad, Chattogram",
    cakeOrdered: "Velvet Rose & Gold Heart Cake (2.0 lbs)",
    occasion: "Anniversary",
    date: "2026-12-01",
    rating: 5,
    verified: true,
    review:
      "Looked even better in person than in the photos. The gold accent and rose buttercream piping made our anniversary table extra special.",
    proofImage:
      "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Chilled safe-box handoff • Custom name piped cleanly",
    freeCakeGift: {
      enabled: true,
      reward: "Free 2-Piece Rose Swirl Cupcake Box",
      voucherCode: "SWEETTHANKS2",
    },
  },
  {
    id: "ORD-8499",
    customerName: "Sadia Rahman",
    location: "Khulshi, Chattogram",
    cakeOrdered: "Pastel Cloud & Teddy Bear Cake (2.0 lbs)",
    occasion: "Baby Shower",
    date: "2026-11-29",
    rating: 5,
    verified: true,
    review:
      "Every guest asked where we ordered the cake from. Soft vanilla frosting, neat detailing, and zero smudges after delivery.",
    proofImage:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ee?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Verified Photo Proof • Delivered on time",
    freeCakeGift: {
      enabled: true,
      reward: "Free Mini Chocolate Truffle Jar Cake",
      voucherCode: "CHOCOJARFREE",
    },
  },
  {
    id: "ORD-8496",
    customerName: "Rafiul Karim",
    location: "Nasirabad, Chattogram",
    cakeOrdered: "Ferrero Hazelnut Crunch (1.5 lbs)",
    occasion: "Graduation",
    date: "2026-11-27",
    rating: 5,
    verified: true,
    review:
      "Crunchy hazelnut praline with silky ganache—everyone at our graduation party finished the whole cake in ten minutes!",
    proofImage:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Verified Photo Proof • Delivered on time",
    freeCakeGift: {
      enabled: true,
      reward: "Free Custom Name Topper + Sparkler",
      voucherCode: "PARTYPERK",
    },
  },
  {
    id: "ORD-8491",
    customerName: "Dr. Mahbub Alam",
    location: "Panchlaish, Chattogram",
    cakeOrdered: "Royal Floral Wedding Tier (5.0 lbs)",
    occasion: "Wedding",
    date: "2026-11-24",
    rating: 5,
    verified: true,
    review:
      "Two-tier Madagascar vanilla sponge arrived chilled and spotless. The hand-piped floral work matched our reception stage colors.",
    proofImage:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Chilled safe-box handoff • Venue setup verified",
    freeCakeGift: {
      enabled: true,
      reward: "Free Bento Cake (0.5 lb)",
      voucherCode: "REVIEWBENTO",
    },
  },
  {
    id: "ORD-8487",
    customerName: "Tasnim Chowdhury",
    location: "Halishahar, Chattogram",
    cakeOrdered: "Executive Celebration Chocolate Box Cake (3.0 lbs)",
    occasion: "Corporate",
    date: "2026-11-20",
    rating: 5,
    verified: true,
    review:
      "Ordered for our product launch celebration. Clean edible branding, rich chocolate layers, and prompt afternoon delivery.",
    proofImage:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Verified Photo Proof • Delivered on time",
    freeCakeGift: {
      enabled: false,
      reward: "",
      voucherCode: "",
    },
  },
];

const occasionTabs = [
  "All",
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const PublicCustomerReviews = () => {
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCode, setCopiedCode] = useState("");

  const filteredReviews = publicReviewsData.filter((item) => {
    const matchesOccasion =
      selectedOccasion === "All" || item.occasion === selectedOccasion;
    const matchesVerified = !verifiedOnly || item.verified;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.customerName.toLowerCase().includes(q) ||
      item.cakeOrdered.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.review.toLowerCase().includes(q);
    return matchesOccasion && matchesVerified && matchesSearch;
  });

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  const getOrderSimilarLink = (item) => {
    const params = new URLSearchParams({
      cake: item.cakeOrdered,
      occasion: item.occasion,
    });
    if (item.freeCakeGift?.enabled && item.freeCakeGift.voucherCode) {
      params.set("promoCode", item.freeCakeGift.voucherCode);
      params.set("freeCake", item.freeCakeGift.reward);
    }
    return `/PublicRoute/customerorders?${params.toString()}`;
  };

  return (
    <section className="min-h-screen bg-pink-50/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Header */}
        <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              Verified Delivery Proofs • 4.9 ★ Rating
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Real Celebrations &{" "}
              <span className="text-pink-600">Customer Reviews</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Every cake shown below was baked fresh at cakeHouse and photographed upon delivery—plus share your photo review to unlock a free mini cake reward.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/PublicRoute/allcakes"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
            >
              Browse All Cakes
            </Link>
            <Link
              href="/PublicRoute/customerorders"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
            >
              Order Your Cake →
            </Link>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {occasionTabs.map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setSelectedOccasion(occ)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition ${
                  selectedOccasion === occ
                    ? "bg-pink-600 text-white shadow-sm"
                    : "bg-pink-50/70 text-gray-600 hover:bg-pink-100 hover:text-pink-600"
                }`}
              >
                {occ}
              </button>
            ))}

            <label className="inline-flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="w-3.5 h-3.5 accent-emerald-600 rounded"
              />
              <span>Verified Orders Only</span>
            </label>
          </div>

          <div className="w-full lg:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cake, area, or review..."
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>

        {/* Reviews Card Grid */}
        {filteredReviews.length === 0 ? (
          <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
            <span className="text-4xl block">⭐</span>
            <h3 className="text-lg font-bold text-gray-900">No matching reviews found</h3>
            <p className="text-sm text-gray-500">
              Try another occasion filter or search keyword.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredReviews.map((item) => {
              const hasFreeCakeGift = Boolean(item.freeCakeGift?.enabled);
              const voucherCode = item.freeCakeGift?.voucherCode;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Delivered Cake Proof Photo */}
                    <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
                      <img
                        src={item.proofImage}
                        alt={item.cakeOrdered}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />

                      {item.verified && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-emerald-600 text-white rounded-full shadow-sm">
                          ✓ Verified Order #{item.id}
                        </span>
                      )}

                      <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
                        {item.occasion}
                      </span>
                    </div>

                    {/* Review Body */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="text-amber-400 text-sm tracking-wide">
                          {"★".repeat(item.rating)}
                          <span className="text-gray-200">
                            {"★".repeat(5 - item.rating)}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">{item.date}</span>
                      </div>

                      <h2 className="text-base font-bold text-gray-900">
                        {item.cakeOrdered}
                      </h2>

                      <p className="text-xs text-gray-600 leading-relaxed">
                        &ldquo;{item.review}&rdquo;
                      </p>

                      {item.deliveryNote && (
                        <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl font-medium">
                          📦 {item.deliveryNote}
                        </p>
                      )}

                      {/* Free Cake Thank-You Reward Badge */}
                      {hasFreeCakeGift && (
                        <div className="p-3 rounded-2xl bg-pink-50/80 border border-pink-100 text-pink-800 text-xs flex items-center justify-between gap-2">
                          <span className="font-semibold">
                            🎁 Gifted: {item.freeCakeGift.reward}
                          </span>

                          {voucherCode && (
                            <button
                              type="button"
                              onClick={() => handleCopyCode(voucherCode)}
                              title="Click to copy voucher code"
                              className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-pink-200 rounded-md text-pink-600 hover:bg-pink-100 transition shrink-0"
                            >
                              {copiedCode === voucherCode ? "Copied!" : voucherCode}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Customer Info & Order Similar Link */}
                  <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-gray-400">{item.location}</p>
                    </div>

                    <Link
                      href={getOrderSimilarLink(item)}
                      className="px-4 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-600 hover:text-white hover:border-pink-600 transition"
                    >
                      Order Similar →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default PublicCustomerReviews;




