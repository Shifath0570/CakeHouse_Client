
// "use client";

// import React, { useCallback, useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { authClient } from "../../lib/auth-client";
// import OccasionCakeFilterSection from "../../components/Dashboard/OccasionCakes/OccasionCakeFilterSection";
// import OccasionCakeCard from "../../components/Dashboard/OccasionCakes/OccasionCakeCard";
// import OccasionCakeDetailsModal from "../../components/Dashboard/OccasionCakes/OccasionCakeDetailsModal";
// import DeleteConfirmModal from "../../components/DeleteConfirmModal";


// const occasionsList = [
//   "All",
//   "Birthday",
//   "Anniversary",
//   "Wedding",
//   "Baby Shower",
//   "Graduation",
//   "Corporate",
// ];

// const OccasionsCake = () => {
//   const router = useRouter();
//   const { data: session, isPending } = authClient.useSession();

//   const [cakes, setCakes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [selectedOccasion, setSelectedOccasion] = useState("All");
//   const [freebiesOnly, setFreebiesOnly] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [previewCake, setPreviewCake] = useState(null);
//   const [cakeToDelete, setCakeToDelete] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     if (!isPending && !session) {
//       router.replace("/auth/signin");
//     }
//   }, [isPending, session, router]);

//   const fetchOccasionCakes = useCallback(async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const params = new URLSearchParams();
//       if (selectedOccasion !== "All") {
//         params.set("occasion", selectedOccasion);
//       }
//       if (freebiesOnly) {
//         params.set("freebiesOnly", "true");
//       }
//       if (searchQuery.trim()) {
//         params.set("q", searchQuery.trim());
//       }

//       const queryString = params.toString();
//       const url = queryString
//         ? `${apiURL}/api/occasioncakes?${queryString}`
//         : `${apiURL}/api/occasioncakes`;

//       const res = await fetch(url, {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to fetch occasion cakes.");
//       }

//       const list = Array.isArray(data) ? data : data.occasionCakes;
//       setCakes(Array.isArray(list) ? list : []);
//     } catch (err) {
//       setError(err.message || "Could not load occasion cakes.");
//       setCakes([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [apiURL, selectedOccasion, freebiesOnly, searchQuery]);

//   useEffect(() => {
//     if (!isPending && session) {
//       fetchOccasionCakes();
//     }
//   }, [isPending, session, fetchOccasionCakes]);

//   if (isPending) {
//     return (
//       <div className="min-h-[60vh] flex items-center justify-center">
//         <div className="px-5 py-3 rounded-full bg-white border border-pink-100 text-sm font-semibold text-pink-600 shadow-sm">
//           Checking admin session...
//         </div>
//       </div>
//     );
//   }

//   if (!session) {
//     return null;
//   }

//   const getCakeKey = (cake) => cake._id || cake.id || cake.occasionCode;

//   const filteredCakes = cakes.filter((cake) => {
//     const matchesOccasion =
//       selectedOccasion === "All" || cake.occasion === selectedOccasion;
//     const matchesFreebie = !freebiesOnly || Boolean(cake.enabled);
//     const q = searchQuery.toLowerCase();
//     const matchesSearch =
//       !q ||
//       cake.name?.toLowerCase().includes(q) ||
//       cake.occasion?.toLowerCase().includes(q) ||
//       cake.occasionCode?.toLowerCase().includes(q) ||
//       (cake.freeCake || "").toLowerCase().includes(q) ||
//       (cake.promoCode || "").toLowerCase().includes(q);
//     return matchesOccasion && matchesFreebie && matchesSearch;
//   });

//   const activeFreebieCount = cakes.filter((c) => c.enabled).length;

//   const handleToggleActive = async (id) => {
//     const target = cakes.find((c) => getCakeKey(c) === id);
//     if (!target) return;

//     const nextActive = !target.active;

//     setCakes((prev) =>
//       prev.map((cake) =>
//         getCakeKey(cake) === id ? { ...cake, active: nextActive } : cake
//       )
//     );

//     try {
//       const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ active: nextActive }),
//       });
//       if (!res.ok) {
//         throw new Error("Failed to update active status");
//       }
//     } catch {
//       setCakes((prev) =>
//         prev.map((cake) =>
//           getCakeKey(cake) === id ? { ...cake, active: !nextActive } : cake
//         )
//       );
//     }
//   };

//   const handleToggleFreeCake = async (id) => {
//     const target = cakes.find((c) => getCakeKey(c) === id);
//     if (!target) return;

