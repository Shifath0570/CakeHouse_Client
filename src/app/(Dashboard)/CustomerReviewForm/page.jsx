// "use client";

// import React, { useState } from "react";
// import Link from "next/link";

// const occasions = [
//   "Birthday",
//   "Wedding",
//   "Anniversary",
//   "Baby Shower",
//   "Graduation",
//   "Corporate",
// ];

// const freeCakeRewards = [
//   {
//     label: "Free Bento Cake (0.5 lb) on Next Order",
//     value: "Free Bento Cake (0.5 lb)",
//     code: "REVIEWBENTO",
//   },
//   {
//     label: "Free 2-Piece Rose Swirl Cupcake Box",
//     value: "Free 2-Piece Rose Swirl Cupcake Box",
//     code: "SWEETTHANKS2",
//   },
//   {
//     label: "Free Mini Chocolate Truffle Jar Cake",
//     value: "Free Mini Chocolate Truffle Jar Cake",
//     code: "CHOCOJARFREE",
//   },
//   {
//     label: "Free Custom Name Topper + Sparkler",
//     value: "Free Custom Name Topper + Sparkler",
//     code: "PARTYPERK",
//   },
// ];

// const CustomerReviewForm = () => {
//   const [formData, setFormData] = useState({
//     customerName: "",
//     location: "",
//     orderId: "",
//     cakeOrdered: "",
//     occasion: "Birthday",
//     rating: 5,
//     deliveryDate: "2026-12-02",
//     proofImage: "",
//     deliveryNote: "Verified Photo Proof • Delivered on time",
//     review: "",
//     verified: true,
//     grantFreeCakeReward: true,
//     freeCakeReward: freeCakeRewards[0].value,
//     rewardCode: freeCakeRewards[0].code,
//   });

//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (name === "freeCakeReward") {
//       const matched = freeCakeRewards.find((item) => item.value === value);
//       setFormData((prev) => ({
//         ...prev,
//         freeCakeReward: value,
//         rewardCode: matched ? matched.code : prev.rewardCode,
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

//     // Ready to connect with your POST /api/reviews endpoint
//     await new Promise((resolve) => setTimeout(resolve, 500));

//     const payload = {
//       id: formData.orderId.trim() || `ORD-${Math.floor(8500 + Math.random() * 499)}`,
//       customerName: formData.customerName,
//       location: formData.location || "Chattogram",
//       cakeOrdered: formData.cakeOrdered,
//       occasion: formData.occasion,
//       date: formData.deliveryDate,
//       rating: Number(formData.rating),
//       verified: formData.verified,
//       review: formData.review,
//       proofImage: formData.proofImage,
//       deliveryNote: formData.deliveryNote,
//       freeCakeGift: formData.grantFreeCakeReward
//         ? {
//             enabled: true,
//             reward: formData.freeCakeReward,
//             voucherCode: formData.rewardCode.trim().toUpperCase(),
//           }
//         : { enabled: false },
//     };

//     console.log("New Customer Review & Free Cake Reward:", payload);
//     setLoading(false);
//     setSubmitted(true);
//   };

//   const handleReset = () => {
//     setFormData({
//       customerName: "",
//       location: "",
//       orderId: "",
//       cakeOrdered: "",
//       occasion: "Birthday",
//       rating: 5,
//       deliveryDate: "2026-12-02",
//       proofImage: "",
//       deliveryNote: "Verified Photo Proof • Delivered on time",
//       review: "",
//       verified: true,
//       grantFreeCakeReward: true,
//       freeCakeReward: freeCakeRewards[0].value,
//       rewardCode: freeCakeRewards[0].code,
//     });
//     setSubmitted(false);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Page Header */}
//       <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
//             Social Proof & Rewards
//           </span>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
//             Add <span className="text-pink-600">Customer Review</span> & Free Cake
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Publish verified delivery proofs and reward customers with a complimentary mini cake on their next order.
//           </p>
//         </div>

