import React from 'react'
import ram from "../../assets/ram.jpg";
import shiva from "../../assets/shiva.jpeg";
import pratiyush from "../../assets/pratiyush.jpg";
import aditya from "../../assets/aditya.jpg";

export default function Product() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">PG Squad Showcase</h1>
          <p className="mt-2 text-gray-600">
            Meet our iconic roommates—available for midnight Maggi raids, charger borrowing, and zero room cleaning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Card 1: Ram */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src={ram}
                alt="Ram - The gental man"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">1-Girlfriend</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Ram - The Gentleman</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Always polite, claims he is studying, yet somehow sleeping whenever you check his bed.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xl font-bold text-gray-900">$516.50</span>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Book Roommate
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Shiva */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src={shiva}
                alt="Shiva - The aesthetic boy"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                Sale
              </span>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">10+ Girlfriends</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Shiva - The Aesthetic Boy</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Takes 40 mirror selfies before breakfast and magically appears whenever Maggi is ready.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xl font-bold text-gray-900">$199.00</span>
                  <span className="ml-2 text-sm text-gray-400 line-through">$249.00</span>
                </div>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Book Roommate
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Pratiyush */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src={pratiyush}
                alt="Pratiyush - Allrounder"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">5+ Girlfriends</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Pratiyush - Allrounder</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Master of gaming during exam week, borrows your charger daily, and still denies everything.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xl font-bold text-gray-900">$89.00</span>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Book Roommate
                </button>
              </div>
            </div>
          </div>

          {/* Card 4: Aditya */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="relative h-64 bg-gray-200">
              <img
                src={aditya}
                alt="Aditya - The Rangdar"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">2-Girlfriends</span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Aditya - The Rangdar</h2>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                Full hostel boss energy—wakes up at noon, rules the Wi-Fi, and guards the last slice of pizza.
              </p>
              <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xl font-bold text-gray-900">$115.00</span>
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Book Roommate
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
