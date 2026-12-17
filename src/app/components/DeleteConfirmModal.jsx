"use client";

import React from "react";

const DeleteConfirmModal = ({
  isOpen,
  title = "Delete Item",
  itemName = "",
  description = "This action cannot be undone.",
  confirmText = "Yes, Delete",
  cancelText = "Cancel",
  loading = false,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm p-4"
      onClick={loading ? undefined : onCancel}
    >
      <div
        className="bg-white rounded-3xl border border-pink-100 shadow-xl w-full max-w-md p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-xl shrink-0">
            🗑️
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {itemName ? (
                <>
                  Are you sure you want to delete{" "}
                  <strong className="text-gray-900">{itemName}</strong>?{" "}
                  {description}
                </>
              ) : (
                description
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="px-5 py-2.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition disabled:opacity-50"
          >
            {cancelText}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 transition shadow-sm disabled:opacity-60"
          >
            {loading ? "Deleting..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