//         <Link
//           href="/CustomerReview"
//           className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
//         >
//           ← View All Reviews
//         </Link>
//       </div>

//       {/* Success Banner */}
//       {submitted && (
//         <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
//           <div className="flex items-center gap-2 font-medium">
//             <span>🎂</span>
//             <span>
//               Review from <strong>{formData.customerName || "Customer"}</strong> published
//               {formData.grantFreeCakeReward
//                 ? ` with ${formData.freeCakeReward} (${formData.rewardCode})`
//                 : ""}
//               !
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
//           {/* Customer & Order Info */}
//           <div className="space-y-4">
//             <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
//               Customer & Order Details
//             </h2>

//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Customer Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="customerName"
//                   required
//                   value={formData.customerName}
//                   onChange={handleChange}
//                   placeholder="e.g. Nusrat Jahan"
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Delivery Area / Location *
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   required
//                   value={formData.location}
//                   onChange={handleChange}
//                   placeholder="e.g. GEC Circle, Chattogram"
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Order ID
//                 </label>
//                 <input
//                   type="text"
//                   name="orderId"
//                   value={formData.orderId}
//                   onChange={handleChange}
//                   placeholder="ORD-8505"
//                   className="w-full px-4 py-2.5 text-sm font-mono uppercase border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Cake Ordered *
//                 </label>
//                 <input
//                   type="text"
//                   name="cakeOrdered"
//                   required
//                   value={formData.cakeOrdered}
//                   onChange={handleChange}
//                   placeholder="e.g. Belgian Chocolate (2.0 lbs)"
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

//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Star Rating *
//                 </label>
//                 <div className="flex items-center gap-1.5 pt-1">
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <button
//                       key={star}
//                       type="button"
//                       onClick={() => setFormData({ ...formData, rating: star })}
//                       className={`text-2xl transition ${
//                         star <= formData.rating ? "text-amber-400" : "text-gray-200"
//                       }`}
//                       aria-label={`Rate ${star} stars`}
//                     >
//                       ★
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Proof Photo & Feedback */}
//           <div className="space-y-4">
//             <h2 className="text-base font-bold text-gray-900 border-b border-pink-100 pb-2">
//               Delivery Proof & Customer Feedback
//             </h2>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Delivered Cake Proof Photo URL *
//                 </label>
//                 <input
//                   type="url"
//                   name="proofImage"
//                   required
//                   value={formData.proofImage}
//                   onChange={handleChange}
//                   placeholder="https://images.unsplash.com/photo-..."
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                   Delivery Proof Badge Note
//                 </label>
//                 <input
//                   type="text"
//                   name="deliveryNote"
//                   value={formData.deliveryNote}
//                   onChange={handleChange}
//                   placeholder="Delivered on time • Custom message piped"
//                   className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                 Customer Review Text *
//               </label>
//               <textarea
//                 rows={3}
//                 name="review"
//                 required
//                 value={formData.review}
//                 onChange={handleChange}
//                 placeholder="Paste or write the customer's feedback on taste, design, and delivery..."
//                 className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
//               />
//             </div>

//             <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
//               <input
//                 type="checkbox"
//                 name="verified"
//                 checked={formData.verified}
//                 onChange={handleChange}
//                 className="w-4 h-4 accent-pink-600 rounded"
//               />
//               <span>Mark as Verified Order Proof</span>
//             </label>
//           </div>

//           {/* Free Cake Thank-You Gift Section */}
//           <div className="space-y-4 bg-pink-50/50 border border-pink-100 rounded-2xl p-5">
//             <div className="flex items-center justify-between gap-4">
//               <div>
//                 <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
//                   <span>🎁</span>
//                   <span>Free Cake Thank-You Reward</span>
//                 </h2>
//                 <p className="text-xs text-gray-500">
//                   Gift a complimentary mini cake or cupcake voucher for leaving a photo review.
//                 </p>
//               </div>

//               <label className="inline-flex items-center gap-2 text-xs font-bold text-pink-600 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="grantFreeCakeReward"
//                   checked={formData.grantFreeCakeReward}
//                   onChange={handleChange}
//                   className="w-4 h-4 accent-pink-600 rounded"
//                 />
//                 <span>Include Free Cake</span>
//               </label>
//             </div>

//             {formData.grantFreeCakeReward && (
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Free Cake Gift
//                   </label>
//                   <select
//                     name="freeCakeReward"
//                     value={formData.freeCakeReward}
//                     onChange={handleChange}
//                     className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                   >
//                     {freeCakeRewards.map((item) => (
//                       <option key={item.value} value={item.value}>
//                         {item.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Claim Voucher Code
//                   </label>
//                   <input
//                     type="text"
//                     name="rewardCode"
//                     value={formData.rewardCode}
//                     onChange={handleChange}
//                     placeholder="REVIEWBENTO"
//                     className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
//                   />
//                 </div>
//               </div>
//             )}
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
//               {loading ? "Publishing..." : "Publish Review"}
//             </button>
//           </div>
//         </form>

//         {/* Live Review Proof Card Preview */}
//         <div className="space-y-3">
//           <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
//             Live Review Card Preview
//           </p>

//           <div className="bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden flex flex-col">
//             <div className="relative h-56 w-full bg-pink-50 flex items-center justify-center overflow-hidden">
//               {formData.proofImage ? (
//                 <img
//                   src={formData.proofImage}
//                   alt={formData.cakeOrdered || "Order Proof"}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="text-center text-pink-300 space-y-1">
//                   <span className="text-4xl block">📸</span>
//                   <span className="text-xs font-medium">Paste proof photo URL</span>
//                 </div>
//               )}

//               {formData.verified && (
//                 <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-emerald-600 text-white rounded-full shadow-sm">
//                   ✓ Verified Order #{formData.orderId || "ORD-8505"}
//                 </span>
//               )}

//               <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
//                 {formData.occasion}
//               </span>
//             </div>

//             <div className="p-5 space-y-4">
//               <div className="space-y-2">
//                 <div className="flex items-center justify-between">
//                   <div className="text-amber-400 text-sm tracking-wide">
//                     {"★".repeat(formData.rating)}
//                     <span className="text-gray-200">
//                       {"★".repeat(5 - formData.rating)}
//                     </span>
//                   </div>
//                   <span className="text-xs text-gray-400">{formData.deliveryDate}</span>
//                 </div>

//                 <h3 className="text-base font-bold text-gray-900">
//                   {formData.cakeOrdered || "Cake Ordered Title"}
//                 </h3>

//                 <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
//                   &ldquo;
//                   {formData.review ||
//                     "Customer review feedback will appear here once entered."}
//                   &rdquo;
//                 </p>
//               </div>

//               <div className="pt-3 border-t border-gray-100 space-y-2">
//                 {formData.deliveryNote && (
//                   <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl font-medium">
//                     📦 {formData.deliveryNote}
//                   </p>
//                 )}

//                 {formData.grantFreeCakeReward && (
//                   <p className="text-xs text-pink-700 bg-pink-50 border border-pink-100 px-3 py-1.5 rounded-xl font-semibold">
//                     🎁 Gifted: {formData.freeCakeReward} ({formData.rewardCode})
//                   </p>
//                 )}

//                 <div className="flex items-center justify-between pt-1">
//                   <div>
//                     <p className="text-sm font-bold text-gray-800">
//                       {formData.customerName || "Customer Name"}
//                     </p>
//                     <p className="text-xs text-gray-400">
//                       {formData.location || "Chattogram"}
//                     </p>
//                   </div>

//                   <span className="text-xs font-semibold text-pink-600">
//                     Order Similar →
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CustomerReviewForm;

"use client";

