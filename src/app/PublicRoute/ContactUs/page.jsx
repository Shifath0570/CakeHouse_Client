"use client";

import React, { useState } from "react";
import Link from "next/link";

const contactChannels = [
  {
    icon: "📍",
    title: "Bakery Kitchen & Pickup",
    primary: "House 24, Road 3, GEC Circle",
    secondary: "Chattogram 4000, Bangladesh",
  },
  {
    icon: "📞",
    title: "Order & Support Hotline",
    primary: "+880 1711-234567",
    secondary: "WhatsApp & Phone • 9:00 AM – 10:00 PM",
  },
  {
    icon: "✉️",
    title: "Email Inquiries",
    primary: "hello@cakehouse.com.bd",
    secondary: "Custom quotes & corporate orders",
  },
  {
    icon: "🚚",
    title: "Same-Day Delivery",
    primary: "Chattogram Metro Areas",
    secondary: "GEC, Khulshi, Agrabad, Panchlaish, Halishahar",
  },
];

const inquiryTopics = [
  "Custom Cake Design Quote",
  "Existing Order Tracking",
  "Wedding & Event Catering",
  "Eggless / Allergy Inquiry",
  "Corporate Bulk Order",
  "Feedback & Support",
];

const initialFormState = {
  fullName: "",
  phone: "",
  email: "",
  topic: "Custom Cake Design Quote",
  orderId: "",
  eventDate: "",
  message: "",
};

const ContactUs = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Ready to connect with POST /api/contact
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log("Contact Inquiry Payload:", {
      ...formData,
      submittedAt: new Date().toISOString(),
    });

    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setSubmitted(false);
  };

  return (
    <section className="min-h-screen bg-pink-50/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Header */}
        <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-100 rounded-full">
              We&apos;d Love to Bake For You
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Contact <span className="text-pink-600">cakeHouse</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Have a question about custom cake designs, same-day delivery slots, or event orders? Send us a note or reach our bakery team directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/PublicRoute/allcakes"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
            >
              Browse All Cakes
            </Link>
            <Link
              href="/customize-cake"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
            >
              Design Custom Cake →
            </Link>
          </div>
        </div>

        {/* Quick Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactChannels.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl border border-pink-100 p-5 shadow-sm space-y-2"
            >
              <span className="w-10 h-10 rounded-2xl bg-pink-50 text-xl flex items-center justify-center">
                {item.icon}
              </span>
              <h2 className="text-sm font-bold text-gray-900">{item.title}</h2>
              <p className="text-sm font-semibold text-pink-600">
                {item.primary}
              </p>
              <p className="text-xs text-gray-500">{item.secondary}</p>
            </div>
          ))}
        </div>

        {/* Main Split: Inquiry Form (Left 2/3) + Bakery Hours & FAQs (Right 1/3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="border-b border-pink-100 pb-3">
              <h2 className="text-lg font-extrabold text-gray-900">
                Send Us a Message
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Our pastry coordinator typically responds within 30 minutes during bakery hours.
              </p>
            </div>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-2 font-medium">
                  <span>💌</span>
                  <span>
                    Thanks, <strong>{formData.fullName || "Friend"}</strong>! Your message has been received. We&apos;ll reach out shortly.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900 self-start sm:self-center"
                >
                  Send Another
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Nusrat Jahan"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="017XXXXXXXX"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Inquiry Topic *
                </label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-600"
                >
                  {inquiryTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Order ID (If applicable)
                </label>
                <input
                  type="text"
                  name="orderId"
                  value={formData.orderId}
                  onChange={handleChange}
                  placeholder="e.g. ORD-8504"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Celebration / Event Date (Optional)
                </label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your cake flavor ideas, delivery location, guest count, or questions..."
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-pink-600"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-7 py-2.5 text-sm font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message →"}
              </button>
            </div>
          </form>

          {/* Right Sidebar: Bakery Hours & Quick Answers */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-pink-100 p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-gray-900">
                Bakery & Delivery Hours
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                  <span className="text-gray-500">Saturday – Thursday</span>
                  <span className="font-bold text-gray-800">
                    9:00 AM – 10:30 PM
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                  <span className="text-gray-500">Friday</span>
                  <span className="font-bold text-gray-800">
                    2:30 PM – 11:00 PM
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-gray-500">Midnight Delivery</span>
                  <span className="font-bold text-pink-600">
                    11:30 PM (Pre-book)
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-pink-100 p-6 shadow-sm space-y-3">
              <h3 className="text-base font-extrabold text-gray-900">
                Quick Ordering Notes
              </h3>
              <ul className="space-y-2.5 text-xs text-gray-600 leading-relaxed">
                <li className="p-3 rounded-2xl bg-pink-50/60 border border-pink-100">
                  <strong className="text-gray-900 block mb-0.5">
                    Same-Day Cakes
                  </strong>
                  Order before 3:00 PM for same-evening chilled delivery across Chattogram.
                </li>
                <li className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                  <strong className="text-emerald-900 block mb-0.5">
                    100% Eggless Options
                  </strong>
                  Available for chocolate, vanilla, red velvet, and fruit sponge cakes on request.
                </li>
                <li className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100">
                  <strong className="text-amber-900 block mb-0.5">
                    Multi-Tier & Wedding Cakes
                  </strong>
                  Please reach out at least 48–72 hours ahead for custom tier consultations.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;