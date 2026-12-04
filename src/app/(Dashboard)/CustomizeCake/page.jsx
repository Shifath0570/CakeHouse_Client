"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";

const initialCustomOrders = [
  {
    id: "CUST-4102",
    customerName: "Nusrat Jahan",
    phone: "01711-234567",
    occasion: "Birthday",
    shape: "Heart Shape",
    weight: "2.0 lbs",
    flavor: "Belgian Dark Chocolate",
    filling: "Silky Chocolate Ganache",
    frosting: "Smooth Swiss Buttercream",
    colorTheme: "Blush Pink & Gold",
    cakeMessage: "Happy 25th Birthday, Nusrat!",
    referenceImage:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    specialInstructions: "Light gold drip on edges, less sweet ganache.",
    deliveryDate: "2026-12-06",
    deliverySlot: "Evening (5:00 PM – 8:00 PM)",
    deliveryArea: "GEC Circle, Chattogram",
    eggless: false,
    addOns: [
      { id: "sparkler", label: "Gold Sparkler Candle", price: 80 },
      { id: "acrylic", label: "Custom Acrylic Name Topper", price: 220 },
    ],
    estimatedPrice: 2850,
    status: "Confirmed",
  },
  {
    id: "CUST-4105",
    customerName: "Farhana Islam",
    phone: "01819-654321",
    occasion: "Anniversary",
    shape: "Round Classic",
    weight: "1.5 lbs",
    flavor: "Classic Red Velvet",
    filling: "Whipped Cream Cheese",
    frosting: "Vintage Lambeth Piping",
    colorTheme: "Ivory White & Pastel",
    cakeMessage: "5 Sweet Years Together",
    referenceImage:
      "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=800&q=80",
    specialInstructions: "Please include a small anniversary card.",
    deliveryDate: "2026-12-07",
    deliverySlot: "Afternoon (2:00 PM – 5:00 PM)",
    deliveryArea: "Agrabad, Chattogram",
    eggless: true,
    addOns: [{ id: "roses", label: "Fresh Edible Garden Roses", price: 280 }],
    estimatedPrice: 2430,
    status: "Baking in Progress",
  },
  {
    id: "CUST-4108",
    customerName: "Sadia Rahman",
    phone: "01912-789456",
    occasion: "Baby Shower",
    shape: "Two-Tier Luxury",
    weight: "3.0 lbs",
    flavor: "Madagascar Vanilla Bean",
    filling: "Fresh Strawberry Compote",
    frosting: "Semi-Naked Floral Finish",
    colorTheme: "Sky Blue & Cloud",
    cakeMessage: "Welcome Baby Boy!",
    referenceImage:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ee?auto=format&fit=crop&w=800&q=80",
    specialInstructions: "No nuts anywhere in the cake or filling.",
    deliveryDate: "2026-12-08",
    deliverySlot: "Morning (10:00 AM – 1:00 PM)",
    deliveryArea: "Khulshi, Chattogram",
    eggless: true,
    addOns: [{ id: "macarons", label: "4 French Macarons Crown", price: 320 }],
    estimatedPrice: 5070,
    status: "Pending Confirmation",
  },
  {
    id: "CUST-4111",
    customerName: "Rafiul Karim",
    phone: "01678-321987",
    occasion: "Graduation",
    shape: "Square Tier",
    weight: "2.0 lbs",
    flavor: "Ferrero Hazelnut Praline",
    filling: "Roasted Hazelnut Crunch",
    frosting: "Rich Chocolate Drip",
    colorTheme: "Midnight Chocolate",
    cakeMessage: "Class of 2026!",
    referenceImage:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    specialInstructions: "Extra hazelnut crunch layer between tiers.",
    deliveryDate: "2026-12-09",
    deliverySlot: "Evening (5:00 PM – 8:00 PM)",
    deliveryArea: "Nasirabad, Chattogram",
    eggless: false,
    addOns: [{ id: "ferrero", label: "6 Ferrero Rocher Chocolates", price: 350 }],
    estimatedPrice: 3150,
    status: "Ready for Delivery",
  },
];

const statusOptions = [
  "All",
  "Pending Confirmation",
  "Confirmed",
  "Baking in Progress",
  "Ready for Delivery",
];

const statusBadgeStyles = {
  "Pending Confirmation": "bg-amber-50 text-amber-700 border-amber-200",
  Confirmed: "bg-sky-50 text-sky-700 border-sky-200",
  "Baking in Progress": "bg-pink-50 text-pink-700 border-pink-200",
  "Ready for Delivery": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const CustomizeCake = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState(initialCustomOrders);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth/signin");
    }
  }, [isPending, session, router]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="px-5 py-3 rounded-full bg-white border border-pink-100 text-sm font-semibold text-pink-600 shadow-sm">
          Verifying admin session...
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      selectedStatus === "All" || order.status === selectedStatus;
    const matchesEggless = !egglessOnly || order.eggless;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      order.id.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.flavor.toLowerCase().includes(q) ||
      order.occasion.toLowerCase().includes(q) ||
      order.deliveryArea.toLowerCase().includes(q);
    return matchesStatus && matchesEggless && matchesSearch;
  });

  const totalEstimatedValue = orders.reduce(
    (sum, item) => sum + Number(item.estimatedPrice || 0),
    0
  );

  const handleStatusChange = (id, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: nextStatus } : order
      )
    );
    if (activeOrder?.id === id) {
      setActiveOrder((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  const handleDeleteOrder = (id) => {
    setOrders((prev) => prev.filter((order) => order.id !== id));
    if (activeOrder?.id === id) setActiveOrder(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Private Admin • Custom Orders ({orders.length})
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Manage <span className="text-pink-600">Customize Cake</span> Requests
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Review bespoke cake specs, sponge/frosting choices, add-ons, and kitchen order status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-pink-50 border border-pink-100 text-pink-700 text-xs font-bold">
            🎨 Est. Pipeline: ৳{totalEstimatedValue.toLocaleString()}
          </div>

          <Link
            href="/customize-cake"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>➕</span>
            <span>New Custom Order</span>
          </Link>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {statusOptions.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSelectedStatus(st)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition ${
                selectedStatus === st
                  ? "bg-pink-600 text-white shadow-sm"
                  : "bg-pink-50/70 text-gray-600 hover:bg-pink-100 hover:text-pink-600"
              }`}
            >
              {st}
            </button>
          ))}

          <label className="inline-flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={egglessOnly}
              onChange={(e) => setEgglessOnly(e.target.checked)}
              className="w-3.5 h-3.5 accent-emerald-600 rounded"
            />
            <span>Eggless Only</span>
          </label>
        </div>

        <div className="w-full lg:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ID, customer, flavor..."
            className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
          />
        </div>
      </div>

      {/* Custom Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">🎂</span>
          <h3 className="text-lg font-bold text-gray-900">No custom cake orders found</h3>
          <p className="text-sm text-gray-500">
            Try changing the status filter or search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Reference Photo */}
                <div className="relative h-52 w-full bg-pink-50 overflow-hidden">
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
                      <h2 className="text-base font-extrabold text-gray-900">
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
                      <strong className="text-gray-800">Filling:</strong>{" "}
                      {order.filling}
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
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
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
                    onClick={() => setActiveOrder(order)}
                    className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteOrder(order.id)}
                    className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Blueprint Modal */}
      {activeOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setActiveOrder(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
            onClick={(e) => e.stopPropagation()}
          >
            {activeOrder.referenceImage && (
              <div className="relative h-52 w-full bg-pink-50">
                <img
                  src={activeOrder.referenceImage}
                  alt={activeOrder.flavor}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveOrder(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
                  #{activeOrder.id} • {activeOrder.occasion}
                </span>
                <span className="text-xl font-extrabold text-pink-600">
                  ৳{Number(activeOrder.estimatedPrice).toLocaleString()}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  Custom {activeOrder.flavor}
                </h2>
                <p className="text-xs text-gray-500">
                  {activeOrder.customerName} ({activeOrder.phone}) •{" "}
                  {activeOrder.deliveryArea}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs bg-pink-50/50 border border-pink-100 rounded-2xl p-3.5">
                <div>
                  <span className="text-gray-400 block">Shape & Weight</span>
                  <strong className="text-gray-800">
                    {activeOrder.shape} ({activeOrder.weight})
                  </strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Color Theme</span>
                  <strong className="text-gray-800">
                    {activeOrder.colorTheme}
                  </strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Filling</span>
                  <strong className="text-gray-800">{activeOrder.filling}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Frosting</span>
                  <strong className="text-gray-800">{activeOrder.frosting}</strong>
                </div>
              </div>

              {activeOrder.cakeMessage && (
                <p className="text-xs text-pink-700 bg-pink-50 px-3.5 py-2 rounded-2xl font-semibold">
                  Cake Message: &ldquo;{activeOrder.cakeMessage}&rdquo;
                </p>
              )}

              {activeOrder.specialInstructions && (
                <p className="text-xs text-gray-600 bg-gray-50 border border-gray-100 px-3.5 py-2.5 rounded-2xl">
                  <strong className="text-gray-800">Notes: </strong>
                  {activeOrder.specialInstructions}
                </p>
              )}

              <div className="pt-2 flex items-center justify-between gap-2">
                <select
                  value={activeOrder.status}
                  onChange={(e) =>
                    handleStatusChange(activeOrder.id, e.target.value)
                  }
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
                  onClick={() => setActiveOrder(null)}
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

export default CustomizeCake;








