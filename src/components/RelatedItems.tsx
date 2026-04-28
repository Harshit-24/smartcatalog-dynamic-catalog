import { CatalogItem } from "@/types/catalog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RelatedItemsProps {
  items: CatalogItem[];
}

export default function RelatedItems({ items }: RelatedItemsProps) {
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((item) => (
        <Link
          key={item.itemname}
          href={`/item/${encodeURIComponent(item.itemname)}`}
          className="group"
        >
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 h-full flex flex-col">
            <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.itemname}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-3 right-3">
                <span className="px-2.5 py-1 bg-white/95 backdrop-blur-sm text-blue-700 rounded-full text-xs font-bold shadow-sm">
                  {item.category}
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-base font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                {item.itemname}
              </h3>

              <div className="space-y-2 mb-4 flex-1">
                {item.itemprops.slice(0, 2).map((prop, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <span className="text-gray-500 font-medium">
                      {prop.label}:
                    </span>
                    <span className="text-gray-900 font-semibold truncate">
                      {prop.value}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/40 transition-all text-sm">
                View Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
