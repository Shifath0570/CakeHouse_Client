
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import CakeFilterSection from "../../components/Dashboard/AllCakes/CakeFilterSection";
import CakeCard from "../../components/Dashboard/AllCakes/CakeCard";
import CakeDetailsModal from "../../components/Dashboard/AllCakes/CakeDetailsModal";
import EditCakeModal from "../../components/Dashboard/AllCakes/EditCakeModal";
import DeleteConfirmModal from "../../components/DeleteConfirmModal";

const categories = [
  "All",
  "Birthday",
  "Chocolate",
  "Wedding",
  "Cupcakes",
  "Fruit",
  "Custom",
];

const AllCakes = () => {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCake, setSelectedCake] = useState(null);
  const [cakeToEdit, setCakeToEdit] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [cakeToDelete, setCakeToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const fetchCakes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (selectedCategory !== "All") {
        params.set("category", selectedCategory);
      }
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }

      const queryString = params.toString();
      const url = queryString
        ? `${apiURL}/api/allcakes?${queryString}`
        : `${apiURL}/api/allcakes`;

      const res = await fetch(url, {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to load cakes.");
      }

      const list = Array.isArray(data) ? data : data.cakes;
      setCakes(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.message || "Could not fetch cakes from server.");
      setCakes([]);
    } finally {
      setLoading(false);
    }
  }, [apiURL, selectedCategory, searchQuery]);

  useEffect(() => {
    fetchCakes();
  }, [fetchCakes]);

  const getCakeKey = (cake) => cake._id || cake.id || cake.cakeCode;

  const filteredCakes = cakes.filter((cake) => {
    const matchesCategory =
      selectedCategory === "All" || cake.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      cake.name?.toLowerCase().includes(query) ||
      cake.flavor?.toLowerCase().includes(query) ||
      cake.category?.toLowerCase().includes(query) ||
      cake.cakeCode?.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const handleToggleStock = async (id) => {
    const target = cakes.find((c) => getCakeKey(c) === id);
    if (!target) return;

    const nextStock = !target.inStock;

    setCakes((prev) =>
      prev.map((cake) =>
        getCakeKey(cake) === id ? { ...cake, inStock: nextStock } : cake
      )
    );

    try {
      const res = await fetch(`${apiURL}/api/allcakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inStock: nextStock }),
      });
      if (!res.ok) {
        throw new Error("Update failed");
      }
    } catch {
      setCakes((prev) =>
        prev.map((cake) =>
          getCakeKey(cake) === id ? { ...cake, inStock: !nextStock } : cake
        )
      );
    }
  };

  const handlePublishCake = async (id) => {
    const previousCakes = cakes;
    setError("");

    setCakes((prev) =>
      prev.map((cake) =>
        getCakeKey(cake) === id ? { ...cake, status: "published" } : cake
      )
    );

    try {
      const res = await fetch(`${apiURL}/api/allcakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "published" }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || "Failed to publish cake.");
      }

      if (data.cake) {
        setCakes((prev) =>
          prev.map((cake) => (getCakeKey(cake) === id ? data.cake : cake))
        );
      }
    } catch (err) {
      setCakes(previousCakes);
      setError(err.message || "Could not publish cake.");
    }
  };

  const handleSaveEdit = async (id, payload) => {
    setSavingEdit(true);
    setError("");

    try {
      const res = await fetch(`${apiURL}/api/allcakes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || "Failed to update cake.");
      }

      const updated = data.cake;
      if (updated) {
        setCakes((prev) =>
          prev.map((cake) => (getCakeKey(cake) === id ? updated : cake))
        );
        if (selectedCake && getCakeKey(selectedCake) === id) {
          setSelectedCake(updated);
        }
      }
      setCakeToEdit(null);
    } catch (err) {
      setError(err.message || "Could not update cake.");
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
      const res = await fetch(`${apiURL}/api/allcakes/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Delete failed");
      }

      setCakes((prev) => prev.filter((cake) => getCakeKey(cake) !== id));
      if (selectedCake && getCakeKey(selectedCake) === id) {
        setSelectedCake(null);
      }
      setCakeToDelete(null);
    } catch (err) {
      setCakes(previousCakes);
      setError(err.message || "Could not delete cake.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Store Catalog ({filteredCakes.length})
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            All <span className="text-pink-600">Cakes</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage catalog pricing, stock availability, and publishing status.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <button
            type="button"
            onClick={fetchCakes}
            className="px-4 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition"
          >
            ↻ Refresh
          </button>

          <Link
            href="/AllCakesForm"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-pink-600 rounded-full hover:bg-pink-700 transition shadow-sm"
          >
            <span>➕</span>
            <span>Add New Cake</span>
          </Link>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-between text-sm">
          <span>⚠️ {error}</span>
          <button
            type="button"
            onClick={fetchCakes}
            className="text-xs font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Filter Pills + Search Bar */}
      <CakeFilterSection
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Cakes Grid */}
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
              key={getCakeKey(cake)}
              cake={cake}
              onToggleStock={handleToggleStock}
              onSelectCake={setSelectedCake}
              onEditCake={setCakeToEdit}
              onPublishCake={handlePublishCake}
              onDeleteCake={setCakeToDelete}
            />
          ))}
        </div>
      )}

      <CakeDetailsModal
        cake={selectedCake}
        onClose={() => setSelectedCake(null)}
      />

      <EditCakeModal
        cake={cakeToEdit}
        isOpen={Boolean(cakeToEdit)}
        saving={savingEdit}
        onSave={handleSaveEdit}
        onClose={() => setCakeToEdit(null)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(cakeToDelete)}
        title="Delete Cake"
        itemName={cakeToDelete?.name}
        description="This cake will be permanently removed from your catalog."
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setCakeToDelete(null)}
      />
    </div>
  );
};

export default AllCakes;





