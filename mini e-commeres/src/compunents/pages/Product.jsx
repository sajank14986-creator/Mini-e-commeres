import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'

export default function Product() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Products</h1>
          <p className="mt-2 text-gray-600">Explore our curated collection of everyday essentials.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Product Card 1 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
                alt="Minimalist Watch"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">Accessories</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Minimalist Analog Watch</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Classic stainless steel case with a genuine leather strap for everyday wear.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xl font-bold text-gray-900">$129.00</span>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
                alt="Wireless Headphones"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                Sale
              </span>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">Audio</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Studio Wireless Headphones</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Active noise cancellation with up to 30 hours of battery life and deep bass.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xl font-bold text-gray-900">$199.00</span>
                  <span className="ml-2 text-sm text-gray-400 line-through">$249.00</span>
                </div>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
                alt="Running Sneakers"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">Footwear</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">AeroStride Running Shoes</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Lightweight breathable mesh upper with responsive cushioned sole.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xl font-bold text-gray-900">$89.00</span>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Product Card 4 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"
                alt="Instant Camera"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">Photography</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Retro Instant Camera</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Capture and print crisp, vibrant memories instantly wherever you go.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xl font-bold text-gray-900">$115.00</span>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

     
    </div>
  )
}
