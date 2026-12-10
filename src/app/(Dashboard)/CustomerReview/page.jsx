
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import CustomerReviewFilterSection from "../../components/Dashboard/CustomerReview/CustomerReviewFilterSection";
import CustomerReviewCard from "../../components/Dashboard/CustomerReview/CustomerReviewCard";
import CustomerReviewDetailsModal from "../../components/Dashboard/CustomerReview/CustomerReviewDetailsModal";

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [rewardsOnly, setRewardsOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth/signin");
    }
  }, [isPending, session, router]);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (selectedOccasion !== "All") {
        params.set("occasion", selectedOccasion);
      }
      if (rewardsOnly) {
        params.set("rewardsOnly", "true");
      }
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }

      const queryString = params.toString();
      const url = queryString ? `/api/reviews?${queryString}` : "/api/reviews";

      const res = await fetch(url, {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch customer reviews.");
      }

      const list = Array.isArray(data) ? data : data.reviews;
      if (Array.isArray(list) && list.length > 0) {
        setReviews(list);
      } else if (
        selectedOccasion === "All" &&
        !rewardsOnly &&
        !searchQuery.trim()
      ) {
        setReviews(initialReviews);
      } else {
        setReviews([]);
      }
    } catch (err) {
      setError(err.message || "Could not load customer reviews.");
    } finally {
      setLoading(false);
    }
  }, [selectedOccasion, rewardsOnly, searchQuery]);

  useEffect(() => {
    if (!isPending && session) {
      fetchReviews();
    }
  }, [isPending, session, fetchReviews]);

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
      !q ||
      item.customerName?.toLowerCase().includes(q) ||
      item.cakeOrdered?.toLowerCase().includes(q) ||
      item.id?.toLowerCase().includes(q) ||
      item.location?.toLowerCase().includes(q) ||
      (item.freeCakeGift?.voucherCode || "").toLowerCase().includes(q);
    return matchesOccasion && matchesReward && matchesSearch;
  });

  const giftedCount = reviews.filter((r) => r.freeCakeGift?.enabled).length;
  const averageRating = reviews.length
    ? (
        reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length
      ).toFixed(1)
    : "0.0";

  const handleTogglePublished = async (id) => {
    const target = reviews.find((r) => (r._id || r.id) === id);
    if (!target) return;

    const nextPublished = !target.published;

    setReviews((prev) =>
      prev.map((item) =>
        (item._id || item.id) === id
          ? { ...item, published: nextPublished }
          : item
      )
    );

    try {
      await fetch(`/api/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: nextPublished }),
      });
    } catch {
      setReviews((prev) =>
        prev.map((item) =>
          (item._id || item.id) === id
            ? { ...item, published: !nextPublished }
            : item
        )
      );
    }
  };

  const handleToggleVerified = async (id) => {
    const target = reviews.find((r) => (r._id || r.id) === id);
    if (!target) return;

    const nextVerified = !target.verified;

    setReviews((prev) =>
      prev.map((item) =>
        (item._id || item.id) === id ? { ...item, verified: nextVerified } : item
      )
    );

    try {
      await fetch(`/api/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verified: nextVerified }),
      });
    } catch {
      setReviews((prev) =>
        prev.map((item) =>
          (item._id || item.id) === id
            ? { ...item, verified: !nextVerified }
            : item
        )
      );
    }
  };

  const handleToggleFreeCakeGift = async (id) => {
    const target = reviews.find((r) => (r._id || r.id) === id);
    if (!target) return;

    const isEnabled = Boolean(target.freeCakeGift?.enabled);
    const nextGift = isEnabled
      ? { ...target.freeCakeGift, enabled: false }
      : {
          enabled: true,
          reward: target.freeCakeGift?.reward || "Free Bento Cake (0.5 lb)",
          voucherCode: target.freeCakeGift?.voucherCode || "REVIEWBENTO",
        };

    setReviews((prev) =>
      prev.map((item) =>
        (item._id || item.id) === id
          ? { ...item, freeCakeGift: nextGift }
          : item
      )
    );

    try {
      await fetch(`/api/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ freeCakeGift: nextGift }),
      });
    } catch {
      setReviews((prev) =>
        prev.map((item) =>
          (item._id || item.id) === id
            ? { ...item, freeCakeGift: target.freeCakeGift }
            : item
        )
      );
    }
  };

  const handleDeleteReview = async (id) => {
    const previousReviews = reviews;
    setReviews((prev) => prev.filter((item) => (item._id || item.id) !== id));
    if ((selectedReview?._id || selectedReview?.id) === id) {
      setSelectedReview(null);
    }

    try {
      const res = await fetch(`/api/reviews/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to delete review");
      }
    } catch {
      setReviews(previousReviews);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Private Admin • Reviews ({filteredReviews.length})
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

          <button
            type="button"
            onClick={fetchReviews}
            className="px-4 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
          >
            ↻ Refresh
          </button>

          <Link
            href="/CustomerReviewForm"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>✍️</span>
            <span>Add Review & Free Cake</span>
          </Link>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-between text-sm">
          <span>⚠️ {error}</span>
          <button
            type="button"
            onClick={fetchReviews}
            className="text-xs font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <CustomerReviewFilterSection
        occasionFilters={occasionFilters}
        selectedOccasion={selectedOccasion}
        onSelectOccasion={setSelectedOccasion}
        rewardsOnly={rewardsOnly}
        onToggleRewardsOnly={setRewardsOnly}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Reviews Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 bg-white rounded-3xl border border-pink-100 p-6 animate-pulse space-y-4"
            >
              <div className="h-40 bg-pink-50 rounded-2xl" />
              <div className="h-4 bg-gray-100 rounded w-2/3" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : filteredReviews.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">⭐</span>
          <h3 className="text-lg font-bold text-gray-900">No reviews found</h3>
          <p className="text-sm text-gray-500">
            Try clearing your search or create a new review entry.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReviews.map((item) => (
            <CustomerReviewCard
              key={item._id || item.id}
              item={item}
              onToggleVerified={handleToggleVerified}
              onTogglePublished={handleTogglePublished}
              onToggleFreeCakeGift={handleToggleFreeCakeGift}
              onSelectReview={setSelectedReview}
              onDeleteReview={handleDeleteReview}
            />
          ))}
        </div>
      )}

      <CustomerReviewDetailsModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
      />
    </div>
  );
};

export default CustomerReview;



