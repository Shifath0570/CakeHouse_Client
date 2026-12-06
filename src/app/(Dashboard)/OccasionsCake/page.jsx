"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";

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
      <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {occasionsList.map((occ) => (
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
              checked={freebiesOnly}
              onChange={(e) => setFreebiesOnly(e.target.checked)}
              className="w-3.5 h-3.5 accent-emerald-600 rounded"
            />
            <span>Free Cake Only</span>
          </label>
        </div>

        <div className="w-full lg:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cake, occasion, code..."
            className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
          />
        </div>
      </div>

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
          {filteredCakes.map((cake) => {
            const hasFreeCake = Boolean(cake.freeCakeOffer?.enabled);

            return (
              <div
                key={cake.id}
                className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />

                    <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
                      {cake.occasion}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleToggleActive(cake.id)}
                      className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full shadow-sm transition ${
                        cake.active
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "bg-gray-800/80 text-gray-200 hover:bg-gray-900"
                      }`}
                    >
                      {cake.active ? "● Live" : "○ Hidden"}
                    </button>

                    <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
                      {cake.weight}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <h2 className="text-lg font-bold text-gray-900">{cake.name}</h2>

                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {cake.description}
                    </p>

                    {/* Free Cake Offer Box */}
                    {hasFreeCake ? (
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold flex items-center gap-1.5">
                            <span>🎂</span>
                            <span>{cake.freeCakeOffer.freeCake}</span>
                          </span>
                          {cake.freeCakeOffer.promoCode && (
                            <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-emerald-200 rounded-md text-emerald-700">
                              {cake.freeCakeOffer.promoCode}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-emerald-600">
                          Min order: ৳
                          {Number(cake.freeCakeOffer.minOrderAmount || 0).toLocaleString()}
                          {cake.freeCakeOffer.freeDelivery ? " • Free Delivery" : ""}
                        </p>
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-400">
                        No free cake offer attached
                      </div>
                    )}

                    {/* Accessory Perk */}
                    {cake.freePerk && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 text-pink-700 text-xs font-medium">
                        <span>🎁</span>
                        <span className="truncate">{cake.freePerk}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Admin Controls Footer */}
                <div className="px-5 pb-5 pt-3 border-t border-gray-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-gray-400 block">Price</span>
                      <span className="text-lg font-extrabold text-gray-900">
                        ৳{Number(cake.price).toLocaleString()}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleFreeCake(cake.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition ${
                        hasFreeCake
                          ? "text-amber-700 bg-amber-50 border-amber-200 hover:bg-amber-100"
                          : "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      {hasFreeCake ? "Disable Freebie" : "+ Enable Freebie"}
                    </button>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewCake(cake)}
                      className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cake.id)}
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
      {previewCake && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setPreviewCake(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full bg-pink-50">
              <img
                src={previewCake.image}
                alt={previewCake.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewCake(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
                  {previewCake.occasion} • {previewCake.weight}
                </span>
                <span className="text-lg font-extrabold text-gray-900">
                  ৳{Number(previewCake.price).toLocaleString()}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900">
                {previewCake.name}
              </h2>

              <p className="text-sm text-gray-600 leading-relaxed">
                {previewCake.description}
              </p>

              {previewCake.freeCakeOffer?.enabled && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-1">
                  <p className="font-bold">
                    🎂 Free Cake Offer: {previewCake.freeCakeOffer.freeCake}
                  </p>
                  <p>
                    Min Order: ৳
                    {Number(previewCake.freeCakeOffer.minOrderAmount || 0).toLocaleString()}{" "}
                    • Promo Code:{" "}
                    <span className="font-mono font-bold">
                      {previewCake.freeCakeOffer.promoCode || "NONE"}
                    </span>
                    {previewCake.freeCakeOffer.freeDelivery ? " • Free Delivery Included" : ""}
                  </p>
                </div>
              )}

              {previewCake.freePerk && (
                <p className="text-xs text-pink-700 bg-pink-50 px-3.5 py-2 rounded-2xl font-medium">
                  🎁 Extra Perk: {previewCake.freePerk}
                </p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewCake(null)}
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

export default OccasionsCake;