//     const currentlyEnabled = Boolean(target.enabled);
//     const nextOfferFields = currentlyEnabled
//       ? { enabled: false }
//       : {
//           enabled: true,
//           freeCake: target.freeCake || "Free Bento Cake (0.5 lb)",
//           minOrderAmount: target.minOrderAmount || 2000,
//           promoCode: target.promoCode || "FREEBENTO",
//           freeDelivery: Boolean(target.freeDelivery),
//         };

//     setCakes((prev) =>
//       prev.map((cake) =>
//         getCakeKey(cake) === id ? { ...cake, ...nextOfferFields } : cake
//       )
//     );

//     try {
//       const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(nextOfferFields),
//       });
//       if (!res.ok) {
//         throw new Error("Failed to update free cake offer");
//       }
//     } catch {
//       setCakes((prev) =>
//         prev.map((cake) =>
//           getCakeKey(cake) === id
//             ? {
//                 ...cake,
//                 enabled: target.enabled,
//                 freeCake: target.freeCake,
//                 minOrderAmount: target.minOrderAmount,
//                 promoCode: target.promoCode,
//                 freeDelivery: target.freeDelivery,
//               }
//             : cake
//         )
//       );
//     }
//   };

//   const handleConfirmDelete = async () => {
//     if (!cakeToDelete) return;

//     const id = getCakeKey(cakeToDelete);
//     const previousCakes = cakes;

//     setDeleting(true);
//     setError("");

//     try {
//       const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
//         method: "DELETE",
//       });

//       if (!res.ok) {
//         const data = await res.json().catch(() => ({}));
//         throw new Error(data.message || "Failed to delete occasion cake");
//       }

//       setCakes((prev) => prev.filter((cake) => getCakeKey(cake) !== id));
//       if (previewCake && getCakeKey(previewCake) === id) {
//         setPreviewCake(null);
//       }
//       setCakeToDelete(null);
//     } catch (err) {
//       setCakes(previousCakes);
//       setError(err.message || "Could not delete occasion cake.");
//     } finally {
//       setDeleting(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
//         <div>
//           <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
//             Private Admin • Occasions ({filteredCakes.length})
//           </span>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
//             Manage <span className="text-pink-600">Occasion Cakes</span> & Freebies
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Control celebration cake listings, free cake offers, promo codes, and visibility.
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3">
//           <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold">
//             🎁 {activeFreebieCount} Active Free Cake Offers
//           </div>

//           <button
//             type="button"
//             onClick={fetchOccasionCakes}
//             className="px-4 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
//           >
//             ↻ Refresh
//           </button>

//           <Link
//             href="/OccasionsCakeForm"
//             className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
//           >
//             <span>➕</span>
//             <span>Add Occasion Cake</span>
//           </Link>
//         </div>
//       </div>

//       {/* Error Banner */}
//       {error && (
//         <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-between text-sm">
//           <span>⚠️ {error}</span>
//           <button
//             type="button"
//             onClick={fetchOccasionCakes}
//             className="text-xs font-bold underline"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Filters & Search */}
//       <OccasionCakeFilterSection
//         occasionsList={occasionsList}
//         selectedOccasion={selectedOccasion}
//         onSelectOccasion={setSelectedOccasion}
//         freebiesOnly={freebiesOnly}
//         onToggleFreebiesOnly={setFreebiesOnly}
//         searchQuery={searchQuery}
//         onSearchChange={setSearchQuery}
//       />

//       {/* Occasions Cakes Grid */}
//       {loading ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {[1, 2, 3].map((n) => (
//             <div
//               key={n}
//               className="h-80 bg-white rounded-3xl border border-pink-100 p-6 animate-pulse space-y-4"
//             >
//               <div className="h-40 bg-pink-50 rounded-2xl" />
//               <div className="h-4 bg-gray-100 rounded w-2/3" />
//               <div className="h-3 bg-gray-100 rounded w-1/2" />
//             </div>
//           ))}
//         </div>
//       ) : filteredCakes.length === 0 ? (
//         <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
//           <span className="text-4xl block">🎉</span>
//           <h3 className="text-lg font-bold text-gray-900">No occasion cakes found</h3>
//           <p className="text-sm text-gray-500">
//             Adjust your filters or create a new occasion cake with a free offer.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {filteredCakes.map((cake) => (
//             <OccasionCakeCard
//               key={getCakeKey(cake)}
//               cake={cake}
//               onToggleActive={handleToggleActive}
//               onToggleFreeCake={handleToggleFreeCake}
//               onInspect={setPreviewCake}
//               onDelete={setCakeToDelete}
//             />
//           ))}
//         </div>
//       )}

//       <OccasionCakeDetailsModal
//         cake={previewCake}
//         onClose={() => setPreviewCake(null)}
//       />

