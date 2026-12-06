// "use client";

// import React, { useState } from "react";
// import Link from "next/link";

// const initialCakes = [
//   {
//     id: "CAKE-101",
//     name: "Belgian Chocolate Truffle",
//     category: "Chocolate",
//     price: 2100,
//     discountPrice: 1850,
//     weight: "1.5 lbs",
//     flavor: "Belgian Chocolate",
//     badge: "Bestseller",
//     image:
//       "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
//     description:
//       "Rich dark Belgian chocolate sponge layered with silky ganache, roasted cocoa nibs, and chocolate curls.",
//     ingredients: "Dark Belgian chocolate, dairy cream, cocoa powder, wheat flour",
//     egglessAvailable: true,
//     inStock: true,
//   },
//   {
//     id: "CAKE-102",
//     name: "Classic Strawberry Velvet",
//     category: "Birthday",
//     price: 1750,
//     discountPrice: 1550,
//     weight: "1.5 lbs",
//     flavor: "Strawberry",
//     badge: "Popular",
//     image:
//       "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
//     description:
//       "Soft crimson velvet layers filled with whipped cream cheese frosting and topped with fresh glazed strawberries.",
//     ingredients: "Fresh strawberries, cream cheese, butter, vanilla bean, wheat flour",
//     egglessAvailable: true,
//     inStock: true,
//   },
//   {
//     id: "CAKE-103",
//     name: "Royal Floral Wedding Tier",
//     category: "Wedding",
//     price: 6800,
//     discountPrice: null,
//     weight: "5.0 lbs",
//     flavor: "Vanilla Bean",
//     badge: "Premium",
//     image:
//       "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
//     description:
//       "Two-tier Madagascar vanilla bean sponge finished in smooth Swiss meringue buttercream with hand-piped pastel blooms.",
//     ingredients: "Madagascar vanilla pod, egg whites, butter, almond flour",
//     egglessAvailable: false,
//     inStock: false,
//   },
//   {
//     id: "CAKE-104",
//     name: "Ferrero Hazelnut Crunch",
//     category: "Chocolate",
//     price: 2450,
//     discountPrice: 2200,
//     weight: "2.0 lbs",
//     flavor: "Hazelnut",
//     badge: "Chef's Pick",
//     image:
//       "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
//     description:
//       "Roasted hazelnut praline mousse sandwiched between moist chocolate layers and crowned with whole Ferrero Rocher.",
//     ingredients: "Roasted hazelnuts, Nutella praline, dark chocolate, wafer crunch",
//     egglessAvailable: true,
//     inStock: true,
//   },
//   {
//     id: "CAKE-105",
//     name: "Rose Swirl Cupcake Box",
//     category: "Cupcakes",
//     price: 950,
//     discountPrice: 820,
//     weight: "Box of 6",
//     flavor: "Red Velvet",
//     badge: "Fresh Today",
//     image:
//       "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80",
//     description:
//       "Assorted red velvet and vanilla bean cupcakes piped with signature rose buttercream swirls and edible pearls.",
//     ingredients: "Butter, cream cheese, buttermilk, cocoa, edible sugar pearls",
//     egglessAvailable: true,
//     inStock: true,
//   },
//   {
//     id: "CAKE-106",
//     name: "Lemon Blueberry Summer Tart Cake",
//     category: "Fruit",
//     price: 1900,
//     discountPrice: null,
//     weight: "1.5 lbs",
//     flavor: "Lemon Blueberry",
//     badge: "Seasonal",
//     image:
//       "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
//     description:
//       "Zesty lemon sponge infused with wild blueberry compote, mascarpone cream, and fresh garden berries.",
//     ingredients: "Fresh blueberries, lemon zest, mascarpone cheese, honey",
//     egglessAvailable: false,
//     inStock: true,
//   },
// ];

// const categories = ["All", "Birthday", "Chocolate", "Wedding", "Cupcakes", "Fruit", "Custom"];

// const AllCakes = () => {
//   const [cakes, setCakes] = useState(initialCakes);
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedCake, setSelectedCake] = useState(null);

