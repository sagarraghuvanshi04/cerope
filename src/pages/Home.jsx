import React, { useState } from "react";
import { Menu, Sparkles, Flag, Clock, Camera } from "lucide-react";
import image1 from "../assets/image1.jpg";

export default function WeeklyOutfitPlanner() {
  const [selectedMonth, setSelectedMonth] = useState("DECEMBER");

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-100 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
          <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 cursor-pointer" />
          <div className="flex items-center gap-2 sm:gap-3">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            <Flag className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-pink-300"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="bg-white rounded-full shadow-md px-4 sm:px-6 py-2 sm:py-3 flex items-center justify-between">
          <span className="text-sm sm:text-base text-gray-500">
            Ask StyleBot
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Main Planner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="rounded-xl sm:rounded-2xl shadow-lg overflow-hidden">
          <img
            src={image1}
            alt="Weekly Outfit Planner"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Trend Of The Month Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="bg-gradient-to-br from-purple-300 to-purple-200 rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 lg:p-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white text-center mb-4 sm:mb-6 lg:mb-8">
            Trend Of The Month
          </h2>

          {/* Mobile/Tablet View - Stacked */}
          <div className="flex lg:hidden flex-col items-center gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-white w-full max-w-sm">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop"
                  alt="Chic outfit"
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div className="absolute top-3 left-3 bg-purple-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  ₹1,199.00 | Chic
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white w-full max-w-sm">
              <div className="relative">
                <img
                  src="https://i.postimg.cc/mrJSWXXs/party-outfit.jpg"
                  alt="Party outfit"
                  className="w-full h-72 sm:h-96 object-cover"
                />
                <div className="absolute top-3 left-3 bg-purple-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  ₹1,199.00 | Party
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-white w-full max-w-sm">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop"
                  alt="Casual outfit"
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div className="absolute top-3 right-3 bg-purple-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  ₹1,199.00 | Casual
                </div>
              </div>
            </div>
          </div>

          {/* Desktop View - Overlapping */}
          <div className="hidden lg:flex items-center justify-center gap-4 relative">
            <div className="relative transform -rotate-6 hover:rotate-0 transition-transform">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-white w-64">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop"
                    alt="Chic outfit"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-purple-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ₹1,199.00 | Chic
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 transform scale-110">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white w-72">
                <div className="relative">
                  <img
                    src="https://i.postimg.cc/mrJSWXXs/party-outfit.jpg"
                    alt="Party outfit"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-purple-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ₹1,199.00 | Party
                  </div>
                </div>
              </div>
            </div>

            <div className="relative transform rotate-6 hover:rotate-0 transition-transform">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-white w-64">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop"
                    alt="Casual outfit"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-purple-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ₹1,199.00 | Casual
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Cards Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Body Shape Analysis */}
          <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 relative overflow-hidden min-h-[250px] sm:min-h-[300px]">
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                Body
              </h3>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                Shape
              </h3>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                Analysis
              </h3>
            </div>

            <div className="absolute right-4 sm:right-8 bottom-4 sm:bottom-8 w-32 sm:w-40 h-48 sm:h-56">
              <svg viewBox="0 0 100 150" className="w-full h-full">
                <ellipse
                  cx="50"
                  cy="25"
                  rx="12"
                  ry="15"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                />
                <rect x="38" y="40" width="24" height="35" rx="2" fill="#333" />
                <ellipse
                  cx="50"
                  cy="95"
                  rx="18"
                  ry="25"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                />
                <line
                  x1="50"
                  y1="120"
                  x2="35"
                  y2="148"
                  stroke="#333"
                  strokeWidth="2"
                />
                <line
                  x1="50"
                  y1="120"
                  x2="65"
                  y2="148"
                  stroke="#333"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Skin Color Analysis */}
          <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 relative overflow-hidden min-h-[250px] sm:min-h-[300px]">
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                Skin
              </h3>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                Color
              </h3>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                Analysis
              </h3>
            </div>

            <div className="absolute right-4 sm:right-8 bottom-4 sm:bottom-8 w-36 sm:w-48 h-36 sm:h-48">
              <svg viewBox="0 0 150 150" className="w-full h-full">
                <path
                  d="M 75 20 Q 85 15, 95 25 Q 100 35, 95 45 Q 90 50, 85 55 L 80 75 Q 85 80, 90 90 Q 92 100, 85 108 Q 75 115, 65 108 Q 58 100, 60 90 Q 65 80, 70 75 L 65 55 Q 60 50, 55 45 Q 50 35, 55 25 Q 65 15, 75 20 Z"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                />
                <circle cx="68" cy="40" r="3" fill="#333" />
                <circle cx="82" cy="40" r="3" fill="#333" />
                <path
                  d="M 65 48 Q 75 52, 85 48"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                />
                <path
                  d="M 55 30 Q 50 25, 45 30"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                />
                <path
                  d="M 95 30 Q 100 25, 105 30"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Outfits For You By AI Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-8 sm:pb-12">
        <div className="bg-purple-50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8">
          {/* Header with tabs */}
          <div className="mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Outfits For You By AI:
            </h2>
            <div className="flex border-b border-gray-300">
              <button className="px-4 sm:px-6 py-2 text-sm sm:text-base font-medium text-blue-600 border-b-2 border-blue-600">
                Individual Pieces
              </button>
              <button className="px-4 sm:px-6 py-2 text-sm sm:text-base font-medium text-gray-600">
                Complete Outfits
              </button>
            </div>
            <div className="mt-2 bg-blue-500 text-white text-xs sm:text-sm px-3 py-1 rounded inline-block">
              298 × 17
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Product 1 */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] bg-blue-100">
                <img
                  src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop"
                  alt="Navy hoodie"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  ₹1,199.00
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2">
                  Zara Mini Cross-body Bag Zara Minis-body Bag
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">
                    120
                  </span>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] bg-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop"
                  alt="Denim jacket"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  ₹1,199.00
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2">
                  Zara Mini Cross-body Bag Zara Minis-body Bag
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">
                    120
                  </span>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] bg-blue-100">
                <img
                  src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop"
                  alt="Navy hoodie"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  ₹1,199.00
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2">
                  Zara Mini Cross-body Bag Zara Minis-body Bag
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">
                    120
                  </span>
                </div>
              </div>
            </div>

            {/* Product 4 */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] bg-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop"
                  alt="Denim jacket"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  ₹1,199.00
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2">
                  Zara Mini Cross-body Bag Zara Minis-body Bag
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">
                    120
                  </span>
                </div>
              </div>
            </div>

            {/* Product 5 */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] bg-blue-100">
                <img
                  src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop"
                  alt="Navy hoodie"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  ₹1,199.00
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2">
                  Zara Mini Cross-body Bag Zara Minis-body Bag
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">
                    120
                  </span>
                </div>
              </div>
            </div>

            {/* Product 6 */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-[3/4] bg-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop"
                  alt="Denim jacket"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-4">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  ₹1,199.00
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2">
                  Zara Mini Cross-body Bag Zara Minis-body Bag
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">
                    120
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            {/* Home */}
            <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-purple-600 transition-colors">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span className="text-xs font-medium">Home</span>
            </button>

            {/* Style */}
            <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-purple-600 transition-colors">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
              </svg>
              <span className="text-xs font-medium">Style</span>
            </button>

            {/* AI Pal */}
            <button className="flex flex-col items-center gap-1 text-purple-600 hover:text-purple-700 transition-colors relative">
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-600 rounded-full"></div>
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span className="text-xs font-medium">AI Pal</span>
            </button>

            {/* Hire an Artist */}
            <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-purple-600 transition-colors">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              <span className="text-xs font-medium">Hire an Artist</span>
            </button>

            {/* All Features */}
            <button className="flex flex-col items-center gap-1 text-gray-700 hover:text-purple-600 transition-colors">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <span className="text-xs font-medium">All Features</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom padding to prevent content from being hidden behind fixed navbar */}
      <div className="h-20"></div>
    </div>
  );
}
