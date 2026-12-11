"use client";

import React from "react";

const CustomizeCakeCard = ({
  order,
  statusOptions,
  statusBadgeStyles,
  onStatusChange,
  onInspect,
  onDeleteOrder,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        {/* Reference Photo */}
        <div
          onClick={() => onInspect(order)}
          className="relative h-52 w-full bg-pink-50 overflow-hidden cursor-pointer"
        >
          {order.referenceImage ? (
            <img
              src={order.referenceImage}
              alt={order.flavor}
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          ) : (
            <div className="h-full flex items-center justify-center text-pink-300 text-4xl">
              🎨
            </div>
          )}

          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
            {order.occasion} • #{order.id}
          </span>

          <span
            className={`absolute top-3 right-3 px-2.5 py-1 text-[11px] font-bold rounded-full border shadow-sm ${
              statusBadgeStyles[order.status] ||
              "bg-white text-gray-700 border-gray-200"
            }`}
          >
            {order.status}
          </span>

          <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
            {order.shape} • {order.weight}
          </span>
        </div>

        {/* Specs */}
        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2
                onClick={() => onInspect(order)}
                className="text-base font-extrabold text-gray-900 hover:text-pink-600 cursor-pointer transition"
              >
                {order.flavor}
              </h2>
              <p className="text-xs text-gray-500">
                {order.customerName} • {order.phone}
              </p>
            </div>
            {order.eggless && (
              <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-50 text-emerald-700 rounded-full shrink-0">
                Eggless
              </span>
            )}
          </div>

          <div className="p-3 rounded-2xl bg-pink-50/50 border border-pink-100 text-xs text-gray-600 space-y-1">
            <p>
              <strong className="text-gray-800">Filling:</strong> {order.filling}
            </p>
            <p>
              <strong className="text-gray-800">Frosting:</strong>{" "}
              {order.frosting} ({order.colorTheme})
            </p>
            {order.cakeMessage && (
              <p className="text-pink-700 font-semibold">
                ✍️ &ldquo;{order.cakeMessage}&rdquo;
              </p>
            )}
          </div>

          {order.addOns?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {order.addOns.map((addon) => (
                <span
                  key={addon.id}
                  className="px-2.5 py-0.5 text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-100 rounded-full"
                >
                  + {addon.label} (৳{addon.price})
                </span>
              ))}
            </div>
          )}

          <div className="text-xs text-gray-500 space-y-0.5 pt-1">
            <p>
              📅 <strong className="text-gray-700">{order.deliveryDate}</strong>{" "}
              ({order.deliverySlot})
            </p>
            <p>📍 {order.deliveryArea}</p>
          </div>
        </div>
      </div>

      {/* Status Selector & Actions Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-gray-100 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-gray-400 block">
              Estimated Total
            </span>
            <span className="text-lg font-extrabold text-gray-900">
              ৳{Number(order.estimatedPrice).toLocaleString()}
            </span>
          </div>

          <select
            value={order.status}
            onChange={(e) => onStatusChange(order.id, e.target.value)}
            aria-label={`Change status for ${order.id}`}
            className="px-3 py-1.5 text-xs font-semibold border border-gray-200 rounded-full bg-white text-gray-700 focus:outline-none focus:border-pink-600"
          >
            {statusOptions
              .filter((s) => s !== "All")
              .map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
          </select>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onInspect(order)}
            className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => onDeleteOrder(order.id)}
            className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomizeCakeCard;