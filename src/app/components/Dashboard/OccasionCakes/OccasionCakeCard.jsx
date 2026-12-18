
// "use client";

// import React from "react";

// const OccasionCakeCard = ({
//   cake,
//   onToggleActive,
//   onToggleFreeCake,
//   onInspect,
//   onDelete,
// }) => {
//   const cakeKey = cake._id || cake.id || cake.occasionCode;

//   const hasFreeCake = Boolean(cake.enabled ?? cake.freeCakeOffer?.enabled);
//   const freeCakeName = cake.freeCake ?? cake.freeCakeOffer?.freeCake ?? "";
//   const minOrderAmount =
//     cake.minOrderAmount ?? cake.freeCakeOffer?.minOrderAmount ?? 0;
//   const promoCode = cake.promoCode ?? cake.freeCakeOffer?.promoCode ?? null;
//   const freeDelivery = Boolean(
//     cake.freeDelivery ?? cake.freeCakeOffer?.freeDelivery
//   );

//   return (
//     <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
//       <div>
//         {/* Image */}
//         <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
//           <img
//             src={cake.image}
//             alt={cake.name}
//             className="w-full h-full object-cover hover:scale-105 transition duration-300"
//           />

//           <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
//             {cake.occasion}
//           </span>

//           <button
//             type="button"
//             onClick={() => onToggleActive(cakeKey)}
//             className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full shadow-sm transition ${
//               cake.active
//                 ? "bg-emerald-600 text-white hover:bg-emerald-700"
//                 : "bg-gray-800/80 text-gray-200 hover:bg-gray-900"
//             }`}
//           >
//             {cake.active ? "● Live" : "○ Hidden"}
//           </button>

//           <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
//             {cake.weight}
//           </span>
//         </div>

//         {/* Body */}
//         <div className="p-5 space-y-3">
//           <h2 className="text-lg font-bold text-gray-900">{cake.name}</h2>

//           <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
//             {cake.description}
//           </p>

//           {/* Free Cake Offer Box */}
//           {hasFreeCake ? (
//             <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs space-y-1">
//               <div className="flex items-center justify-between gap-2">
//                 <span className="font-bold flex items-center gap-1.5">
//                   <span>🎂</span>
//                   <span>{freeCakeName}</span>
//                 </span>
//                 {promoCode && (
//                   <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-emerald-200 rounded-md text-emerald-700">
//                     {promoCode}
//                   </span>
//                 )}
//               </div>
//               <p className="text-[11px] text-emerald-600">
//                 Min order: ৳{Number(minOrderAmount || 0).toLocaleString()}
//                 {freeDelivery ? " • Free Delivery" : ""}
//               </p>
//             </div>
//           ) : (
//             <div className="p-2.5 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-400">
//               No free cake offer attached
//             </div>
//           )}

//           {/* Accessory Perk */}
//           {cake.freePerk && (
//             <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 text-pink-700 text-xs font-medium">
//               <span>🎁</span>
//               <span className="truncate">{cake.freePerk}</span>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Admin Controls Footer */}
//       <div className="px-5 pb-5 pt-3 border-t border-gray-100 space-y-3">
//         <div className="flex items-center justify-between">
//           <div>
//             <span className="text-[11px] text-gray-400 block">Price</span>
//             <span className="text-lg font-extrabold text-gray-900">
//               ৳{Number(cake.price).toLocaleString()}
//             </span>
//           </div>

//           <button
//             type="button"
//             onClick={() => onToggleFreeCake(cakeKey)}
//             className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition ${
//               hasFreeCake
//                 ? "text-amber-700 bg-amber-50 border-amber-200 hover:bg-amber-100"
//                 : "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
//             }`}
//           >
//             {hasFreeCake ? "Disable Freebie" : "+ Enable Freebie"}
//           </button>
//         </div>

//         <div className="flex items-center justify-end gap-2">
//           <button
//             type="button"
//             onClick={() => onInspect(cake)}
//             className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
//           >
//             Inspect
//           </button>
//           <button
//             type="button"
//             onClick={() => onDelete(cake)}
//             className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OccasionCakeCard;


"use client";

import React from "react";

const OccasionCakeCard = ({
  cake,
  onToggleActive,
  onToggleFreeCake,
  onInspect,
  onEdit,
  onPublish,
  onDelete,
}) => {
  const cakeKey = cake._id || cake.id || cake.occasionCode;
  const isPublished = cake.status === "published";

  const hasFreeCake = Boolean(cake.enabled ?? cake.freeCakeOffer?.enabled);
  const freeCakeName = cake.freeCake ?? cake.freeCakeOffer?.freeCake ?? "";
  const minOrderAmount =
    cake.minOrderAmount ?? cake.freeCakeOffer?.minOrderAmount ?? 0;
  const promoCode = cake.promoCode ?? cake.freeCakeOffer?.promoCode ?? null;
  const freeDelivery = Boolean(
    cake.freeDelivery ?? cake.freeCakeOffer?.freeDelivery
  );

  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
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

          {/* Status Pill: Amber for Pending, Emerald for Published */}
          <span
            className={`absolute top-3 right-3 px-3 py-1 text-[11px] font-bold rounded-full shadow-sm ${
              isPublished
                ? "bg-emerald-600 text-white"
                : "bg-amber-500 text-white"
            }`}
          >
            {isPublished ? "● Published" : "○ Pending"}
          </span>

          <button
            type="button"
            onClick={() => onToggleActive(cakeKey)}
            className={`absolute bottom-3 left-3 px-2.5 py-1 text-[11px] font-semibold rounded-full shadow-sm transition ${
              cake.active
                ? "bg-gray-900/75 text-white hover:bg-gray-900"
                : "bg-gray-200/90 text-gray-700 hover:bg-gray-300"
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
                  <span>{freeCakeName}</span>
                </span>
                {promoCode && (
                  <span className="px-2 py-0.5 font-mono text-[11px] font-bold bg-white border border-emerald-200 rounded-md text-emerald-700">
                    {promoCode}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-600">
                Min order: ৳{Number(minOrderAmount || 0).toLocaleString()}
                {freeDelivery ? " • Free Delivery" : ""}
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
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-gray-400 block">Price</span>
            <span className="text-lg font-extrabold text-gray-900">
              ৳{Number(cake.price).toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!isPublished && (
              <button
                type="button"
                onClick={() => onPublish(cakeKey)}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 rounded-full hover:bg-emerald-700 transition shadow-sm"
              >
                Publish
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleFreeCake(cakeKey)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition ${
                hasFreeCake
                  ? "text-amber-700 bg-amber-50 border-amber-200 hover:bg-amber-100"
                  : "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
              }`}
            >
              {hasFreeCake ? "Disable Freebie" : "+ Enable Freebie"}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onInspect(cake)}
            className="px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => onEdit(cake)}
            className="px-3 py-1.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(cake)}
            className="px-3 py-1.5 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default OccasionCakeCard;





