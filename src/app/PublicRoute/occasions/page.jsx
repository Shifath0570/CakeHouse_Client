// "use client";

// import React, { useState } from "react";
// import Link from "next/link";

// const freeOffers = [
//   {
//     id: 1,
//     badge: "FREE GIFT",
//     title: "Free Sparkler Candle & Custom Topper",
//     description: "Included free with every Birthday or Anniversary cake above 1.5 lbs.",
//     code: "SWEETGIFT",
//     icon: "✨",
//   },
//   {
//     id: 2,
//     badge: "FREE DELIVERY",
//     title: "Complimentary Same-Day City Delivery",
//     description: "Zero delivery charges on all celebration orders over ৳2,000.",
//     code: "FREEDELIVERY",
//     icon: "🚚",
//   },
//   {
//     id: 3,
//     badge: "BONUS BOX",
//     title: "4 Free Assorted Mini Cupcakes",
//     description: "Order any 2-tier Wedding or Corporate event cake and get a tasting box free.",
//     code: "PARTYBOX4",
//     icon: "🧁",
//   },
// ];

// const occasionCakes = [
//   {
//     id: 101,
//     occasion: "Birthday",
//     name: "Confetti Berry Blast Birthday Cake",
//     price: 1750,
//     weight: "1.5 lbs",
//     freePerk: "Free Sparkler Candle + Name Topper",
//     description: "Vanilla bean sponge loaded with rainbow sprinkles, strawberry cream, and white chocolate drip.",
//     image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: 102,
//     occasion: "Anniversary",
//     name: "Velvet Rose & Gold Heart Cake",
//     price: 2100,
//     weight: "2.0 lbs",
//     freePerk: "Free Handwritten Love Card + Rose Petals",
//     description: "Heart-shaped red velvet cake finished with silky mascarpone frosting and edible 24k gold flakes.",
//     image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: 103,
//     occasion: "Wedding",
//     name: "Ivory Lace Three-Tier Grandeur",
//     price: 8500,
//     weight: "6.0 lbs",
//     freePerk: "Free 4-Cupcake Tasting Box + Setup",
//     description: "Almond champagne and Belgian chocolate tiers draped in handcrafted sugar flowers.",
//     image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: 104,
//     occasion: "Baby Shower",
//     name: "Pastel Cloud & Teddy Bear Cake",
//     price: 2400,
//     weight: "2.0 lbs",
//     freePerk: "Free 'Oh Baby' Acrylic Topper",
//     description: "Soft blueberry & vanilla sponge decorated with pastel Swiss meringue buttercream clouds.",
//     image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: 105,
//     occasion: "Graduation",
//     name: "Midnight Mocha Achievement Cake",
//     price: 1950,
//     weight: "2.0 lbs",
//     freePerk: "Free Custom Graduation Cap Topper",
//     description: "Rich espresso chocolate fudge cake topped with dark ganache and gold-dusted truffles.",
//     image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: 106,
//     occasion: "Birthday",
//     name: "Choco-Caramel Crunch Fiesta",
//     price: 1890,
//     weight: "1.5 lbs",
//     freePerk: "Free Number Candle + Greeting Card",
//     description: "Double chocolate sponge layered with salted caramel, roasted hazelnuts, and crispy wafer.",
//     image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
//   },
// ];

// const occasionTabs = ["All", "Birthday", "Anniversary", "Wedding", "Baby Shower", "Graduation"];

// export default function Occasions() {
//   const [activeOccasion, setActiveOccasion] = useState("All");
//   const [copiedCode, setCopiedCode] = useState("");

//   const handleCopyCode = (code) => {
//     navigator.clipboard.writeText(code);
//     setCopiedCode(code);
//     setTimeout(() => setCopiedCode(""), 2000);
//   };

//   const filteredCakes =
//     activeOccasion === "All"
//       ? occasionCakes
//       : occasionCakes.filter((item) => item.occasion === activeOccasion);

//   return (
//     <section className="min-h-screen bg-pink-50/30 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto space-y-12">

//         {/* Page Header */}
//         <div className="text-center max-w-2xl mx-auto space-y-3">
//           <span className="inline-block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
//             Celebrate Every Milestone
//           </span>
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
//             Shop Cakes by <span className="text-pink-600">Occasion</span>
//           </h1>
//           <p className="text-sm sm:text-base text-gray-500">
//             Curated designs for birthdays, weddings, anniversaries, and graduations—complete with complimentary celebration extras.
//           </p>
//         </div>

//         {/* Free Offers Banner Section */}
//         <div className="bg-gradient-to-r from-pink-600 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-md space-y-6">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
//             <div>
//               <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
//                 <span>🎁</span> Complimentary Celebration Offers
//               </h2>
//               <p className="text-pink-100 text-sm mt-1">
//                 Claim a free gift or delivery perk when ordering any occasion cake today.
//               </p>
//             </div>
//             <span className="inline-block self-start sm:self-center px-3 py-1 text-xs font-bold uppercase tracking-wider bg-white/20 rounded-full">
//               Limited Time Perks
//             </span>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {freeOffers.map((offer) => (
//               <div
//                 key={offer.id}
//                 className="bg-white text-gray-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-sm"
//               >
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-2xl">{offer.icon}</span>
//                     <span className="px-2.5 py-0.5 text-xs font-bold text-pink-600 bg-pink-100 rounded-full">
//                       {offer.badge}
//                     </span>
//                   </div>
//                   <h3 className="font-bold text-base text-gray-900">{offer.title}</h3>
//                   <p className="text-xs text-gray-500 leading-relaxed">{offer.description}</p>
//                 </div>

