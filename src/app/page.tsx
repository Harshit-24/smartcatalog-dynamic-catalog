"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import CategorySection from "@/components/CategorySection";
import SearchFilterBar from "@/components/SearchFilterBar";
import EmptyState from "@/components/EmptyState";
import Footer from "@/components/Footer";
import { getUniqueCategories, getAllItems } from "@/lib/catalogUtils";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = getUniqueCategories();
  const allItems = getAllItems();

  // Filter items based on search and categories
  const filteredItems = useMemo(() => {
    let items = allItems;

    // Filter by search query
    if (searchQuery) {
      items = items.filter(
        (item) =>
          item.itemname.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Filter by selected categories (multi-select)
    if (selectedCategories.length > 0) {
      items = items.filter((item) =>
        selectedCategories.includes(item.category),
      );
    }

    return items;
  }, [allItems, searchQuery, selectedCategories]);

  // Group filtered items by category
  const groupedItems = useMemo(() => {
    const groups: { [key: string]: typeof filteredItems } = {};
    filteredItems.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Header
        totalItems={allItems.length}
        totalCategories={categories.length}
      />

      <SearchFilterBar
        searchQuery={searchQuery}
        selectedCategories={selectedCategories}
        categories={categories}
        resultCount={filteredItems.length}
        onSearchChange={setSearchQuery}
        onCategoryToggle={handleCategoryToggle}
        onClearFilters={handleClearFilters}
      />

      <div className="pb-12">
        {Object.keys(groupedItems).length > 0 ? (
          Object.entries(groupedItems).map(([category, items]) => (
            <CategorySection key={category} category={category} items={items} />
          ))
        ) : (
          <EmptyState
            searchQuery={searchQuery}
            selectedCategories={selectedCategories}
            onClearFilters={handleClearFilters}
          />
        )}
      </div>

      <Footer />
    </main>
  );
}
