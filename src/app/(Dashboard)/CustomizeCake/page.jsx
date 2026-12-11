
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import CustomizeCakeFilterSection from "../../components/Dashboard/CustomizeCake/CustomizeCakeFilterSection";
import CustomizeCakeCard from "../../components/Dashboard/CustomizeCake/CustomizeCakeCard";
import CustomizeCakeDetailsModal from "../../components/Dashboard/CustomizeCake/CustomizeCakeDetailsModal";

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
    setActiveOrder((prev) =>
      prev && prev.id === id ? { ...prev, status: nextStatus } : prev
    );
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
      <CustomizeCakeFilterSection
        statusOptions={statusOptions}
        selectedStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
        egglessOnly={egglessOnly}
        onToggleEgglessOnly={setEgglessOnly}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Custom Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">🎂</span>
          <h3 className="text-lg font-bold text-gray-900">
            No custom cake orders found
          </h3>
          <p className="text-sm text-gray-500">
            Try changing the status filter or search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredOrders.map((order) => (
            <CustomizeCakeCard
              key={order.id}
              order={order}
              statusOptions={statusOptions}
              statusBadgeStyles={statusBadgeStyles}
              onStatusChange={handleStatusChange}
              onInspect={setActiveOrder}
              onDeleteOrder={handleDeleteOrder}
            />
          ))}
        </div>
      )}

      <CustomizeCakeDetailsModal
        order={activeOrder}
        statusOptions={statusOptions}
        onStatusChange={handleStatusChange}
        onClose={() => setActiveOrder(null)}
      />
    </div>
  );
};

export default CustomizeCake;





