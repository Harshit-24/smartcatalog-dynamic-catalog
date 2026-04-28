"use client";

interface HeaderProps {
  totalItems: number;
  totalCategories: number;
}

export default function Header({ totalItems, totalCategories }: HeaderProps) {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/40 to-cyan-100/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-100/30 to-blue-100/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Discover Your Perfect
            <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Product Match
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Explore our curated collection of premium products across multiple
            categories. Find exactly what you need with intelligent search and
            filtering.
          </p>

          {/* Stats Cards */}
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-blue-600">
                {totalItems}+
              </div>
              <div className="text-sm text-gray-600 font-medium">
                Products Available
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-cyan-600">
                {totalCategories}
              </div>
              <div className="text-sm text-gray-600 font-medium">
                Categories
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-blue-600">100%</div>
              <div className="text-sm text-gray-600 font-medium">
                Quality Assured
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
