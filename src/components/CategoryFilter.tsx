"use client";

import { motion } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const allCategories = ["All", ...categories];

  return (
    <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-zinc-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {allCategories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => onCategoryChange(category)}
              className={`
                px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all
                ${
                  activeCategory === category
                    ? "bg-zinc-900 text-white shadow-lg shadow-zinc-900/20"
                    : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
                }
              `}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
