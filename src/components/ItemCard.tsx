"use client";

import { CatalogItem } from "@/types/catalog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ItemCardProps {
  item: CatalogItem;
  index: number;
}

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <Link href={`/item/${encodeURIComponent(item.itemname)}`}>
      <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-56 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          <img
            src={item.image}
            alt={item.itemname}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-blue-700 rounded-full text-xs font-bold shadow-sm">
              {item.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
            {item.itemname}
          </h3>

          {/* Specs */}
          <div className="space-y-2 mb-4 flex-1">
            {item.itemprops.slice(0, 2).map((prop, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm">
                <span className="text-gray-500 font-medium">{prop.label}:</span>
                <span className="text-gray-900 font-semibold truncate">
                  {prop.value}
                </span>
              </div>
            ))}
          </div>

          {item.itemprops.length > 2 && (
            <div className="text-xs text-gray-500 mb-3">
              +{item.itemprops.length - 2} more specifications
            </div>
          )}

          {/* Button */}
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/40 transition-all">
            View Details
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}
