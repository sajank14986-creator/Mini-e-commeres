import React, { useState } from 'react'
import { GrAdd } from "react-icons/gr";
import { GrClose } from "react-icons/gr";
import { Link } from 'react-router';
import ram from "../../assets/ram.jpg";
import shiva from "../../assets/shiva.jpeg";
import pratiyush from "../../assets/pratiyush.jpg";
import aditya from "../../assets/aditya.jpg";


const FAQs = [
  {
    id: 1,
    question: "Why is my roommate always sleeping?",
    answer:
      "Because apparently, sleeping is a full-time job and studying is just a side hobby.",
  },
  {
    id: 2,
    question: "Who ate my food from the fridge?",
    answer:
      "The biggest mystery of PG life. Everyone is innocent, but the food is gone.",
  },
  {
    id: 3,
    question: "Why is the Wi-Fi slow when I need it most?",
    answer:
      "It works perfectly until you open an important lecture or start submitting an assignment.",
  },
  {
    id: 4,
    question: "How do I get my roommate to clean the room?",
    answer:
      "Try asking politely. If that fails, wait for a miracle.",
  },
  {
    id: 5,
    question: "Why does everyone wake up late?",
    answer:
      "Because our PG has a strict rule: five more minutes means another one hour.",
  },
  {
    id: 6,
    question: "Who finished my Maggi?",
    answer:
      "Your roommates know the answer, but nobody is ready to accept responsibility.",
  },
  {
    id: 7,
    question: "How do I study when everyone is playing games?",
    answer:
      "Put on your headphones, find some peace, and pretend you are in a library.",
  },
  {
    id: 8,
    question: "Why is the electricity gone during summer?",
    answer:
      "Maybe the electricity department also needs a vacation.",
  },
  {
    id: 9,
    question: "Can I survive PG life without friends?",
    answer:
      "Yes, but who will borrow your charger, steal your snacks, and disturb your sleep?",
  },
  {
    id: 10,
    question: "When will I finally become rich?",
    answer:
      "Probably after getting a job, paying your bills, and realizing adult life is expensive.",
  },
];

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Ram - The gental man",
    category: "1-Girdfriend",
    price: "516.5",
    badge: "New",
    badgeColor: "bg-indigo-600",
    image: ram,
   


    // image:
    //   "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Shiva-The aesthetic boy ",
    category: "10+ Girlfriend",
    price: "199.00",
    badge: "Sale",
    badgeColor: "bg-rose-600",
    image: shiva,
    imagePosition: "object-top",

    // image:
    //   "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "pratiyush-Allrounder",
    category: "5+Girlfriend",
    price: "89.00",
    image: pratiyush,
  //   image:
  //     "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "aditya- The Rangdar",
    category: "2-Girlfriend",
    price: "115.00",
    image: aditya,
    imagePosition: "object-top",
  //   image:
  //     "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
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
              Official PG Survival Guide
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Zero sleep, All time gamming , and legendary roommates.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Welcome to our PG headquarters—where five more minutes means an extra hour, chargers disappear mysteriously, and someone always finishes the fridge snacks.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/product"
                className="w-full sm:w-auto text-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-950 shadow-lg hover:bg-slate-100 transition"
              >
                Meet the Roommates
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
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">PG Squad</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Roommate Lineup</h2>
            <p className="mt-1 text-sm text-slate-600">Check out Ram, Shiva, Pratiyush, and Aditya in all their PG glory.</p>
          </Link>

          <Link
            to="/about-us"
            className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">Our PG Story</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">About Us</h2>
            <p className="mt-1 text-sm text-slate-600">How we survive slow Wi-Fi, summer power cuts, and 2 AM hunger.</p>
          </Link>

          <Link
            to="/contact-us"
            className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">Snack Police</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Report a Thief</h2>
            <p className="mt-1 text-sm text-slate-600">Someone ate your Maggi again? File an urgent complaint here.</p>
          </Link>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">PG Hall of Fame</h2>
            <p className="mt-1 text-slate-600">Meet the certified legends of our hostel corridor.</p>
          </div>
          <Link
            to="/product"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition"
          >
            View full squad &rarr;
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
                  className={`w-full h-full object-cover ${item.imagePosition || "object-center"} group-hover:scale-105 transition-transform duration-500`}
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
              PG Reality Check
            </span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Frequently Asked PG Questions
            </h2>
            <p className="mt-2 text-slate-600">
              Honest answers to daily hostel mysteries. Still confused?{" "}
              <Link to="/contact-us" className="font-semibold text-indigo-600 hover:underline">
                Blame your roommate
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
