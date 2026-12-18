
// "use client";

// import React from "react";

// const CakeCard = ({ cake, onToggleStock, onSelectCake, onDeleteCake }) => {
//   const cakeKey = cake._id || cake.id || cake.cakeCode;

//   return (
//     <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
//       <div>
//         {/* Top Image */}
//         <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
//           <img
//             src={cake.image}
//             alt={cake.name}
//             className="w-full h-full object-cover hover:scale-105 transition duration-300"
//           />

//           {cake.badge && (
//             <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
//               {cake.badge}
//             </span>
//           )}

//           <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
//             {cake.weight}
//           </span>
//         </div>

//         {/* Card Body */}
//         <div className="p-5 space-y-3">
//           <div className="flex items-center justify-between text-xs">
//             <span className="font-semibold text-pink-600 uppercase tracking-wide">
//               {cake.category}
//             </span>
//             <span className="text-gray-400">{cake.flavor}</span>
//           </div>

//           <h3 className="text-lg font-bold text-gray-900">{cake.name}</h3>

//           <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
//             {cake.description}
//           </p>

//           {/* Dietary & Stock Badges */}
//           <div className="flex flex-wrap gap-1.5 pt-1">
//             {cake.egglessAvailable && (
//               <span className="px-2.5 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 rounded-full">
//                 Eggless Option
//               </span>
//             )}
//             <button
//               type="button"
//               onClick={() => onToggleStock(cakeKey)}
//               title="Click to toggle stock status"
//               className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full transition ${
//                 cake.inStock
//                   ? "bg-pink-50 text-pink-600 hover:bg-pink-100"
//                   : "bg-gray-100 text-gray-500 hover:bg-gray-200"
//               }`}
//             >
//               {cake.inStock ? "● In Stock" : "○ Pre-order Only"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Price & Actions Footer */}
//       <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
//         <div>
//           <span className="text-[11px] text-gray-400 block">Price</span>
//           <div className="flex items-baseline gap-2">
//             <span className="text-lg font-extrabold text-gray-900">
//               ৳{Number(cake.discountPrice || cake.price).toLocaleString()}
//             </span>
//             {cake.discountPrice && (
//               <span className="text-xs text-gray-400 line-through">
//                 ৳{Number(cake.price).toLocaleString()}
//               </span>
//             )}
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => onSelectCake(cake)}
//             className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
//           >
//             Details
//           </button>
//           <button
//             type="button"
//             onClick={() => onDeleteCake(cake)}
//             className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
//           >
//             Remove
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CakeCard;


"use client";

import React from "react";

const CakeCard = ({
  cake,
  onToggleStock,
  onSelectCake,
  onEditCake,
  onPublishCake,
  onDeleteCake,
}) => {
  const cakeKey = cake._id || cake.id || cake.cakeCode;
  const isPublished = cake.status === "published";

  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        {/* Top Image */}
        <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
          <img
            src={cake.image}
            alt={cake.name}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />

          {cake.badge && (
            <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
              {cake.badge}
            </span>
          )}

          {/* Status Pill */}
          <span
            className={`absolute top-3 right-3 px-3 py-1 text-[11px] font-bold rounded-full shadow-sm ${
              isPublished
                ? "bg-emerald-600 text-white"
                : "bg-amber-500 text-white"
            }`}
          >
            {isPublished ? "● Published" : "○ Pending"}
          </span>

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {cake.weight}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-pink-600 uppercase tracking-wide">
              {cake.category}
            </span>
            <span className="text-gray-400">{cake.flavor}</span>
          </div>

          <h3 className="text-lg font-bold text-gray-900">{cake.name}</h3>

          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {cake.description}
          </p>

          {/* Dietary & Stock Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {cake.egglessAvailable && (
              <span className="px-2.5 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 rounded-full">
                Eggless Option
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleStock(cakeKey)}
              title="Click to toggle stock status"
              className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full transition ${
                cake.inStock
                  ? "bg-pink-50 text-pink-600 hover:bg-pink-100"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {cake.inStock ? "● In Stock" : "○ Pre-order Only"}
            </button>
          </div>
        </div>
      </div>

      {/* Price & Actions Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-gray-400 block">Price</span>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-gray-900">
                ৳{Number(cake.discountPrice || cake.price).toLocaleString()}
              </span>
              {cake.discountPrice && (
                <span className="text-xs text-gray-400 line-through">
                  ৳{Number(cake.price).toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {!isPublished && (
            <button
              type="button"
              onClick={() => onPublishCake(cakeKey)}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 rounded-full hover:bg-emerald-700 transition shadow-sm"
            >
              Publish
            </button>
          )}
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onSelectCake(cake)}
            className="px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => onEditCake(cake)}
            className="px-3 py-1.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDeleteCake(cake)}
            className="px-3 py-1.5 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CakeCard;







