"use client";

import { Search, X } from "lucide-react";
import { useRef } from "react";

interface SearchFilterBarProps {
  searchQuery: string;
  selectedCategories: string[];
  categories: string[];
  resultCount: number;
  onSearchChange: (query: string) => void;
  onCategoryToggle: (category: string) => void;
  onClearFilters: () => void;
}

export default function SearchFilterBar({
  searchQuery,
  selectedCategories,
  categories,
  resultCount,
  onSearchChange,
  onCategoryToggle,
  onClearFilters,
}: SearchFilterBarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hasActiveFilters = searchQuery !== "" || selectedCategories.length > 0;

  const handleClearSearch = () => {
    onSearchChange("");
    // Keep focus on input after clearing
    searchInputRef.current?.focus();
  };

  return (
    <div className="bg-white sticky top-16 z-40 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Main Control Row */}
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              placeholder="Search products..."
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Pills - Multi-Select */}
          <div className="flex items-center gap-2 flex-wrap flex-1">
            {categories.map((category) => {
              const isSelected = selectedCategories.includes(category);
              return (
                <button
                  key={category}
                  onClick={() => onCategoryToggle(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Result Count & Clear */}
          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-600">
              <span className="font-semibold text-gray-900">{resultCount}</span>{" "}
              {resultCount === 1 ? "result" : "results"}
            </span>
            {hasActiveFilters && (
              <button
                onClick={onClearFilters}
                className="text-red-600 hover:text-red-700 font-semibold"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
