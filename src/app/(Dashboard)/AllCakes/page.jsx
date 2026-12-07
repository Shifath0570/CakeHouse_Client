
"use client";

import React, { useState } from "react";
import Link from "next/link";
import CakeFilterSection from "../../components/Dashboard/AllCakes/CakeFilterSection";
import CakeCard from "../../components/Dashboard/AllCakes/CakeCard";
import CakeDetailsModal from "../../components/Dashboard/AllCakes/CakeDetailsModal";

const initialCakes = [
  {
    id: "CAKE-101",
    name: "Belgian Chocolate Truffle",
    category: "Chocolate",
    price: 2100,
    discountPrice: 1850,
    weight: "1.5 lbs",
    flavor: "Belgian Chocolate",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    description:
      "Rich dark Belgian chocolate sponge layered with silky ganache, roasted cocoa nibs, and chocolate curls.",
    ingredients: "Dark Belgian chocolate, dairy cream, cocoa powder, wheat flour",
    egglessAvailable: true,
    inStock: true,
  },
  {
    id: "CAKE-102",
    name: "Classic Strawberry Velvet",
    category: "Birthday",
    price: 1750,
    discountPrice: 1550,
    weight: "1.5 lbs",
    flavor: "Strawberry",
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    description:
      "Soft crimson velvet layers filled with whipped cream cheese frosting and topped with fresh glazed strawberries.",
    ingredients: "Fresh strawberries, cream cheese, butter, vanilla bean, wheat flour",
    egglessAvailable: true,
    inStock: true,
  },
  {
    id: "CAKE-103",
    name: "Royal Floral Wedding Tier",
    category: "Wedding",
    price: 6800,
    discountPrice: null,
    weight: "5.0 lbs",
    flavor: "Vanilla Bean",
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    description:
      "Two-tier Madagascar vanilla bean sponge finished in smooth Swiss meringue buttercream with hand-piped pastel blooms.",
    ingredients: "Madagascar vanilla pod, egg whites, butter, almond flour",
    egglessAvailable: false,
    inStock: false,
  },
  {
    id: "CAKE-104",
    name: "Ferrero Hazelnut Crunch",
    category: "Chocolate",
    price: 2450,
    discountPrice: 2200,
    weight: "2.0 lbs",
    flavor: "Hazelnut",
    badge: "Chef's Pick",
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    description:
      "Roasted hazelnut praline mousse sandwiched between moist chocolate layers and crowned with whole Ferrero Rocher.",
    ingredients: "Roasted hazelnuts, Nutella praline, dark chocolate, wafer crunch",
    egglessAvailable: true,
    inStock: true,
  },
  {
    id: "CAKE-105",
    name: "Rose Swirl Cupcake Box",
    category: "Cupcakes",
    price: 950,
    discountPrice: 820,
    weight: "Box of 6",
    flavor: "Red Velvet",
    badge: "Fresh Today",
    image:
      "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80",
    description:
      "Assorted red velvet and vanilla bean cupcakes piped with signature rose buttercream swirls and edible pearls.",
    ingredients: "Butter, cream cheese, buttermilk, cocoa, edible sugar pearls",
    egglessAvailable: true,
    inStock: true,
  },
  {
    id: "CAKE-106",
    name: "Lemon Blueberry Summer Tart Cake",
    category: "Fruit",
    price: 1900,
    discountPrice: null,
    weight: "1.5 lbs",
    flavor: "Lemon Blueberry",
    badge: "Seasonal",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    description:
      "Zesty lemon sponge infused with wild blueberry compote, mascarpone cream, and fresh garden berries.",
    ingredients: "Fresh blueberries, lemon zest, mascarpone cheese, honey",
    egglessAvailable: false,
    inStock: true,
  },
];

const categories = ["All", "Birthday", "Chocolate", "Wedding", "Cupcakes", "Fruit", "Custom"];

const AllCakes = () => {
  const [cakes, setCakes] = useState(initialCakes);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCake, setSelectedCake] = useState(null);

  const filteredCakes = cakes.filter((cake) => {
    const matchesCategory =
      selectedCategory === "All" || cake.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      cake.name.toLowerCase().includes(query) ||
      cake.flavor.toLowerCase().includes(query) ||
      cake.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const handleToggleStock = (id) => {
    setCakes((prev) =>
      prev.map((cake) =>
        cake.id === id ? { ...cake, inStock: !cake.inStock } : cake
      )
    );
  };

  const handleDelete = (id) => {
    setCakes((prev) => prev.filter((cake) => cake.id !== id));
    if (selectedCake?.id === id) setSelectedCake(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Store Catalog ({cakes.length})
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            All <span className="text-pink-600">Cakes</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage catalog pricing, stock availability, and dietary options.
          </p>
        </div>

        <Link
          href="/AllCakesForm"
          className="self-start sm:self-center inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
        >
          <span>➕</span>
          <span>Add New Cake</span>
        </Link>
      </div>

      {/* Filter Pills + Search Bar */}
      <CakeFilterSection
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Cakes Grid */}
      {filteredCakes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">🎂</span>
          <h3 className="text-lg font-bold text-gray-900">No cakes found</h3>
          <p className="text-sm text-gray-500">
            Try clearing your search filter or add a new cake to the catalog.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCakes.map((cake) => (
            <CakeCard
              key={cake.id}
              cake={cake}
              onToggleStock={handleToggleStock}
              onSelectCake={setSelectedCake}
              onDeleteCake={handleDelete}
            />
          ))}
        </div>
      )}

      <CakeDetailsModal
        cake={selectedCake}
        onClose={() => setSelectedCake(null)}
      />
    </div>
  );
};

export default AllCakes;




