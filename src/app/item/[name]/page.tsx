"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Home, ChevronRight, ChevronLeft } from "lucide-react";
import {
  getItemByName,
  getRelatedItems,
  getAllItems,
} from "@/lib/catalogUtils";
import PropertyList from "@/components/PropertyList";
import RelatedItems from "@/components/RelatedItems";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const itemName = decodeURIComponent(params.name as string);

  const item = getItemByName(itemName);
  const allItems = getAllItems();

  // Get previous and next items in the same category
  const categoryItems = item
    ? allItems.filter((i) => i.category === item.category)
    : [];
  const currentIndex = categoryItems.findIndex(
    (i) => i.itemname === item?.itemname,
  );
  const previousItem =
    currentIndex > 0 ? categoryItems[currentIndex - 1] : null;
  const nextItem =
    currentIndex < categoryItems.length - 1
      ? categoryItems[currentIndex + 1]
      : null;

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Navbar />
        <div className="bg-white rounded-2xl p-12 border border-gray-200 shadow-sm text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The product you're looking for doesn't exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/30 transition-all"
          >
            <Home className="w-4 h-4" />
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const relatedItems = getRelatedItems(item.itemname, item.category);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="pt-8 pb-6 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link
              href="/"
              className="hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              <Home className="w-4 h-4" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-500">{item.category}</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium truncate max-w-xs">
              {item.itemname}
            </span>
          </div>

          {/* Back Button */}
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Catalog
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Section */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 shadow-lg">
                <img
                  src={item.image}
                  alt={item.itemname}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute top-6 right-6">
                  <span className="px-4 py-2 bg-white/95 backdrop-blur-sm text-blue-700 rounded-full text-sm font-bold shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {item.itemname}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Premium {item.category.toLowerCase()} with exceptional features
                and cutting-edge technology. Discover the perfect blend of
                performance and innovation.
              </p>
            </div>

            <PropertyList properties={item.itemprops} />
          </div>
        </div>

        {/* Previous/Next Navigation */}
        {(previousItem || nextItem) && (
          <div className="flex items-center justify-between gap-4 mb-16 pb-16 border-b border-gray-200">
            {previousItem ? (
              <Link
                href={`/item/${encodeURIComponent(previousItem.itemname)}`}
                className="flex items-center gap-3 px-6 py-4 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all group flex-1"
              >
                <ChevronLeft className="w-5 h-5 text-blue-600 group-hover:-translate-x-1 transition-transform" />
                <div className="text-left">
                  <div className="text-xs text-gray-500 mb-1">Previous</div>
                  <div className="text-sm font-semibold text-gray-900 truncate">
                    {previousItem.itemname}
                  </div>
                </div>
              </Link>
            ) : (
              <div className="flex-1"></div>
            )}

            {nextItem ? (
              <Link
                href={`/item/${encodeURIComponent(nextItem.itemname)}`}
                className="flex items-center gap-3 px-6 py-4 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all group flex-1 justify-end"
              >
                <div className="text-right">
                  <div className="text-xs text-gray-500 mb-1">Next</div>
                  <div className="text-sm font-semibold text-gray-900 truncate">
                    {nextItem.itemname}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div className="flex-1"></div>
            )}
          </div>
        )}

        {/* Explore Similar Items */}
        {relatedItems.length > 0 && (
          <div className="mb-8">
            <div className="mb-8">
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">
                Related Products
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Explore Similar Items
              </h2>
              <p className="text-gray-600 text-lg">
                Discover more {item.category.toLowerCase()} from our collection
              </p>
            </div>
            <RelatedItems items={relatedItems} />
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
