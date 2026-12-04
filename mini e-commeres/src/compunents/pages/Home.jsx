import React, { useState } from 'react'
import { GrAdd } from "react-icons/gr";
import { GrClose } from "react-icons/gr";
import { Link } from 'react-router';

const FAQs = [
  {
    id: 1,
    question: "How do I book a taxi?",
    answer:
      "Choose your pickup and drop-off locations, select a ride, and confirm your booking.",
  },
  {
    id: 2,
    question: "How can I pay for my ride?",
    answer:
      "You can pay using the payment methods available when you book your ride.",
  },
  {
    id: 3,
    question: "Can I schedule a ride in advance?",
    answer:
      "Yes, select a future pickup time while booking to schedule your ride.",
  },
  {
    id: 4,
    question: "How do I cancel a booking?",
    answer: "Open your booking details and choose the cancel option.",
  },
  {
    id: 5,
    question: "Can I change my pickup location?",
    answer:
      "You can update your pickup location from your booking details before the ride begins.",
  },
  {
    id: 6,
    question: "How do I contact my driver?",
    answer:
      "Once a driver is assigned, use the contact option in your booking details.",
  },
  {
    id: 7,
    question: "Can I book a ride for someone else?",
    answer:
      "Yes, enter their pickup details and share the ride information with them.",
  },
  {
    id: 8,
    question: "What should I do if I leave something in the taxi?",
    answer:
      "Contact customer support with your ride details so they can help you reach the driver.",
  },
  {
    id: 9,
    question: "Are fares shown before I book?",
    answer:
      "The estimated fare is shown during booking before you confirm your ride.",
  },
  {
    id: 10,
    question: "How do I get help with a ride?",
    answer:
      "Contact customer support and include your booking details for assistance.",
  },
];

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Analog Watch",
    category: "Accessories",
    price: "$129.00",
    badge: "New",
    badgeColor: "bg-indigo-600",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Studio Wireless Headphones",
    category: "Audio",
    price: "$199.00",
    badge: "Sale",
    badgeColor: "bg-rose-600",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "AeroStride Running Shoes",
    category: "Footwear",
    price: "$89.00",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Retro Instant Camera",
    category: "Photography",
    price: "$115.00",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Home() {
  const [openAnswer, setAnswer] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-purple-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200 ring-1 ring-white/20 backdrop-blur">
              Curated Everyday Essentials
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Elevate your daily style with modern gear.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Discover hand-picked accessories, studio audio, footwear, and photography essentials designed for quality and comfort.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/product"
                className="w-full sm:w-auto text-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-950 shadow-lg hover:bg-slate-100 transition"
              >
                Shop Products
              </Link>
              <Link
                to="/login-page"
                className="w-full sm:w-auto text-center rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20 transition"
              >
                Student Portal Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/product"
            className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Collection</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Featured Gear</h2>
            <p className="mt-1 text-sm text-slate-600">Browse watches, headphones, sneakers, and cameras.</p>
          </Link>

          <Link
            to="/about-us"
            className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">Our Story</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">About Us</h2>
            <p className="mt-1 text-sm text-slate-600">Learn what drives our quality-first product curation.</p>
          </Link>

          <Link
            to="/contact-us"
            className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">24/7 Support</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Contact Us</h2>
            <p className="mt-1 text-sm text-slate-600">Questions about an order? Reach out to our team anytime.</p>
          </Link>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Trending Products</h2>
            <p className="mt-1 text-slate-600">Popular picks from our catalog.</p>
          </div>
          <Link
            to="/product"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition"
          >
            View all products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((item) => (
            <Link
              key={item.id}
              to="/product"
              className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 bg-slate-200 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                  <span
                    className={`absolute top-3 left-3 ${item.badgeColor} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="mt-1 text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.name}
                </h3>
                <div className="mt-auto pt-3 flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">{item.price}</span>
                  <span className="text-xs font-semibold text-slate-500 group-hover:text-indigo-600">
                    Explore &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="bg-gradient-to-b from-indigo-50/70 to-slate-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">
              Help Center
            </span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-slate-600">
              Quick answers to common questions. Need more help?{" "}
              <Link to="/contact-us" className="font-semibold text-indigo-600 hover:underline">
                Contact support
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            {FAQs.map(({ id, question, answer }) => {
              const isOpen = id === openAnswer;
              return (
                <div
                  key={id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setAnswer(isOpen ? 0 : id)}
                    className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-purple-600 text-white"
                        : "bg-white text-slate-900 hover:bg-purple-50"
                    }`}
                  >
                    <span>{question}</span>
                    <span className="shrink-0 text-base">
                      {isOpen ? <GrClose /> : <GrAdd />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 py-4 text-sm text-slate-600 bg-purple-50/40 border-t border-slate-100">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
