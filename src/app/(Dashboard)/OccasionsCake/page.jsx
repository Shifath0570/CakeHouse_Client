
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import OccasionCakeFilterSection from "../../components/Dashboard/OccasionCakes/OccasionCakeFilterSection";
import OccasionCakeCard from "../../components/Dashboard/OccasionCakes/OccasionCakeCard";
import OccasionCakeDetailsModal from "../../components/Dashboard/OccasionCakes/OccasionCakeDetailsModal";

const initialOccasionCakes = [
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
    active: true,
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
    active: true,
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
    active: true,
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
    active: false,
    freeCakeOffer: {
      enabled: false,
      freeCake: "",
      minOrderAmount: 0,
      promoCode: null,
      freeDelivery: false,
    },
  },
];

const occasionsList = [
  "All",
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const OccasionsCake = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [cakes, setCakes] = useState(initialOccasionCakes);
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [freebiesOnly, setFreebiesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewCake, setPreviewCake] = useState(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth/signin");
    }
  }, [isPending, session, router]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="px-5 py-3 rounded-full bg-white border border-pink-100 text-sm font-semibold text-pink-600 shadow-sm">
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const filteredCakes = cakes.filter((cake) => {
    const matchesOccasion =
      selectedOccasion === "All" || cake.occasion === selectedOccasion;
    const matchesFreebie = !freebiesOnly || Boolean(cake.freeCakeOffer?.enabled);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      cake.name.toLowerCase().includes(q) ||
      cake.occasion.toLowerCase().includes(q) ||
      (cake.freeCakeOffer?.freeCake || "").toLowerCase().includes(q) ||
      (cake.freeCakeOffer?.promoCode || "").toLowerCase().includes(q);
    return matchesOccasion && matchesFreebie && matchesSearch;
  });

  const activeFreebieCount = cakes.filter((c) => c.freeCakeOffer?.enabled).length;

  const handleToggleActive = (id) => {
    setCakes((prev) =>
      prev.map((cake) =>
        cake.id === id ? { ...cake, active: !cake.active } : cake
      )
    );
  };

  const handleToggleFreeCake = (id) => {
    setCakes((prev) =>
      prev.map((cake) => {
        if (cake.id !== id) return cake;
        const currentlyEnabled = Boolean(cake.freeCakeOffer?.enabled);
        return {
          ...cake,
          freeCakeOffer: currentlyEnabled
            ? { ...cake.freeCakeOffer, enabled: false }
            : {
                enabled: true,
                freeCake:
                  cake.freeCakeOffer?.freeCake || "Free Bento Cake (0.5 lb)",
                minOrderAmount: cake.freeCakeOffer?.minOrderAmount || 2000,
                promoCode: cake.freeCakeOffer?.promoCode || "FREEBENTO",
                freeDelivery: Boolean(cake.freeCakeOffer?.freeDelivery),
              },
        };
      })
    );
  };

  const handleDelete = (id) => {
    setCakes((prev) => prev.filter((cake) => cake.id !== id));
    if (previewCake?.id === id) setPreviewCake(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Private Admin • Occasions ({cakes.length})
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Manage <span className="text-pink-600">Occasion Cakes</span> & Freebies
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Control celebration cake listings, free cake offers, promo codes, and visibility.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold">
            🎁 {activeFreebieCount} Active Free Cake Offers
          </div>

          <Link
            href="/OccasionsCakeForm"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>➕</span>
            <span>Add Occasion Cake</span>
          </Link>
        </div>
      </div>

      {/* Filters & Search */}
      <OccasionCakeFilterSection
        occasionsList={occasionsList}
        selectedOccasion={selectedOccasion}
        onSelectOccasion={setSelectedOccasion}
        freebiesOnly={freebiesOnly}
        onToggleFreebiesOnly={setFreebiesOnly}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Occasions Cakes Grid */}
      {filteredCakes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">🎉</span>
          <h3 className="text-lg font-bold text-gray-900">No occasion cakes found</h3>
          <p className="text-sm text-gray-500">
            Adjust your filters or create a new occasion cake with a free offer.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCakes.map((cake) => (
            <OccasionCakeCard
              key={cake.id}
              cake={cake}
              onToggleActive={handleToggleActive}
              onToggleFreeCake={handleToggleFreeCake}
              onInspect={setPreviewCake}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <OccasionCakeDetailsModal
        cake={previewCake}
        onClose={() => setPreviewCake(null)}
      />
    </div>
  );
};

export default OccasionsCake;


