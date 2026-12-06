// "use client";

// import React, { useState } from "react";
// import Link from "next/link";

// const occasions = [
//   "Birthday",
//   "Anniversary",
//   "Wedding",
//   "Baby Shower",
//   "Graduation",
//   "Corporate",
// ];

// const weights = [
//   "1.0 lbs",
//   "1.5 lbs",
//   "2.0 lbs",
//   "3.0 lbs",
//   "4.0 lbs",
//   "5.0 lbs",
//   "6.0 lbs",
// ];

// const freeCakeOptions = [
//   {
//     label: "Free Bento Cake (0.5 lb)",
//     value: "Free Bento Cake (0.5 lb)",
//     minPrice: 2000,
//     code: "FREEBENTO",
//   },
//   {
//     label: "Free 4-Cupcake Tasting Box",
//     value: "Free 4-Cupcake Tasting Box",
//     minPrice: 2500,
//     code: "PARTYBOX4",
//   },
//   {
//     label: "Free Mini Chocolate Cake (0.5 lb)",
//     value: "Free Mini Chocolate Cake (0.5 lb)",
//     minPrice: 1800,
//     code: "MINICHOCO",
//   },
//   {
//     label: "Free Celebration Cupcake Duo",
//     value: "Free Celebration Cupcake Duo",
//     minPrice: 1500,
//     code: "SWEETDUO",
//   },
// ];

// const OccasionsCakeForm = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     occasion: "Birthday",
//     price: "",
//     weight: "2.0 lbs",
//     freePerk: "Free Sparkler Candle + Custom Name Topper",
//     image: "",
//     description: "",
//     includeFreeCake: true,
//     freeCakeType: freeCakeOptions[0].value,
//     minOrderAmount: "2000",
//     promoCode: "FREEBENTO",
//     freeDelivery: true,
//   });

//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (name === "freeCakeType") {
//       const matchedOption = freeCakeOptions.find((opt) => opt.value === value);
//       setFormData((prev) => ({
//         ...prev,
//         freeCakeType: value,
//         minOrderAmount: matchedOption ? String(matchedOption.minPrice) : prev.minOrderAmount,
//         promoCode: matchedOption ? matchedOption.code : prev.promoCode,
//       }));
//       return;
//     }

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setSubmitted(false);

//     // Ready to connect with your POST /api/occasions-cakes endpoint
//     await new Promise((resolve) => setTimeout(resolve, 500));

//     const payload = {
//       name: formData.name,
//       occasion: formData.occasion,
//       price: Number(formData.price),
//       weight: formData.weight,
//       freePerk: formData.freePerk,
//       image: formData.image,
//       description: formData.description,
//       freeCakeOffer: formData.includeFreeCake
//         ? {
//             enabled: true,
//             freeCake: formData.freeCakeType,
//             minOrderAmount: Number(formData.minOrderAmount) || 0,
//             promoCode: formData.promoCode.trim().toUpperCase() || null,
//             freeDelivery: formData.freeDelivery,
//           }
//         : { enabled: false },
//     };

//     console.log("Occasion Cake Payload:", payload);
//     setLoading(false);
//     setSubmitted(true);
//   };

//   const handleReset = () => {
//     setFormData({
//       name: "",
//       occasion: "Birthday",
//       price: "",
//       weight: "2.0 lbs",
//       freePerk: "Free Sparkler Candle + Custom Name Topper",
//       image: "",
//       description: "",
//       includeFreeCake: true,
//       freeCakeType: freeCakeOptions[0].value,
//       minOrderAmount: "2000",
//       promoCode: "FREEBENTO",
//       freeDelivery: true,
//     });
//     setSubmitted(false);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Page Header */}
//       <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
//             Occasions & Freebies
//           </span>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
//             Add <span className="text-pink-600">Occasion Cake</span> & Free Offer
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Create celebration cakes and attach a complimentary free cake or bonus box offer.
//           </p>
//         </div>

//         <Link
//           href="/OccasionsCake"
//           className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
//         >
//           ← View Occasion Cakes
//         </Link>
//       </div>

//       {/* Success Banner */}
//       {submitted && (
//         <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
//           <div className="flex items-center gap-2 font-medium">
//             <span>🎁</span>
//             <span>
//               <strong>{formData.name || "Occasion Cake"}</strong> saved
//               {formData.includeFreeCake ? ` with ${formData.freeCakeType}` : ""}!
//             </span>
//           </div>
//           <button
//             type="button"
//             onClick={handleReset}
//             className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
//           >
//             Add Another
//           </button>
//         </div>
//       )}

