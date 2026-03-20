"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Calendar,
  Users,
  Star,
  Zap,
  Shield,
  Globe,
  ChevronRight,
  Play,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventCard from "@/components/events/EventCard";
import { eventsService } from "@/services/events.service";
import type { Event } from "@/types";

const stats = [
  { label: "Events This Semester", value: "120+", icon: Calendar, color: "text-violet-400" },
  { label: "Active Students", value: "5,200+", icon: Users, color: "text-cyan-400" },
  { label: "Departments", value: "24", icon: Globe, color: "text-pink-400" },
  { label: "Avg. Rating", value: "4.9★", icon: Star, color: "text-yellow-400" },
];

const features = [
  {
    icon: Calendar,
    title: "Discover Events",
    desc: "Browse upcoming, ongoing, and past events with rich details and media.",
    color: "from-violet-600 to-indigo-600",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Zap,
    title: "Instant Registration",
    desc: "Register for events in seconds. Get QR codes, reminders, and confirmations.",
    color: "from-cyan-600 to-blue-600",
    glow: "shadow-cyan-500/20",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    desc: "Separate dashboards for students, organizers, and admins with precise controls.",
    color: "from-pink-600 to-rose-600",
    glow: "shadow-pink-500/20",
  },
  {
    icon: Star,
    title: "Feedback & Ratings",
    desc: "Rate events, leave reviews, and help organizers improve future experiences.",
    color: "from-amber-600 to-orange-600",
    glow: "shadow-amber-500/20",
  },
];

const categories = [
  { label: "Technology", emoji: "💻", count: "32 events" },
  { label: "Cultural", emoji: "🎭", count: "28 events" },
  { label: "Sports", emoji: "⚽", count: "19 events" },
  { label: "Academic", emoji: "📚", count: "41 events" },
  { label: "Workshop", emoji: "🔧", count: "15 events" },
  { label: "Competition", emoji: "🏆", count: "23 events" },
];

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventsService.getAll()
      .then((data) => setEvents(data.filter((e) => e.status === "APPROVED").slice(0, 6)))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="hero-glow bg-violet-600/20 top-[-200px] left-[-200px]" />
        <div className="hero-glow bg-cyan-600/15 bottom-[-200px] right-[-200px]" />
        <div className="absolute inset-0 bg-grid opacity-50" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-24 pb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8 animate-slide-up">
            <Sparkles className="w-4 h-4" />
            TechWiz 6 — College Event Platform
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none animate-slide-up">
            Your Campus{" "}
            <span className="gradient-text">Events</span>
            <br />
            All in One Place
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed animate-slide-up">
            Discover, register, and participate in college events effortlessly.
            Real-time updates, smart notifications, and seamless management for
            students and staff alike.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
            <Link
              href="/events"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold shadow-xl shadow-violet-500/30 transition-all duration-300 hover:scale-105 active:scale-95 text-base"
            >
              Explore Events
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/signup"
              className="flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-white/10 hover:border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300 text-base"
            >
              <Play className="w-4 h-4" />
              Get Started Free
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 animate-slide-up">
            {stats.map(({ label, value, icon: Icon, color }) => (
              <div
                key={label}
                className="bg-white/3 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors"
              >
                <Icon className={`w-5 h-5 ${color} mb-3`} />
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="text-xs text-white/40 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p className="mt-3 text-white/50">Find events that match your interests and schedule</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(({ label, emoji, count }) => (
              <Link
                key={label}
                href={`/events?category=${label}`}
                className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300 cursor-pointer"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                  {emoji}
                </span>
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">{label}</p>
                  <p className="text-xs text-white/40 mt-0.5">{count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Events ────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-14">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Featured <span className="gradient-text">Events</span>
              </h2>
              <p className="mt-2 text-white/50">Handpicked events you won&apos;t want to miss</p>
            </div>
            <Link
              href="/events"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 rounded-2xl bg-white/3 border border-white/5 animate-pulse" />
              ))}
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/40 text-lg">No events available yet.</p>
              <p className="text-white/30 text-sm mt-1">Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Everything you need to <span className="gradient-text">participate</span>
            </h2>
            <p className="mt-3 text-white/50 max-w-xl mx-auto">
              A complete platform designed for students, staff, and administrators.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc, color, glow }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg ${glow} mb-5`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border border-violet-500/20 p-12 text-center overflow-hidden">
            <div className="hero-glow bg-violet-600/20 top-[-100px] left-1/2 -translate-x-1/2 w-96 h-96" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white">Ready to get involved?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">
                Join thousands of students already using EventSphere.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/signup"
                  className="group flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white text-[#0A0A0F] font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Create Account
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/events"
                  className="flex items-center gap-2 px-8 py-3.5 rounded-2xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300"
                >
                  Browse Events
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sitemap ────────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 border-t border-white/5" id="sitemap">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">
            Site <span className="gradient-text">Map</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              {
                title: "Public Pages",
                links: [
                  { label: "Home", href: "/" },
                  { label: "Events", href: "/events" },
                  { label: "Gallery", href: "/gallery" },
                  { label: "About Us", href: "/about" },
                  { label: "Contact", href: "/contact" },
                  { label: "FAQs", href: "/faq" },
                ],
              },
              {
                title: "Auth",
                links: [
                  { label: "Sign In", href: "/login" },
                  { label: "Sign Up", href: "/signup" },
                ],
              },
              {
                title: "Participant",
                links: [
                  { label: "Dashboard", href: "/dashboard" },
                  { label: "Registrations", href: "/dashboard/registrations" },
                  { label: "Role Upgrade", href: "/dashboard/role-upgrade" },
                  { label: "Profile", href: "/dashboard/profile" },
                ],
              },
              {
                title: "Admin/Organizer",
                links: [
                  { label: "Admin Panel", href: "/admin" },
                  { label: "Manage Events", href: "/admin/events" },
                  { label: "Manage Users", href: "/admin/users" },
                  { label: "Role Requests", href: "/admin/role-requests" },
                  { label: "Organizer Panel", href: "/organizer" },
                  { label: "Create Event", href: "/organizer/events/create" },
                ],
              },
            ].map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm text-white/40 hover:text-white transition-colors flex items-center gap-1.5"
                      >
                        <ChevronRight className="w-3 h-3" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
