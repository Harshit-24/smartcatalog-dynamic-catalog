import { ItemProperty } from "@/types/catalog";

interface PropertyListProps {
  properties: ItemProperty[];
}

export default function PropertyList({ properties }: PropertyListProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-cyan-50">
        <h3 className="text-lg font-bold text-gray-900">
          Technical Specifications
        </h3>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {properties.map((prop, index) => (
            <div
              key={index}
              className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">
                {prop.label}
              </div>
              <div className="text-sm font-bold text-gray-900">
                {prop.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