//       {/* Main Content Split: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <form
//           onSubmit={handleSubmit}
//           className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
//         >
//           {/* Occasion Cake Details */}
//           <div className="space-y-4">
//             <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
//               Occasion Cake Details
//             </h2>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Cake Title *
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   required
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="e.g. Velvet Rose & Gold Heart Cake"
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Occasion *
//                 </label>
//                 <select
//                   name="occasion"
//                   value={formData.occasion}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                 >
//                   {occasions.map((occ) => (
//                     <option key={occ} value={occ}>
//                       {occ}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Price (৳ BDT) *
//                 </label>
//                 <input
//                   type="number"
//                   name="price"
//                   min="1"
//                   required
//                   value={formData.price}
//                   onChange={handleChange}
//                   placeholder="2100"
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Cake Weight *
//                 </label>
//                 <select
//                   name="weight"
//                   value={formData.weight}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                 >
//                   {weights.map((w) => (
//                     <option key={w} value={w}>
//                       {w}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                 Image URL *
//               </label>
//               <input
//                 type="url"
//                 name="image"
//                 required
//                 value={formData.image}
//                 onChange={handleChange}
//                 placeholder="https://images.unsplash.com/photo-..."
//                 className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//               />
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                 Description *
//               </label>
//               <textarea
//                 rows={3}
//                 name="description"
//                 required
//                 value={formData.description}
//                 onChange={handleChange}
//                 placeholder="Describe flavors, decorations, and celebration appeal..."
//                 className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//               />
//             </div>
//           </div>

//           {/* Free Cake & Celebration Perks */}
//           <div className="space-y-4 bg-pink-50/50 border border-pink-100 rounded-2xl p-5">
//             <div className="flex items-center justify-between gap-4">
//               <div>
//                 <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
//                   <span>🎁</span>
//                   <span>Free Cake Offer</span>
//                 </h2>
//                 <p className="text-xs text-gray-500">
//                   Give customers a free mini cake or tasting box with this occasion item.
//                 </p>
//               </div>

//               <label className="inline-flex items-center gap-2 text-xs font-bold text-pink-600 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="includeFreeCake"
//                   checked={formData.includeFreeCake}
//                   onChange={handleChange}
//                   className="w-4 h-4 accent-pink-600 rounded"
//                 />
//                 <span>Enable Free Cake</span>
//               </label>
//             </div>

//             {formData.includeFreeCake && (
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Complimentary Free Cake
//                   </label>
//                   <select
//                     name="freeCakeType"
//                     value={formData.freeCakeType}
//                     onChange={handleChange}
//                     className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                   >
//                     {freeCakeOptions.map((opt) => (
//                       <option key={opt.value} value={opt.value}>
//                         {opt.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Minimum Order (৳ BDT)
//                   </label>
//                   <input
//                     type="number"
//                     name="minOrderAmount"
//                     min="0"
//                     value={formData.minOrderAmount}
//                     onChange={handleChange}
//                     placeholder="2000"
//                     className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Promo Code
//                   </label>
//                   <input
//                     type="text"
//                     name="promoCode"
//                     value={formData.promoCode}
//                     onChange={handleChange}
//                     placeholder="FREEBENTO"
//                     className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                   />
//                 </div>
//               </div>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Extra Free Accessory Note
//                 </label>
//                 <input
//                   type="text"
//                   name="freePerk"
//                   value={formData.freePerk}
//                   onChange={handleChange}
//                   placeholder="e.g. Free Sparkler Candle + Handwritten Card"
//                   className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                 />
//               </div>

//               <div className="flex items-end pb-2">
//                 <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     name="freeDelivery"
//                     checked={formData.freeDelivery}
//                     onChange={handleChange}
//                     className="w-4 h-4 accent-pink-600 rounded"
//                   />
//                   <span>Also include Free Delivery</span>
//                 </label>
//               </div>
//             </div>
//           </div>

//           {/* Submit & Reset */}
//           <div className="pt-2 flex items-center justify-end gap-3">
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition"
//             >
//               Reset
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className="px-7 py-2.5 text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition disabled:opacity-50"
//             >
//               {loading ? "Saving..." : "Publish Occasion Cake"}
//             </button>
//           </div>
//         </form>

//         {/* Live Card Preview */}
//         <div className="space-y-3">
//           <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
//             Live Occasion Card Preview
//           </p>

//           <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
//             <div className="relative h-56 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
//               {formData.image ? (
//                 <img
//                   src={formData.image}
//                   alt={formData.name || "Occasion Cake Preview"}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="text-center text-pink-300 space-y-1">
//                   <span className="text-4xl block">🎉</span>
//                   <span className="text-xs font-medium">Paste image URL to preview</span>
//                 </div>
//               )}

//               <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
//                 {formData.occasion}
//               </span>
//               <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
//                 {formData.weight}
//               </span>
//             </div>

//             <div className="p-5 space-y-4">
//               <div className="space-y-2">
//                 <h3 className="text-lg font-bold text-gray-900">
//                   {formData.name || "Occasion Cake Title"}
//                 </h3>
//                 <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
//                   {formData.description ||
//                     "Your occasion cake description and celebration details will show here."}
//                 </p>

