"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";

const initialReviews = [
  {
    id: "ORD-8504",
    customerName: "Nusrat Jahan",
    location: "GEC Circle, Chattogram",
    cakeOrdered: "Belgian Chocolate Truffle (2.0 lbs)",
    occasion: "Birthday",
    date: "2026-12-02",
    rating: 5,
    verified: true,
    published: true,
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
    published: true,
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
    published: true,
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
    id: "ORD-8495",
    customerName: "Tanvir Ahmed",
    location: "Nasirabad, Chattogram",
    cakeOrdered: "Ferrero Hazelnut Crunch (1.5 lbs)",
    occasion: "Graduation",
    date: "2026-11-26",
    rating: 4,
    verified: false,
    published: false,
    review:
      "Great hazelnut crunch and chocolate layers. Would love even more roasted hazelnut praline on top next time.",
    proofImage:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    deliveryNote: "Evening dispatch completed",
    freeCakeGift: {
      enabled: false,
      reward: "",
      voucherCode: "",
    },
  },
];

const occasionFilters = [
  "All",
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const CustomerReview = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [reviews, setReviews] = useState(initialReviews);
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [rewardsOnly, setRewardsOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth/signin");
    }
  }, [isPending, session, router]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="px-5 py-3 rounded-full bg-white border border-pink-100 text-sm font-semibold text-pink-600 shadow-sm">
          Verifying admin session...
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const filteredReviews = reviews.filter((item) => {
    const matchesOccasion =
      selectedOccasion === "All" || item.occasion === selectedOccasion;
    const matchesReward = !rewardsOnly || Boolean(item.freeCakeGift?.enabled);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.customerName.toLowerCase().includes(q) ||
      item.cakeOrdered.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      (item.freeCakeGift?.voucherCode || "").toLowerCase().includes(q);
    return matchesOccasion && matchesReward && matchesSearch;
  });

  const giftedCount = reviews.filter((r) => r.freeCakeGift?.enabled).length;
  const averageRating = reviews.length
    ? (
        reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length
      ).toFixed(1)
    : "0.0";

  const handleTogglePublished = (id) => {
    setReviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, published: !item.published } : item
      )
    );
  };

  const handleToggleVerified = (id) => {
    setReviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, verified: !item.verified } : item
      )
    );
  };

  const handleToggleFreeCakeGift = (id) => {
    setReviews((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const isEnabled = Boolean(item.freeCakeGift?.enabled);
        return {
          ...item,
          freeCakeGift: isEnabled
            ? { ...item.freeCakeGift, enabled: false }
            : {
                enabled: true,
                reward: item.freeCakeGift?.reward || "Free Bento Cake (0.5 lb)",
                voucherCode: item.freeCakeGift?.voucherCode || "REVIEWBENTO",
              },
        };
      })
    );
  };

  const handleDeleteReview = (id) => {
    setReviews((prev) => prev.filter((item) => item.id !== id));
    if (selectedReview?.id === id) setSelectedReview(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Private Admin • Reviews ({reviews.length})
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Manage <span className="text-pink-600">Customer Reviews</span> & Free Cakes
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Moderate photo proofs, toggle verification badges, and manage free cake reward vouchers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-xs font-bold">
            ★ {averageRating} Avg • 🎁 {giftedCount} Free Cake Gifts
          </div>

          <Link
            href="/CustomerReviewForm"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>✍️</span>
            <span>Add Review & Free Cake</span>
          </Link>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {occasionFilters.map((occ) => (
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
              checked={rewardsOnly}
              onChange={(e) => setRewardsOnly(e.target.checked)}
              className="w-3.5 h-3.5 accent-emerald-600 rounded"
            />
            <span>Free Cake Gifted</span>
          </label>
        </div>

        <div className="w-full lg:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search customer, order ID, code..."
            className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
          />
        </div>
      </div>

      {/* Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">⭐</span>
          <h3 className="text-lg font-bold text-gray-900">No reviews found</h3>
          <p className="text-sm text-gray-500">
            Try clearing your search or create a new review entry.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReviews.map((item) => {
            const hasGift = Boolean(item.freeCakeGift?.enabled);

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Proof Photo */}
                  <div className="relative h-52 w-full bg-pink-50 overflow-hidden">
                    <img
                      src={item.proofImage}
                      alt={item.cakeOrdered}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />

                    <button
                      type="button"
                      onClick={() => handleToggleVerified(item.id)}
                      title="Click to toggle verified badge"
                      className={`absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full shadow-sm transition ${
                        item.verified
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "bg-white/90 text-gray-600 hover:bg-white"
                      }`}
                    >
                      {item.verified ? `✓ Verified #${item.id}` : `Unverified #${item.id}`}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTogglePublished(item.id)}
                      className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full shadow-sm transition ${
                        item.published
                          ? "bg-pink-600 text-white hover:bg-pink-700"
                          : "bg-gray-800/80 text-gray-200 hover:bg-gray-900"
                      }`}
                    >
                      {item.published ? "Published" : "Draft"}
                    </button>

                    <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
                      {item.occasion}
                    </span>
                  </div>

                  {/* Content */}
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

                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                      &ldquo;{item.review}&rdquo;
                    </p>

                    {item.deliveryNote && (
                      <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl font-medium">
                        📦 {item.deliveryNote}
                      </p>
                    )}

                    {/* Free Cake Reward Box */}
                    {hasGift ? (
                      <div className="p-3 rounded-2xl bg-pink-50/80 border border-pink-100 text-pink-800 text-xs flex items-center justify-between gap-2">
                        <span className="font-semibold">
                          🎁 {item.freeCakeGift.reward}
                        </span>
                        {item.freeCakeGift.voucherCode && (
                          <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-pink-200 rounded-md text-pink-600 shrink-0">
                            {item.freeCakeGift.voucherCode}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-400">
                        No free cake reward attached
                      </div>
                    )}
                  </div>
                </div>

                {/* Admin Controls Footer */}
                <div className="px-5 pb-5 pt-3 border-t border-gray-100 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-gray-400">{item.location}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleFreeCakeGift(item.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition ${
                        hasGift
                          ? "text-amber-700 bg-amber-50 border-amber-200 hover:bg-amber-100"
                          : "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      {hasGift ? "Revoke Gift" : "+ Gift Free Cake"}
                    </button>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedReview(item)}
                      className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteReview(item.id)}
                      className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inspect Modal */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full bg-pink-50">
              <img
                src={selectedReview.proofImage}
                alt={selectedReview.cakeOrdered}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="px-3 py-1 font-semibold text-pink-600 bg-pink-50 rounded-full">
                  {selectedReview.occasion} • Order #{selectedReview.id}
                </span>
                <span className="text-gray-400">{selectedReview.date}</span>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  {selectedReview.cakeOrdered}
                </h2>
                <p className="text-xs text-gray-500">
                  {selectedReview.customerName} — {selectedReview.location}
                </p>
              </div>

              <div className="text-amber-400 text-base">
                {"★".repeat(selectedReview.rating)}
                <span className="text-gray-200">
                  {"★".repeat(5 - selectedReview.rating)}
                </span>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                &ldquo;{selectedReview.review}&rdquo;
              </p>

              {selectedReview.deliveryNote && (
                <p className="text-xs text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-2xl font-medium">
                  📦 {selectedReview.deliveryNote}
                </p>
              )}

              {selectedReview.freeCakeGift?.enabled && (
                <div className="p-3.5 rounded-2xl bg-pink-50 border border-pink-200 text-xs text-pink-800 space-y-1">
                  <p className="font-bold">
                    🎁 Free Cake Reward: {selectedReview.freeCakeGift.reward}
                  </p>
                  <p>
                    Voucher Code:{" "}
                    <span className="font-mono font-bold">
                      {selectedReview.freeCakeGift.voucherCode || "NONE"}
                    </span>
                  </p>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedReview(null)}
                  className="px-6 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerReview;