//   const filteredCakes = cakes.filter((cake) => {
//     const matchesCategory =
//       selectedCategory === "All" || cake.category === selectedCategory;
//     const query = searchQuery.toLowerCase();
//     const matchesSearch =
//       cake.name.toLowerCase().includes(query) ||
//       cake.flavor.toLowerCase().includes(query) ||
//       cake.category.toLowerCase().includes(query);
//     return matchesCategory && matchesSearch;
//   });

//   const handleToggleStock = (id) => {
//     setCakes((prev) =>
//       prev.map((cake) =>
//         cake.id === id ? { ...cake, inStock: !cake.inStock } : cake
//       )
//     );
//   };

//   const handleDelete = (id) => {
//     setCakes((prev) => prev.filter((cake) => cake.id !== id));
//     if (selectedCake?.id === id) setSelectedCake(null);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Page Header */}
//       <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
//             Store Catalog ({cakes.length})
//           </span>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
//             All <span className="text-pink-600">Cakes</span>
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Manage catalog pricing, stock availability, and dietary options.
//           </p>
//         </div>

//         <Link
//           href="/AllCakesForm"
//           className="self-start sm:self-center inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
//         >
//           <span>➕</span>
//           <span>Add New Cake</span>
//         </Link>
//       </div>

//       {/* Filter Pills + Search Bar */}
//       <div className="bg-white rounded-3xl border border-pink-100 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
//         <div className="flex flex-wrap gap-2">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               type="button"
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-4 py-1.5 text-xs font-semibold rounded-full transition ${
//                 selectedCategory === cat
//                   ? "bg-pink-600 text-white shadow-sm"
//                   : "bg-pink-50/60 text-gray-600 hover:bg-pink-100 hover:text-pink-600"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         <div className="w-full lg:w-72">
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search cake name or flavor..."
//             className="w-full px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-pink-600"
//           />
//         </div>
//       </div>

//       {/* Cakes Grid */}
//       {filteredCakes.length === 0 ? (
//         <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
//           <span className="text-4xl block">🎂</span>
//           <h3 className="text-lg font-bold text-gray-900">No cakes found</h3>
//           <p className="text-sm text-gray-500">
//             Try clearing your search filter or add a new cake to the catalog.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {filteredCakes.map((cake) => (
//             <div
//               key={cake.id}
//               className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
//             >
//               <div>
//                 {/* Top Image */}
//                 <div className="relative h-56 w-full bg-pink-50 overflow-hidden">
//                   <img
//                     src={cake.image}
//                     alt={cake.name}
//                     className="w-full h-full object-cover hover:scale-105 transition duration-300"
//                   />

//                   {cake.badge && (
//                     <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-pink-600 rounded-full shadow-sm">
//                       {cake.badge}
//                     </span>
//                   )}

//                   <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-gray-900/75 text-white rounded-full">
//                     {cake.weight}
//                   </span>
//                 </div>

//                 {/* Card Body */}
//                 <div className="p-5 space-y-3">
//                   <div className="flex items-center justify-between text-xs">
//                     <span className="font-semibold text-pink-600 uppercase tracking-wide">
//                       {cake.category}
//                     </span>
//                     <span className="text-gray-400">{cake.flavor}</span>
//                   </div>

//                   <h3 className="text-lg font-bold text-gray-900">{cake.name}</h3>

//                   <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
//                     {cake.description}
//                   </p>

//                   {/* Dietary & Stock Badges */}
//                   <div className="flex flex-wrap gap-1.5 pt-1">
//                     {cake.egglessAvailable && (
//                       <span className="px-2.5 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 rounded-full">
//                         Eggless Option
//                       </span>
//                     )}
//                     <button
//                       type="button"
//                       onClick={() => handleToggleStock(cake.id)}
//                       title="Click to toggle stock status"
//                       className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full transition ${
//                         cake.inStock
//                           ? "bg-pink-50 text-pink-600 hover:bg-pink-100"
//                           : "bg-gray-100 text-gray-500 hover:bg-gray-200"
//                       }`}
//                     >
//                       {cake.inStock ? "● In Stock" : "○ Pre-order Only"}
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Price & Actions Footer */}
//               <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
//                 <div>
//                   <span className="text-[11px] text-gray-400 block">Price</span>
//                   <div className="flex items-baseline gap-2">
//                     <span className="text-lg font-extrabold text-gray-900">
//                       ৳{Number(cake.discountPrice || cake.price).toLocaleString()}
//                     </span>
//                     {cake.discountPrice && (
//                       <span className="text-xs text-gray-400 line-through">
//                         ৳{Number(cake.price).toLocaleString()}
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <button
//                     type="button"
//                     onClick={() => setSelectedCake(cake)}
//                     className="px-3.5 py-2 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
//                   >
//                     Details
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleDelete(cake.id)}
//                     className="px-3.5 py-2 text-xs font-semibold text-red-500 bg-red-50 rounded-full hover:bg-red-500 hover:text-white transition"
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Details Modal */}
//       {selectedCake && (
//         <div
//           className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
//           onClick={() => setSelectedCake(null)}
//         >
//           <div
//             className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="relative h-60 w-full bg-pink-50">
//               <img
//                 src={selectedCake.image}
//                 alt={selectedCake.name}
//                 className="w-full h-full object-cover"
//               />
//               <button
//                 type="button"
//                 onClick={() => setSelectedCake(null)}
//                 className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="p-6 space-y-4">
//               <div className="flex items-center justify-between">
//                 <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
//                   {selectedCake.category} • {selectedCake.flavor}
//                 </span>
//                 <span className="text-xs font-semibold text-gray-500">
//                   {selectedCake.weight}
//                 </span>
//               </div>