import React, { useState } from "react";
import Link from "next/link";
import CustomerReviewFormComponent from "../../components/Dashboard/CustomerReviewForm/CustomerReviewFormComponent";
import LiveReviewCardPreview from "../../components/Dashboard/CustomerReviewForm/LiveReviewCardPreview";


const occasions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const freeCakeRewards = [
  {
    label: "Free Bento Cake (0.5 lb) on Next Order",
    value: "Free Bento Cake (0.5 lb)",
    code: "REVIEWBENTO",
  },
  {
    label: "Free 2-Piece Rose Swirl Cupcake Box",
    value: "Free 2-Piece Rose Swirl Cupcake Box",
    code: "SWEETTHANKS2",
  },
  {
    label: "Free Mini Chocolate Truffle Jar Cake",
    value: "Free Mini Chocolate Truffle Jar Cake",
    code: "CHOCOJARFREE",
  },
  {
    label: "Free Custom Name Topper + Sparkler",
    value: "Free Custom Name Topper + Sparkler",
    code: "PARTYPERK",
  },
];

const CustomerReviewForm = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    location: "",
    orderId: "",
    cakeOrdered: "",
    occasion: "Birthday",
    rating: 5,
    deliveryDate: "2026-12-02",
    proofImage: "",
    deliveryNote: "Verified Photo Proof • Delivered on time",
    review: "",
    verified: true,
    grantFreeCakeReward: true,
    freeCakeReward: freeCakeRewards[0].value,
    rewardCode: freeCakeRewards[0].code,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "freeCakeReward") {
      const matched = freeCakeRewards.find((item) => item.value === value);
      setFormData((prev) => ({
        ...prev,
        freeCakeReward: value,
        rewardCode: matched ? matched.code : prev.rewardCode,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with your POST /api/reviews endpoint
    await new Promise((resolve) => setTimeout(resolve, 500));

    const payload = {
      id: formData.orderId.trim() || `ORD-${Math.floor(8500 + Math.random() * 499)}`,
      customerName: formData.customerName,
      location: formData.location || "Chattogram",
      cakeOrdered: formData.cakeOrdered,
      occasion: formData.occasion,
      date: formData.deliveryDate,
      rating: Number(formData.rating),
      verified: formData.verified,
      review: formData.review,
      proofImage: formData.proofImage,
      deliveryNote: formData.deliveryNote,
      freeCakeGift: formData.grantFreeCakeReward
        ? {
            enabled: true,
            reward: formData.freeCakeReward,
            voucherCode: formData.rewardCode.trim().toUpperCase(),
          }
        : { enabled: false },
    };

    console.log("New Customer Review & Free Cake Reward:", payload);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      customerName: "",
      location: "",
      orderId: "",
      cakeOrdered: "",
      occasion: "Birthday",
      rating: 5,
      deliveryDate: "2026-12-02",
      proofImage: "",
      deliveryNote: "Verified Photo Proof • Delivered on time",
      review: "",
      verified: true,
      grantFreeCakeReward: true,
      freeCakeReward: freeCakeRewards[0].value,
      rewardCode: freeCakeRewards[0].code,
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Social Proof & Rewards
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add <span className="text-pink-600">Customer Review</span> & Free Cake
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Publish verified delivery proofs and reward customers with a complimentary mini cake on their next order.
          </p>
        </div>

        <Link
          href="/CustomerReview"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View All Reviews
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>🎂</span>
            <span>
              Review from <strong>{formData.customerName || "Customer"}</strong> published
              {formData.grantFreeCakeReward
                ? ` with ${formData.freeCakeReward} (${formData.rewardCode})`
                : ""}
              !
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
        <CustomerReviewFormComponent
          formData={formData}
          loading={loading}
          occasions={occasions}
          freeCakeRewards={freeCakeRewards}
          onChange={handleChange}
          onRatingChange={handleRatingChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveReviewCardPreview formData={formData} />
      </div>
    </div>
  );
};

export default CustomerReviewForm;



