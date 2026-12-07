
"use client";

import React, { useEffect, useState } from "react";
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
          {filteredReviews.map((item) => (
            <CustomerReviewCard
              key={item.id}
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