//                 <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
//                   <span className="text-xs font-mono font-bold text-gray-700 bg-gray-100 px-2.5 py-1 rounded-md">
//                     {offer.code}
//                   </span>
//                   <button
//                     onClick={() => handleCopyCode(offer.code)}
//                     className="text-xs font-semibold text-pink-600 hover:text-pink-700 transition"
//                   >
//                     {copiedCode === offer.code ? "Copied!" : "Copy Code"}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Occasion Filter Tabs */}
//         <div className="flex flex-wrap justify-center gap-2.5">
//           {occasionTabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveOccasion(tab)}
//               className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
//                 activeOccasion === tab
//                   ? "bg-pink-600 text-white shadow-sm"
//                   : "bg-white text-gray-700 border border-pink-100 hover:bg-pink-50 hover:text-pink-600"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* Occasion Cakes Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredCakes.map((cake) => (
//             <div
//               key={cake.id}
//               className="group bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
//             >
//               {/* Image */}
//               <div className="relative h-56 w-full overflow-hidden bg-pink-50">
//                 <img
//                   src={cake.image}
//                   alt={cake.name}
//                   className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//                 />
//                 <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
//                   {cake.occasion}
//                 </span>
//                 <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
//                   {cake.weight}
//                 </span>
//               </div>

//               {/* Content */}
//               <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
//                 <div className="space-y-2">
//                   <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition">
//                     {cake.name}
//                   </h3>
//                   <p className="text-xs text-gray-500 leading-relaxed">
//                     {cake.description}
//                   </p>

//                   {/* Included Free Perk Pill */}
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-medium">
//                     <span>🎁</span>
//                     <span>{cake.freePerk}</span>
//                   </div>
//                 </div>

//                 {/* Price & CTA */}
//                 <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
//                   <div>
//                     <span className="text-xs text-gray-400 block">Starting at</span>
//                     <span className="text-lg font-extrabold text-gray-900">
//                       ৳{cake.price.toLocaleString()}
//                     </span>
//                   </div>

//                   <Link
//                     href="/PublicRoute/customerorders"
//                     className="px-4 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
//                   >
//                     Order with Offer
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState } from "react";
import Link from "next/link";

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
        <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {occasionsTabs.map((occ) => (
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
              <span>With Free Cake</span>
            </label>
          </div>

          <div className="w-full lg:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search occasion or free cake..."
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
            />
          </div>
        </div>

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
            {filteredCakes.map((cake) => {
              const hasFreeCake = Boolean(cake.freeCakeOffer?.enabled);
              const promoCode = cake.freeCakeOffer?.promoCode;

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

                      <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
                        {cake.weight}
                      </span>
                    </div>

                    {/* Card Details */}
                    <div className="p-5 space-y-3">
                      <h2 className="text-lg font-bold text-gray-900">{cake.name}</h2>

                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {cake.description}
                      </p>

                      {/* Complimentary Free Cake Offer */}
                      {hasFreeCake && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold flex items-center gap-1.5">
                              <span>🎂</span>
                              <span>{cake.freeCakeOffer.freeCake}</span>
                            </span>

                            {promoCode && (
                              <button
                                type="button"
                                onClick={() => handleCopyCode(promoCode)}
                                title="Click to copy promo code"
                                className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-emerald-200 rounded-md text-emerald-700 hover:bg-emerald-100 transition"
                              >
                                {copiedCode === promoCode ? "Copied!" : promoCode}
                              </button>
                            )}
                          </div>

                          <p className="text-[11px] text-emerald-600">
                            {cake.freeCakeOffer.minOrderAmount
                              ? `Min order ৳${Number(
                                  cake.freeCakeOffer.minOrderAmount
                                ).toLocaleString()}`
                              : "All orders"}
                            {cake.freeCakeOffer.freeDelivery ? " • Free Delivery" : ""}
                          </p>
                        </div>
                      )}

                      {/* Extra Celebration Perk */}
                      {cake.freePerk && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 text-pink-700 text-xs font-medium">
                          <span>🎁</span>
                          <span>{cake.freePerk}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price & Order Link Footer */}
                  <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] text-gray-400 block">Starting at</span>
                      <span className="text-lg font-extrabold text-gray-900">
                        ৳{Number(cake.price).toLocaleString()}
                      </span>
                    </div>

                    <Link
                      href={buildOrderLink(cake)}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
                    >
                      {hasFreeCake ? "Order with Free Cake →" : "Order Now →"}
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

export default PublicOccasionsCake;