//               <h2 className="text-2xl font-extrabold text-gray-900">
//                 {selectedCake.name}
//               </h2>

//               <p className="text-sm text-gray-600 leading-relaxed">
//                 {selectedCake.description}
//               </p>

//               {selectedCake.ingredients && (
//                 <div className="p-3 rounded-2xl bg-pink-50/60 border border-pink-100 text-xs text-gray-600">
//                   <strong className="text-gray-800">Ingredients: </strong>
//                   {selectedCake.ingredients}
//                 </div>
//               )}

//               <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
//                 <div className="flex items-baseline gap-2">
//                   <span className="text-2xl font-extrabold text-pink-600">
//                     ৳{Number(selectedCake.discountPrice || selectedCake.price).toLocaleString()}
//                   </span>
//                   {selectedCake.discountPrice && (
//                     <span className="text-sm text-gray-400 line-through">
//                       ৳{Number(selectedCake.price).toLocaleString()}
//                     </span>
//                   )}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setSelectedCake(null)}
//                   className="px-5 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllCakes;



"use client";

import React, { useState } from "react";
import Link from "next/link";
import CakeFilterSection from "../../components/Dashboard/CakeFilterSection";
import CakeCard from "../../components/Dashboard/CakeCard";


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

      {/* Details Modal */}
      {selectedCake && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedCake(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-xl border border-pink-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full bg-pink-50">
              <img
                src={selectedCake.image}
                alt={selectedCake.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedCake(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-700 font-bold hover:bg-pink-600 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 text-xs font-semibold text-pink-600 bg-pink-50 rounded-full">
                  {selectedCake.category} • {selectedCake.flavor}
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  {selectedCake.weight}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900">
                {selectedCake.name}
              </h2>

              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedCake.description}
              </p>

              {selectedCake.ingredients && (
                <div className="p-3 rounded-2xl bg-pink-50/60 border border-pink-100 text-xs text-gray-600">
                  <strong className="text-gray-800">Ingredients: </strong>
                  {selectedCake.ingredients}
                </div>
              )}

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-pink-600">
                    ৳{Number(selectedCake.discountPrice || selectedCake.price).toLocaleString()}
                  </span>
                  {selectedCake.discountPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      ৳{Number(selectedCake.price).toLocaleString()}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCake(null)}
                  className="px-5 py-2 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition"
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

export default AllCakes;







