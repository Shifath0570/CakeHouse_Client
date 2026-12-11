"use client";

import React from "react";

const CustomizeCakeDetailsModal = ({
  order,
  statusOptions,
  onStatusChange,
  onClose,
}) => {
  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
        onClick={(e) => e.stopPropagation()}
      >
        {order.referenceImage && (
          <div className="relative h-52 w-full bg-pink-50">
            <img
              src={order.referenceImage}
              alt={order.flavor}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order blueprint"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
            >
              ✕
            </button>
          </div>
        )}

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
              #{order.id} • {order.occasion}
            </span>
            <span className="text-xl font-extrabold text-pink-600">
              ৳{Number(order.estimatedPrice).toLocaleString()}
            </span>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              Custom {order.flavor}
            </h2>
            <p className="text-xs text-gray-500">
              {order.customerName} ({order.phone}) • {order.deliveryArea}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs bg-pink-50/50 border border-pink-100 rounded-2xl p-3.5">
            <div>
              <span className="text-gray-400 block">Shape & Weight</span>
              <strong className="text-gray-800">
                {order.shape} ({order.weight})
              </strong>
            </div>
            <div>
              <span className="text-gray-400 block">Color Theme</span>
              <strong className="text-gray-800">{order.colorTheme}</strong>
            </div>
            <div>
              <span className="text-gray-400 block">Filling</span>
              <strong className="text-gray-800">{order.filling}</strong>
            </div>
            <div>
              <span className="text-gray-400 block">Frosting</span>
              <strong className="text-gray-800">{order.frosting}</strong>
            </div>
          </div>

          {order.cakeMessage && (
            <p className="text-xs text-pink-700 bg-pink-50 px-3.5 py-2 rounded-2xl font-semibold">
              Cake Message: &ldquo;{order.cakeMessage}&rdquo;
            </p>
          )}

          {order.specialInstructions && (
            <p className="text-xs text-gray-600 bg-gray-50 border border-gray-100 px-3.5 py-2.5 rounded-2xl">
              <strong className="text-gray-800">Notes: </strong>
              {order.specialInstructions}
            </p>
          )}

          <div className="pt-2 flex items-center justify-between gap-2">
            <select
              value={order.status}
              onChange={(e) => onStatusChange(order.id, e.target.value)}
              className="px-3.5 py-2 text-xs font-semibold border border-gray-200 rounded-full bg-white text-gray-700 focus:outline-none focus:border-pink-600"
            >
              {statusOptions
                .filter((s) => s !== "All")
                .map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
            </select>

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizeCakeDetailsModal;