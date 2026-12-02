"use client";

import React from "react";
import Link from "next/link";

const highlights = [
  {
    value: "2,400+",
    label: "Celebration Cakes Delivered",
  },
  {
    value: "100%",
    label: "Baked Fresh on Order Day",
  },
  {
    value: "4.9 ★",
    label: "Average Customer Rating",
  },
  {
    value: "60 Min",
    label: "Express City Dispatch",
  },
];

const values = [
  {
    icon: "🍫",
    title: "Real Belgian & Dairy Ingredients",
    description:
      "We bake with pure couverture chocolate, farm-fresh cream, real butter, and seasonal fruits—never artificial premixes or hydrogenated toppings.",
  },
  {
    icon: "🎨",
    title: "Handcrafted Custom Designs",
    description:
      "Every birthday tier, floral wedding cake, and bento box is piped by hand to match your theme, color palette, and personalized message.",
  },
  {
    icon: "❄️",
    title: "Chilled Safe-Box Delivery",
    description:
      "Our temperature-insulated packaging and dedicated riders ensure your cake arrives at your doorstep looking exactly like it left our kitchen.",
  },
];

const bakers = [
  {
    name: " Chef Farhana Rahman",
    role: "Founder & Head Pastry Chef",
    specialty: "Belgian Truffle & Tiered Wedding Cakes",
    image:
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Arifuzzaman Chowdhury",
    role: "Lead Cake Decorator",
    specialty: "Buttercream Florals & Custom Theme Sculpting",
    image:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Tasnim Sultana",
    role: "Artisan Baker & Quality Lead",
    specialty: "Eggless Sponges, Cupcakes & Fruit Tarts",
    image:
      "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=600&q=80",
  },
];

const AboutUs = () => {
  return (
    <section className="min-h-screen bg-pink-50/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Hero Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl border border-pink-100 p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="space-y-5">
            <span className="inline-block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              Our Sweet Story
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Baking Memories into Every Slice at{" "}
              <span className="text-pink-600">cakeHouse</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Started in Chattogram as a small home studio with a single deck oven,{" "}
              <strong className="text-gray-800">cakeHouse</strong> was built on a simple promise: celebration cakes should taste just as unforgettable as they look.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Whether it is a midnight birthday surprise, an intimate anniversary dinner, or a multi-tier wedding centerpiece, we bake every sponge from scratch on the morning of your delivery.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/PublicRoute/allcakes"
                className="px-6 py-3 text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
              >
                Explore Our Cakes
              </Link>
              <Link
                href="/PublicRoute/customerorders"
                className="px-6 py-3 text-sm font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
              >
                See Customer Proofs
              </Link>
            </div>
          </div>

          {/* Kitchen Showcase Image */}
          <div className="relative">
            <div className="h-80 sm:h-96 w-full rounded-3xl overflow-hidden bg-pink-50 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                alt="cakeHouse pastry chef decorating a fresh cake"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-5 left-5 sm:left-8 bg-white border border-pink-100 rounded-2xl px-5 py-3.5 shadow-md flex items-center gap-3">
              <span className="text-2xl">🎂</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
                  Freshness Guarantee
                </p>
                <p className="text-sm font-extrabold text-gray-900">
                  Zero Frozen Cakes — Ever
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Numbers / Trust Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-3xl border border-pink-100 p-6 text-center shadow-sm"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-pink-600">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Why Choose Us / Core Values */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              Why cakeHouse
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Crafted with Care, Delivered with Joy
            </h2>
            <p className="text-sm text-gray-500">
              Three standards we never compromise on in our kitchen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-3xl border border-pink-100 p-7 shadow-sm hover:shadow-md transition space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-2xl">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{val.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Meet Our Bakers */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              Our Pastry Team
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Meet the Hands Behind the Whisk
            </h2>
            <p className="text-sm text-gray-500">
              Passionate pastry artists dedicated to making every celebration sweeter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bakers.map((baker) => (
              <div
                key={baker.name}
                className="bg-white rounded-3xl border border-pink-100 overflow-hidden shadow-sm hover:shadow-md transition text-center"
              >
                <div className="h-64 w-full bg-pink-50 overflow-hidden">
                  <img
                    src={baker.image}
                    alt={baker.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6 space-y-1">
                  <h3 className="text-lg font-bold text-gray-900">{baker.name}</h3>
                  <p className="text-xs font-semibold text-pink-600 uppercase tracking-wide">
                    {baker.role}
                  </p>
                  <p className="text-xs text-gray-500 pt-2">{baker.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Store Location & CTA Banner */}
        <div className="bg-gradient-to-r from-pink-600 to-rose-500 rounded-3xl p-8 sm:p-10 text-white shadow-md flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Visit Our Bakery or Order Online
            </h2>
            <p className="text-sm text-pink-100 leading-relaxed">
              House 14, Road 3, GEC Circle, Chattogram • Open Daily: 9:00 AM – 10:30 PM
            </p>
            <p className="text-xs text-pink-100">
              Need a custom theme cake? Place your order at least 24 hours ahead for bespoke designs.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/PublicRoute/occasions"
              className="px-6 py-3 text-sm font-bold text-pink-600 bg-white rounded-full hover:bg-pink-50 transition shadow-sm"
            >
              Claim Occasion Offers
            </Link>
            <Link
              href="/PublicRoute/allcakes"
              className="px-6 py-3 text-sm font-semibold text-white border border-white/40 rounded-full hover:bg-white/10 transition"
            >
              Browse Full Menu
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;


