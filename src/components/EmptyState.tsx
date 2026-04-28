"use client";

import { SearchX } from "lucide-react";

interface EmptyStateProps {
  searchQuery: string;
  selectedCategories: string[];
  onClearFilters: () => void;
}

export default function EmptyState({
  searchQuery,
  selectedCategories,
  onClearFilters,
}: EmptyStateProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-md mx-auto">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
          <SearchX className="w-10 h-10 text-gray-400" />
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          No Products Found
        </h3>

        <p className="text-gray-600 mb-6">
          {searchQuery && selectedCategories.length > 0 ? (
            <>
              No products match "
              <span className="font-semibold">{searchQuery}</span>" in{" "}
              <span className="font-semibold">
                {selectedCategories.join(", ")}
              </span>
            </>
          ) : searchQuery ? (
            <>
              No products match "
              <span className="font-semibold">{searchQuery}</span>"
            </>
          ) : selectedCategories.length > 0 ? (
            <>
              No products found in{" "}
              <span className="font-semibold">
                {selectedCategories.join(", ")}
              </span>
            </>
          ) : (
            <>No products found</>
          )}
        </p>

        <button
          onClick={onClearFilters}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
