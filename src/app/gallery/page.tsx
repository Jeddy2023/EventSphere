"use client";

import { useState } from "react";
import { ImageIcon, X, Filter } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const categories = ["All", "Cultural Events", "Technical Fests", "Sports Meets", "Annual Day", "Workshops", "Competitions"];

// Sample gallery items — in production these come from the API
const galleryItems = [
  { id: 1, category: "Technical Fests", title: "HackFest 2024", year: "2024", gradient: "from-violet-900 to-indigo-900" },
  { id: 2, category: "Cultural Events", title: "Spring Fest 2024", year: "2024", gradient: "from-pink-900 to-rose-900" },
  { id: 3, category: "Sports Meets", title: "Annual Sports Day", year: "2024", gradient: "from-emerald-900 to-teal-900" },
  { id: 4, category: "Annual Day", title: "Convocation 2024", year: "2024", gradient: "from-amber-900 to-orange-900" },
  { id: 5, category: "Workshops", title: "AI/ML Workshop", year: "2024", gradient: "from-cyan-900 to-blue-900" },
  { id: 6, category: "Competitions", title: "Code Wars 2024", year: "2024", gradient: "from-purple-900 to-violet-900" },
  { id: 7, category: "Technical Fests", title: "Robotics Expo", year: "2023", gradient: "from-indigo-900 to-violet-900" },
  { id: 8, category: "Cultural Events", title: "Diwali Fest", year: "2023", gradient: "from-orange-900 to-red-900" },
  { id: 9, category: "Sports Meets", title: "Cricket League", year: "2023", gradient: "from-green-900 to-emerald-900" },
];

export default function GalleryPage() {
  const [selected, setSelected] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = galleryItems.filter(
    (item) => selected === "All" || item.category === selected
  );

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* Header */}
      <div className="pt-28 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative">
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Event <span className="gradient-text">Gallery</span>
          </h1>
          <p className="mt-3 text-white/50 text-lg">
            Relive the moments from our campus events
          </p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-white/40" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                selected === cat
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30"
                  : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-24">
        {filtered.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightbox(item.id)}
                className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative"
                style={{ marginBottom: "1rem" }}
              >
                <div
                  className={`bg-gradient-to-br ${item.gradient} border border-white/5 flex flex-col items-center justify-center p-8 aspect-video group-hover:scale-105 transition-transform duration-300`}
                >
                  <div className="absolute inset-0 bg-grid opacity-10" />
                  <ImageIcon className="w-12 h-12 text-white/20 relative z-10" />
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/50">{item.category} · {item.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <ImageIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-xl">No media in this category</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-5 h-5" />
          </button>
          {(() => {
            const item = galleryItems.find((i) => i.id === lightbox);
            if (!item) return null;
            return (
              <div
                className={`bg-gradient-to-br ${item.gradient} rounded-2xl w-full max-w-2xl aspect-video flex items-center justify-center relative overflow-hidden`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute inset-0 bg-grid opacity-10" />
                <ImageIcon className="w-24 h-24 text-white/20" />
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-lg font-bold text-white">{item.title}</p>
                  <p className="text-sm text-white/60">{item.category} · {item.year}</p>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      <Footer />
    </div>
  );
}
