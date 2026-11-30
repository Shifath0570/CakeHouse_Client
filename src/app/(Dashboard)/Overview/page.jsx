"use client";

import React from "react";
import Link from "next/link";
import { authClient } from "../../lib/auth-client";

const stats = [
  {
    label: "Total Revenue",
    value: "৳1,48,500",
    change: "+14.2% this month",
    icon: "💰",
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Active Orders",
    value: "24",
    change: "6 due for today",
    icon: "📦",
    accent: "bg-pink-50 text-pink-600",
  },
  {
    label: "Catalog Cakes",
    value: "38",
    change: "14 occasion specials",
    icon: "🎂",
    accent: "bg-amber-50 text-amber-700",
  },
  {
    label: "Customer Rating",
    value: "4.9 / 5.0",
    change: "412 verified reviews",
    icon: "⭐",
    accent: "bg-purple-50 text-purple-700",
  },
];

const recentOrders = [
  {
    id: "ORD-8504",
    customer: "Nusrat Jahan",
    cake: "Belgian Chocolate Truffle (2.0 lbs)",
    occasion: "Birthday",
    amount: 2450,
    status: "Baking",
    deliveryDate: "Today, 6:00 PM",
  },
  {
    id: "ORD-8503",
    customer: "Tanvir Ahmed",
    cake: "Royal Floral Wedding Tier (5.0 lbs)",
    occasion: "Wedding",
    amount: 6500,
    status: "Out for Delivery",
    deliveryDate: "Today, 4:30 PM",
  },
  {
    id: "ORD-8502",
    customer: "Farhana Islam",
    cake: "Velvet Rose & Gold Heart Cake (2.0 lbs)",
    occasion: "Anniversary",
    amount: 2100,
    status: "Delivered",
    deliveryDate: "Yesterday",
  },
  {
    id: "ORD-8501",
    customer: "Rafiul Karim",
    cake: "Ferrero Hazelnut Crunch (1.5 lbs)",
    occasion: "Graduation",
    amount: 1850,
    status: "Pending",
    deliveryDate: "Dec 01, 2026",
  },
  {
    id: "ORD-8499",
    customer: "Sadia Rahman",
    cake: "Pastel Cloud & Teddy Bear Cake (2.0 lbs)",
    occasion: "Baby Shower",
    amount: 2400,
    status: "Delivered",
    deliveryDate: "Nov 29, 2026",
  },
];

const topCakes = [
  { name: "Belgian Chocolate Truffle", orders: 124, revenue: "৳2,29,400", share: "88%" },
  { name: "Ferrero Hazelnut Crunch", orders: 98, revenue: "৳2,15,600", share: "74%" },
  { name: "Classic Strawberry Velvet", orders: 86, revenue: "৳1,41,900", share: "62%" },
  { name: "Salted Caramel Drip Cake", orders: 71, revenue: "৳1,38,450", share: "51%" },
];

const quickActions = [
  { label: "Add New Cake", href: "/dashboard/all-cakes-form", icon: "➕" },
  { label: "Add Occasion Cake", href: "/dashboard/occasions-cake-form", icon: "🎉" },
  { label: "Custom Requests", href: "/dashboard/customize-cake", icon: "🎨" },
  { label: "Post Customer Review", href: "/dashboard/customer-review-form", icon: "✍️" },
];

const statusBadge = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Out for Delivery":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "Baking":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-pink-50 text-pink-600 border-pink-200";
  }
};

export default function Overview() {
  const { data: session } = authClient.useSession();

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Store Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}!
          </h1>
          <p className="text-sm text-gray-500">
            Here is what&apos;s baking at <span className="font-semibold text-pink-600">cakeHouse</span> today.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap gap-2.5">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-pink-200 text-gray-700 bg-pink-50/40 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition"
            >
              <span>{action.icon}</span>
              <span>{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-3xl border border-pink-100 p-6 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">{stat.label}</span>
              <span className="w-10 h-10 rounded-2xl bg-pink-50 flex items-center justify-center text-lg">
                {stat.icon}
              </span>
            </div>

            <div className="space-y-1.5">
              <p className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {stat.value}
              </p>
              <span
                className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full ${stat.accent}`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Split: Recent Orders (Left 2/3) + Bestsellers (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-pink-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Customer Orders</h2>
              <p className="text-xs text-gray-500">Live bakery queue and delivery schedule</p>
            </div>
            <Link
              href="/dashboard/customize-cake"
              className="text-xs font-semibold text-pink-600 hover:underline"
            >
              View Custom Orders →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-pink-50/50 text-[11px] font-bold uppercase tracking-wider text-gray-500 border-b border-pink-100">
                  <th className="py-3.5 px-5">Order</th>
                  <th className="py-3.5 px-4">Customer & Cake</th>
                  <th className="py-3.5 px-4">Delivery</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-pink-50/20 transition">
                    <td className="py-3.5 px-5 font-mono text-xs font-bold text-gray-700 whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-gray-900">{order.customer}</p>
                      <p className="text-xs text-gray-500">{order.cake}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-gray-600 whitespace-nowrap">
                      {order.deliveryDate}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900 whitespace-nowrap">
                      ৳{order.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${statusBadge(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performing Cakes */}
        <div className="bg-white rounded-3xl border border-pink-100 p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Top Selling Cakes</h2>
                <p className="text-xs text-gray-500">Most ordered flavors this month</p>
              </div>
              <Link
                href="/dashboard/all-cakes"
                className="text-xs font-semibold text-pink-600 hover:underline"
              >
                All Cakes
              </Link>
            </div>

            <div className="space-y-4 pt-2">
              {topCakes.map((cake) => (
                <div key={cake.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-gray-800">{cake.name}</span>
                    <span className="font-bold text-pink-600">{cake.revenue}</span>
                  </div>
                  <div className="w-full h-2 bg-pink-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-pink-600 rounded-full"
                      style={{ width: cake.share }}
                    />
                  </div>
                  <p className="text-[11px] text-gray-400">{cake.orders} orders completed</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kitchen Capacity Summary Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 text-white space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-pink-100">
              Today&apos;s Baking Slots
            </p>
            <p className="text-lg font-extrabold">18 / 25 Slots Booked</p>
            <p className="text-xs text-pink-100">
              7 same-day custom cake slots still open for evening delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}