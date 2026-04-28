"use client";

import { useState } from "react";
import { CatalogItem } from "@/types/catalog";
import ItemCard from "./ItemCard";
import { ChevronDown, ChevronUp } from "lucide-react";

interface CategorySectionProps {
  category: string;
  items: CatalogItem[];
  initialShowCount?: number;
}

export default function CategorySection({
  category,
  items,
  initialShowCount = 3,
}: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasMore = items.length > initialShowCount;
  const displayedItems = isExpanded ? items : items.slice(0, initialShowCount);

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">
                Category
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {category}
              </h2>
              <p className="text-gray-600">
                {items.length} {items.length === 1 ? "item" : "items"} available
              </p>
            </div>
            {hasMore && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                {isExpanded ? (
                  <>
                    Show Less
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    View All
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((item, index) => (
              <ItemCard key={item.itemname} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
