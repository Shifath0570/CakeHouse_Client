
"use client";

import React, { useState } from "react";
import Link from "next/link";
import PublicOccasionFilterBar from "../../components/Public/OccasionsCake/PublicOccasionFilterBar";
import PublicOccasionDetailsModal from "../../components/Public/OccasionsCake/PublicOccasionDetailsModal";
import PublicOccasionCakeCard from "../../components/Public/OccasionsCake/PublicOccasionCakeCard";


const occasionCakesList = [
  {
    id: "OCC-201",
    name: "Velvet Rose & Gold Heart Cake",
    occasion: "Anniversary",
    price: 2100,
    weight: "2.0 lbs",
    freePerk: "Free Sparkler Candle + Custom Name Topper",
    image:
      "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=800&q=80",
    description:
      "Heart-shaped red velvet & cream cheese cake finished with edible gold leaf and fresh rose buttercream.",
    freeCakeOffer: {
      enabled: true,
      freeCake: "Free Bento Cake (0.5 lb)",
      minOrderAmount: 2000,
      promoCode: "FREEBENTO",
      freeDelivery: true,
    },
  },
  {
    id: "OCC-202",
    name: "Royal Floral Wedding Tier",
    occasion: "Wedding",
    price: 6800,
    weight: "5.0 lbs",
    freePerk: "Free Anniversary Mini Tier + Cake Stand Rental",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    description:
      "Elegant two-tier celebration cake crafted with Madagascar vanilla bean sponge and hand-piped blooms.",
    freeCakeOffer: {
      enabled: true,
      freeCake: "Free 4-Cupcake Tasting Box",
      minOrderAmount: 2500,
      promoCode: "PARTYBOX4",
      freeDelivery: true,
    },
  },
  {
    id: "OCC-203",
    name: "Pastel Cloud & Teddy Bear Cake",
    occasion: "Baby Shower",
    price: 2400,
    weight: "2.0 lbs",
    freePerk: "Free Handwritten Welcome Card + Confetti Box",
    image:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ee?auto=format&fit=crop&w=800&q=80",
    description:
      "Soft pastel vanilla cloud cake adorned with cute fondant teddy details and whipped vanilla bean frosting.",
    freeCakeOffer: {
      enabled: true,
      freeCake: "Free Mini Chocolate Cake (0.5 lb)",
      minOrderAmount: 1800,
      promoCode: "MINICHOCO",
      freeDelivery: false,
    },
  },
  {
    id: "OCC-204",
    name: "Midnight Birthday Truffle Crown",
    occasion: "Birthday",
    price: 1950,
    weight: "1.5 lbs",
    freePerk: "Free Gold Crown Topper + Birthday Candle",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    description:
      "Rich chocolate fudge birthday cake with glossy ganache drip and celebration toppers.",
    freeCakeOffer: {
      enabled: true,
      freeCake: "Free Celebration Cupcake Duo",
      minOrderAmount: 1500,
      promoCode: "SWEETDUO",
      freeDelivery: true,
    },
  },
  {
    id: "OCC-205",
    name: "Graduation Honours Berry Cake",
    occasion: "Graduation",
    price: 2250,
    weight: "2.0 lbs",
    freePerk: "Free Graduation Cap Topper + Congratulatory Card",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    description:
      "Light vanilla bean & berry layer cake decorated with fresh berries and crisp white buttercream.",
    freeCakeOffer: {
      enabled: true,
      freeCake: "Free Bento Cake (0.5 lb)",
      minOrderAmount: 2000,
      promoCode: "FREEBENTO",
      freeDelivery: false,
    },
  },
  {
    id: "OCC-206",
    name: "Executive Celebration Chocolate Box Cake",
    occasion: "Corporate",
    price: 3200,
    weight: "3.0 lbs",
    freePerk: "Free Logo Plaque + Office Serving Cutlery Set",
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    description:
      "Rich hazelnut & Belgian chocolate cake tailored for milestone launches, team wins, and client events.",
    freeCakeOffer: {
      enabled: true,
      freeCake: "Free 4-Cupcake Tasting Box",
      minOrderAmount: 2500,
      promoCode: "PARTYBOX4",
      freeDelivery: true,
    },
  },
];

const occasionsTabs = [
  "All",
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const PublicOccasionsCake = () => {
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [freebiesOnly, setFreebiesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [selectedCake, setSelectedCake] = useState(null);

  const filteredCakes = occasionCakesList.filter((cake) => {
    const matchesOccasion =
      selectedOccasion === "All" || cake.occasion === selectedOccasion;
    const matchesFreebie = !freebiesOnly || Boolean(cake.freeCakeOffer?.enabled);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      cake.name.toLowerCase().includes(q) ||
      cake.occasion.toLowerCase().includes(q) ||
      (cake.freeCakeOffer?.freeCake || "").toLowerCase().includes(q);
    return matchesOccasion && matchesFreebie && matchesSearch;
  });

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  const buildOrderLink = (cake) => {
    const params = new URLSearchParams({
      cakeId: cake.id,
      cake: cake.name,
      occasion: cake.occasion,
      weight: cake.weight,
      price: String(cake.price),
    });

    if (cake.freeCakeOffer?.enabled) {
      params.set("freeCake", cake.freeCakeOffer.freeCake);
      if (cake.freeCakeOffer.promoCode) {
        params.set("promoCode", cake.freeCakeOffer.promoCode);
      }
      if (cake.freeCakeOffer.freeDelivery) {
        params.set("freeDelivery", "true");
      }
    }

    return `/PublicRoute/customerorders?${params.toString()}`;
  };

  return (
    <section className="min-h-screen bg-pink-50/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Banner */}
        <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              Celebration Specials & Freebies
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Occasion Cakes with a{" "}
              <span className="text-pink-600">Free Cake Offer</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Celebrate birthdays, weddings, anniversaries, and baby showers—and claim a complimentary mini cake or tasting box on qualifying orders.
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
              Go to Order Form →
            </Link>
          </div>
        </div>

        {/* Occasion Tabs, Free Cake Filter & Search */}
        <PublicOccasionFilterBar
          occasionsTabs={occasionsTabs}
          selectedOccasion={selectedOccasion}
          onSelectOccasion={setSelectedOccasion}
          freebiesOnly={freebiesOnly}
          onToggleFreebiesOnly={setFreebiesOnly}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Occasion Cakes Grid */}
        {filteredCakes.length === 0 ? (
          <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
            <span className="text-4xl block">🎉</span>
            <h3 className="text-lg font-bold text-gray-900">No occasion cakes found</h3>
            <p className="text-sm text-gray-500">
              Try another occasion tab or search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCakes.map((cake) => (
              <PublicOccasionCakeCard
                key={cake.id}
                cake={cake}
                copiedCode={copiedCode}
                onCopyCode={handleCopyCode}
                onSelectCake={setSelectedCake}
                buildOrderLink={buildOrderLink}
              />
            ))}
          </div>
        )}
      </div>

      <PublicOccasionDetailsModal
        cake={selectedCake}
        copiedCode={copiedCode}
        onCopyCode={handleCopyCode}
        onClose={() => setSelectedCake(null)}
        buildOrderLink={buildOrderLink}
      />
    </section>
  );
};

export default PublicOccasionsCake;