//       <DeleteConfirmModal
//         isOpen={Boolean(cakeToDelete)}
//         title="Delete Occasion Cake"
//         itemName={cakeToDelete?.name}
//         description="This occasion cake and its offer settings will be permanently removed."
//         loading={deleting}
//         onConfirm={handleConfirmDelete}
//         onCancel={() => setCakeToDelete(null)}
//       />
//     </div>
//   );
// };

// export default OccasionsCake;


"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import OccasionCakeFilterSection from "../../components/Dashboard/OccasionCakes/OccasionCakeFilterSection";
import OccasionCakeCard from "../../components/Dashboard/OccasionCakes/OccasionCakeCard";
import OccasionCakeDetailsModal from "../../components/Dashboard/OccasionCakes/OccasionCakeDetailsModal";
import EditOccasionCakeModal from "../../components/Dashboard/OccasionCakes/EditOccasionCakeModal";
import DeleteConfirmModal from "../../components/DeleteConfirmModal";

const occasionsList = [
  "All",
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const OccasionsCake = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [freebiesOnly, setFreebiesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewCake, setPreviewCake] = useState(null);
  const [cakeToEdit, setCakeToEdit] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [cakeToDelete, setCakeToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth/signin");
    }
  }, [isPending, session, router]);

  const fetchOccasionCakes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (selectedOccasion !== "All") {
        params.set("occasion", selectedOccasion);
      }
      if (freebiesOnly) {
        params.set("freebiesOnly", "true");
      }
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }

      const queryString = params.toString();
      const url = queryString
        ? `${apiURL}/api/occasioncakes?${queryString}`
        : `${apiURL}/api/occasioncakes`;

      const res = await fetch(url, {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch occasion cakes.");
      }

      const list = Array.isArray(data) ? data : data.occasionCakes;
      setCakes(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.message || "Could not load occasion cakes.");
      setCakes([]);
    } finally {
      setLoading(false);
    }
  }, [apiURL, selectedOccasion, freebiesOnly, searchQuery]);

  useEffect(() => {
    if (!isPending && session) {
      fetchOccasionCakes();
    }
  }, [isPending, session, fetchOccasionCakes]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="px-5 py-3 rounded-full bg-white border border-pink-100 text-sm font-semibold text-pink-600 shadow-sm">
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const getCakeKey = (cake) => cake._id || cake.id || cake.occasionCode;

  const filteredCakes = cakes.filter((cake) => {
    const matchesOccasion =
      selectedOccasion === "All" || cake.occasion === selectedOccasion;
    const matchesFreebie = !freebiesOnly || Boolean(cake.enabled);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      cake.name?.toLowerCase().includes(q) ||
      cake.occasion?.toLowerCase().includes(q) ||
      cake.occasionCode?.toLowerCase().includes(q) ||
      (cake.freeCake || "").toLowerCase().includes(q) ||
      (cake.promoCode || "").toLowerCase().includes(q);
    return matchesOccasion && matchesFreebie && matchesSearch;
  });

  const activeFreebieCount = cakes.filter((c) => c.enabled).length;

  const handleToggleActive = async (id) => {
    const target = cakes.find((c) => getCakeKey(c) === id);
    if (!target) return;

    const nextActive = !target.active;

    setCakes((prev) =>
      prev.map((cake) =>
        getCakeKey(cake) === id ? { ...cake, active: nextActive } : cake
      )
    );

    try {
      const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: nextActive }),
      });
      if (!res.ok) {
        throw new Error("Failed to update active status");
      }
    } catch {
      setCakes((prev) =>
        prev.map((cake) =>
          getCakeKey(cake) === id ? { ...cake, active: !nextActive } : cake
        )
      );
    }
  };

  const handleToggleFreeCake = async (id) => {
    const target = cakes.find((c) => getCakeKey(c) === id);
    if (!target) return;

    const currentlyEnabled = Boolean(target.enabled);
    const nextOfferFields = currentlyEnabled
      ? { enabled: false }
      : {
          enabled: true,
          freeCake: target.freeCake || "Free Bento Cake (0.5 lb)",
          minOrderAmount: target.minOrderAmount || 2000,
          promoCode: target.promoCode || "FREEBENTO",
          freeDelivery: Boolean(target.freeDelivery),
        };

    setCakes((prev) =>
      prev.map((cake) =>
        getCakeKey(cake) === id ? { ...cake, ...nextOfferFields } : cake
      )
    );

    try {
      const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextOfferFields),
      });
      if (!res.ok) {
        throw new Error("Failed to update free cake offer");
      }
    } catch {
      setCakes((prev) =>
        prev.map((cake) =>
          getCakeKey(cake) === id
            ? {
                ...cake,
                enabled: target.enabled,
                freeCake: target.freeCake,
                minOrderAmount: target.minOrderAmount,
                promoCode: target.promoCode,
                freeDelivery: target.freeDelivery,
              }
            : cake
        )
      );
    }
  };

  const handlePublish = async (id) => {
    const previousCakes = cakes;
    setError("");

    setCakes((prev) =>
      prev.map((cake) =>
        getCakeKey(cake) === id ? { ...cake, status: "published" } : cake
      )
    );

    try {
      const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "published" }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || "Failed to publish occasion cake.");
      }

      if (data.occasionCake) {
        setCakes((prev) =>
          prev.map((cake) =>
            getCakeKey(cake) === id ? data.occasionCake : cake
          )
        );
      }
    } catch (err) {
      setCakes(previousCakes);
      setError(err.message || "Could not publish occasion cake.");
    }
  };

  const handleSaveEdit = async (id, payload) => {
    setSavingEdit(true);
    setError("");

    try {
      const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || "Failed to update occasion cake.");
      }

      const updated = data.occasionCake;
      if (updated) {
        setCakes((prev) =>
          prev.map((cake) => (getCakeKey(cake) === id ? updated : cake))
        );
        if (previewCake && getCakeKey(previewCake) === id) {
          setPreviewCake(updated);
        }
      }
      setCakeToEdit(null);
    } catch (err) {
      setError(err.message || "Could not update occasion cake.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!cakeToDelete) return;

    const id = getCakeKey(cakeToDelete);
    const previousCakes = cakes;

    setDeleting(true);
    setError("");

    try {
      const res = await fetch(`${apiURL}/api/occasioncakes/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to delete occasion cake");
      }

      setCakes((prev) => prev.filter((cake) => getCakeKey(cake) !== id));
      if (previewCake && getCakeKey(previewCake) === id) {
        setPreviewCake(null);
      }
      setCakeToDelete(null);
    } catch (err) {
      setCakes(previousCakes);
      setError(err.message || "Could not delete occasion cake.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Private Admin • Occasions ({filteredCakes.length})
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Manage <span className="text-pink-600">Occasion Cakes</span> & Freebies
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Control celebration cake listings, free cake offers, promo codes, and publishing status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold">
            🎁 {activeFreebieCount} Active Free Cake Offers
          </div>

          <button
            type="button"
            onClick={fetchOccasionCakes}
            className="px-4 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
          >
            ↻ Refresh
          </button>

          <Link
            href="/OccasionsCakeForm"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>➕</span>
            <span>Add Occasion Cake</span>
          </Link>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-between text-sm">
          <span>⚠️ {error}</span>
          <button
            type="button"
            onClick={fetchOccasionCakes}
            className="text-xs font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <OccasionCakeFilterSection
        occasionsList={occasionsList}
        selectedOccasion={selectedOccasion}
        onSelectOccasion={setSelectedOccasion}
        freebiesOnly={freebiesOnly}
        onToggleFreebiesOnly={setFreebiesOnly}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Occasions Cakes Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 bg-white rounded-3xl border border-pink-100 p-6 animate-pulse space-y-4"
            >
              <div className="h-40 bg-pink-50 rounded-2xl" />
              <div className="h-4 bg-gray-100 rounded w-2/3" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : filteredCakes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-12 text-center space-y-3">
          <span className="text-4xl block">🎉</span>
          <h3 className="text-lg font-bold text-gray-900">No occasion cakes found</h3>
          <p className="text-sm text-gray-500">
            Adjust your filters or create a new occasion cake with a free offer.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCakes.map((cake) => (
            <OccasionCakeCard
              key={getCakeKey(cake)}
              cake={cake}
              onToggleActive={handleToggleActive}
              onToggleFreeCake={handleToggleFreeCake}
              onInspect={setPreviewCake}
              onEdit={setCakeToEdit}
              onPublish={handlePublish}
              onDelete={setCakeToDelete}
            />
          ))}
        </div>
      )}

      <OccasionCakeDetailsModal
        cake={previewCake}
        onClose={() => setPreviewCake(null)}
      />

      <EditOccasionCakeModal
        cake={cakeToEdit}
        isOpen={Boolean(cakeToEdit)}
        saving={savingEdit}
        onSave={handleSaveEdit}
        onClose={() => setCakeToEdit(null)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(cakeToDelete)}
        title="Delete Occasion Cake"
        itemName={cakeToDelete?.name}
        description="This occasion cake and its offer settings will be permanently removed."
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setCakeToDelete(null)}
      />
    </div>
  );
};

export default OccasionsCake;