//                 {formData.includeFreeCake && (
//                   <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs space-y-1">
//                     <p className="font-bold flex items-center gap-1.5">
//                       <span>🎂</span>
//                       <span>{formData.freeCakeType}</span>
//                     </p>
//                     <p className="text-[11px] text-emerald-600">
//                       {formData.minOrderAmount
//                         ? `Orders ৳${Number(formData.minOrderAmount).toLocaleString()}+`
//                         : "All orders"}
//                       {formData.promoCode ? ` • Code: ${formData.promoCode.toUpperCase()}` : ""}
//                       {formData.freeDelivery ? " • Free Delivery" : ""}
//                     </p>
//                   </div>
//                 )}

//                 {formData.freePerk && (
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 text-pink-700 text-xs font-medium">
//                     <span>🎁</span>
//                     <span>{formData.freePerk}</span>
//                   </div>
//                 )}
//               </div>

//               <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
//                 <div>
//                   <span className="text-xs text-gray-400 block">Starting at</span>
//                   <span className="text-lg font-extrabold text-gray-900">
//                     ৳{Number(formData.price || 0).toLocaleString()}
//                   </span>
//                 </div>

//                 <span className="px-4 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full">
//                   Order with Offer
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OccasionsCakeForm;

"use client";

import React, { useState } from "react";
import Link from "next/link";
import OccasionCakeFormComponent from "./OccasionCakeFormComponent";
import LiveOccasionCardPreview from "./LiveOccasionCardPreview";

const occasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const weights = [
  "1.0 lbs",
  "1.5 lbs",
  "2.0 lbs",
  "3.0 lbs",
  "4.0 lbs",
  "5.0 lbs",
  "6.0 lbs",
];

const freeCakeOptions = [
  {
    label: "Free Bento Cake (0.5 lb)",
    value: "Free Bento Cake (0.5 lb)",
    minPrice: 2000,
    code: "FREEBENTO",
  },
  {
    label: "Free 4-Cupcake Tasting Box",
    value: "Free 4-Cupcake Tasting Box",
    minPrice: 2500,
    code: "PARTYBOX4",
  },
  {
    label: "Free Mini Chocolate Cake (0.5 lb)",
    value: "Free Mini Chocolate Cake (0.5 lb)",
    minPrice: 1800,
    code: "MINICHOCO",
  },
  {
    label: "Free Celebration Cupcake Duo",
    value: "Free Celebration Cupcake Duo",
    minPrice: 1500,
    code: "SWEETDUO",
  },
];

const OccasionsCakeForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    occasion: "Birthday",
    price: "",
    weight: "2.0 lbs",
    freePerk: "Free Sparkler Candle + Custom Name Topper",
    image: "",
    description: "",
    includeFreeCake: true,
    freeCakeType: freeCakeOptions[0].value,
    minOrderAmount: "2000",
    promoCode: "FREEBENTO",
    freeDelivery: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "freeCakeType") {
      const matchedOption = freeCakeOptions.find((opt) => opt.value === value);
      setFormData((prev) => ({
        ...prev,
        freeCakeType: value,
        minOrderAmount: matchedOption ? String(matchedOption.minPrice) : prev.minOrderAmount,
        promoCode: matchedOption ? matchedOption.code : prev.promoCode,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/occasions-cakes endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    const payload = {
      name: formData.name,
      occasion: formData.occasion,
      price: Number(formData.price),
      weight: formData.weight,
      freePerk: formData.freePerk,
      image: formData.image,
      description: formData.description,
      freeCakeOffer: formData.includeFreeCake
        ? {
            enabled: true,
            freeCake: formData.freeCakeType,
            minOrderAmount: Number(formData.minOrderAmount) || 0,
            promoCode: formData.promoCode.trim().toUpperCase() || null,
            freeDelivery: formData.freeDelivery,
          }
        : { enabled: false },
    };

    console.log("Occasion Cake Payload:", payload);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      occasion: "Birthday",
      price: "",
      weight: "2.0 lbs",
      freePerk: "Free Sparkler Candle + Custom Name Topper",
      image: "",
      description: "",
      includeFreeCake: true,
      freeCakeType: freeCakeOptions[0].value,
      minOrderAmount: "2000",
      promoCode: "FREEBENTO",
      freeDelivery: true,
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Occasions & Freebies
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add <span className="text-pink-600">Occasion Cake</span> & Free Offer
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Create celebration cakes and attach a complimentary free cake or bonus box offer.
          </p>
        </div>

        <Link
          href="/OccasionsCake"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View Occasion Cakes
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>🎁</span>
            <span>
              <strong>{formData.name || "Occasion Cake"}</strong> saved
              {formData.includeFreeCake ? ` with ${formData.freeCakeType}` : ""}!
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

      {/* Main Content Split: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OccasionCakeFormComponent
          formData={formData}
          loading={loading}
          occasions={occasions}
          weights={weights}
          freeCakeOptions={freeCakeOptions}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveOccasionCardPreview formData={formData} />
      </div>
    </div>
  );
};

export default OccasionsCakeForm;



