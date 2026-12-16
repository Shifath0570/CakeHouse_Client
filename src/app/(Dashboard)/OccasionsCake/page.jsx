
"use client";

import React, { useCallback, useEffect, useState } from "react";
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [freebiesOnly, setFreebiesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewCake, setPreviewCake] = useState(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth/signin");
    }
  }, [isPending, session, router]);

  const fetchOccasionCakes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (selectedOccasion !== "All") {
        params.set("occasion", selectedOccasion);
      }
      if (freebiesOnly) {
        params.set("freebiesOnly", "true");
      }
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }

      const queryString = params.toString();
      const apiURL = process.env.NEXT_PUBLIC_API_URL;
      const url = queryString
        ? `${apiURL}/api/occasioncakes?${queryString}`
        : `${apiURL}/api/occasioncakes`;

      const res = await fetch(url, {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch occasion cakes.");
      }

      const list = Array.isArray(data) ? data : data.occasionCakes;
      if (Array.isArray(list) && list.length > 0) {
        setCakes(list);
      } else if (
        selectedOccasion === "All" &&
        !freebiesOnly &&
        !searchQuery.trim()
      ) {
        setCakes(initialOccasionCakes);
      } else {
        setCakes([]);
      }
    } catch (err) {
      setError(err.message || "Could not load occasion cakes.");
    } finally {
      setLoading(false);
    }
  }, [selectedOccasion, freebiesOnly, searchQuery]);

  useEffect(() => {
    if (!isPending && session) {
      fetchOccasionCakes();
    }
  }, [isPending, session, fetchOccasionCakes]);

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
      !q ||
      cake.name?.toLowerCase().includes(q) ||
      cake.occasion?.toLowerCase().includes(q) ||
      (cake.freeCakeOffer?.freeCake || "").toLowerCase().includes(q) ||
      (cake.freeCakeOffer?.promoCode || "").toLowerCase().includes(q);
    return matchesOccasion && matchesFreebie && matchesSearch;
  });

  const activeFreebieCount = cakes.filter((c) => c.freeCakeOffer?.enabled).length;

  const handleToggleActive = async (id) => {
    const target = cakes.find((c) => (c._id || c.id) === id);
    if (!target) return;

    const nextActive = !target.active;

    setCakes((prev) =>
      prev.map((cake) =>
        (cake._id || cake.id) === id ? { ...cake, active: nextActive } : cake
      )
    );

    try {
      await fetch(`/api/occasions-cakes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: nextActive }),
      });
    } catch {
      setCakes((prev) =>
        prev.map((cake) =>
          (cake._id || cake.id) === id ? { ...cake, active: !nextActive } : cake
        )
      );
    }
  };

  const handleToggleFreeCake = async (id) => {
    const target = cakes.find((c) => (c._id || c.id) === id);
    if (!target) return;

    const currentlyEnabled = Boolean(target.freeCakeOffer?.enabled);
    const nextOffer = currentlyEnabled
      ? { ...target.freeCakeOffer, enabled: false }
      : {
          enabled: true,
          freeCake: target.freeCakeOffer?.freeCake || "Free Bento Cake (0.5 lb)",
          minOrderAmount: target.freeCakeOffer?.minOrderAmount || 2000,
          promoCode: target.freeCakeOffer?.promoCode || "FREEBENTO",
          freeDelivery: Boolean(target.freeCakeOffer?.freeDelivery),
        };

    setCakes((prev) =>
      prev.map((cake) =>
        (cake._id || cake.id) === id
          ? { ...cake, freeCakeOffer: nextOffer }
          : cake
      )
    );

    try {
      await fetch(`/api/occasions-cakes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ freeCakeOffer: nextOffer }),
      });
    } catch {
      setCakes((prev) =>
        prev.map((cake) =>
          (cake._id || cake.id) === id
            ? { ...cake, freeCakeOffer: target.freeCakeOffer }
            : cake
        )
      );
    }
  };

  const handleDelete = async (id) => {
    const previousCakes = cakes;
    setCakes((prev) => prev.filter((cake) => (cake._id || cake.id) !== id));
    if ((previewCake?._id || previewCake?.id) === id) {
      setPreviewCake(null);
    }

    try {
      const res = await fetch(`/api/occasions-cakes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to delete occasion cake");
      }
    } catch {
      setCakes(previousCakes);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Private Admin • Occasions ({filteredCakes.length})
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

          <button
            type="button"
            onClick={fetchOccasionCakes}
            className="px-4 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
          >
            ↻ Refresh
          </button>

          <Link
            href="/OccasionsCakeForm"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>➕</span>
            <span>Add Occasion Cake</span>
          </Link>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-between text-sm">
          <span>⚠️ {error}</span>
          <button
            type="button"
            onClick={fetchOccasionCakes}
            className="text-xs font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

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
      ) : filteredCakes.length === 0 ? (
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
              key={cake._id || cake.id}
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




