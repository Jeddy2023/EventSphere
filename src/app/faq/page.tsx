"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const faqs = [
  {
    category: "Getting Started",
    items: [
      {
        q: "What is EventSphere?",
        a: "EventSphere is a full-stack college event management platform that allows students to discover, register, and participate in campus events. Organizers can create and manage events, while admins oversee the entire system.",
      },
      {
        q: "Is EventSphere free to use?",
        a: "Yes! Creating an account and browsing events is completely free. Some events may have certificate fees, but basic participation is always free.",
      },
      {
        q: "How do I create an account?",
        a: "Click 'Get Started' on the homepage or navigate to /signup. Fill in your name, email, and password. Your account will be created as a Participant by default.",
      },
    ],
  },
  {
    category: "Events & Registration",
    items: [
      {
        q: "How do I register for an event?",
        a: "Browse the Events page, click on an event you're interested in, and click 'Register Now'. You'll need to be signed in to register.",
      },
      {
        q: "What happens if an event is full?",
        a: "If the event has waitlisting enabled, you'll be automatically added to the waitlist. If a spot opens up, you'll be notified and your status will be upgraded to Confirmed.",
      },
      {
        q: "Can I cancel my registration?",
        a: "Yes! Go to your Dashboard → Registrations, find the event, and click 'Cancel Registration'. Please check the event rules for cancellation deadlines.",
      },
      {
        q: "How does check-in work?",
        a: "On the day of the event, the organizer will scan your system-generated QR code to mark your attendance. Make sure to have it ready on your phone.",
      },
    ],
  },
  {
    category: "Certificates & Feedback",
    items: [
      {
        q: "How do I get a certificate?",
        a: "After attending an event, the organizer will upload your certificate. You can download it from your Dashboard → Registrations. Note: some certificates may require a fee payment.",
      },
      {
        q: "How do I submit feedback?",
        a: "After attending an event, you'll find a 'Submit Feedback' option in your registrations. You can rate the event and leave optional comments.",
      },
    ],
  },
  {
    category: "Roles & Permissions",
    items: [
      {
        q: "What roles are available?",
        a: "EventSphere has 4 roles: Visitor (unauthenticated), Participant (default), Organizer (college staff who manage events), and Admin (system administrator).",
      },
      {
        q: "How do I become an Organizer?",
        a: "Go to Dashboard → Role Upgrade and submit a request explaining why you'd like to become an organizer. An admin will review your request.",
      },
      {
        q: "What can Organizers do?",
        a: "Organizers can create, edit, and manage events; monitor registrations; mark attendance via QR code; upload media and certificates; and communicate with participants.",
      },
    ],
  },
];

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [openItem, setOpenItem] = useState<string | null>(null);

  const filtered = faqs.map((section) => ({
    ...section,
    items: section.items.filter(
      ({ q, a }) =>
        !search ||
        q.toLowerCase().includes(search.toLowerCase()) ||
        a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((s) => s.items.length > 0);

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* Header */}
      <div className="pt-28 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-white/50 mb-8">
            Everything you need to know about EventSphere.
          </p>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search FAQs..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500 transition-colors text-sm"
            />
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-3xl mx-auto px-4 pb-24 space-y-10">
        {filtered.length > 0 ? (
          filtered.map((section) => (
            <div key={section.category}>
              <div className="flex items-center gap-2 mb-5">
                <HelpCircle className="w-5 h-5 text-violet-400" />
                <h2 className="text-lg font-bold text-white">{section.category}</h2>
              </div>
              <div className="space-y-2">
                {section.items.map(({ q, a }) => {
                  const key = q;
                  const isOpen = openItem === key;
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-white/5 overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenItem(isOpen ? null : key)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/3 transition-colors"
                      >
                        <span className="text-sm font-medium text-white pr-4">{q}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-white/40 flex-shrink-0 transition-transform",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-white/60 leading-relaxed border-t border-white/5 pt-3">
                          {a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16">
            <HelpCircle className="w-14 h-14 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">No FAQs match your search.</p>
          </div>
        )}

        {/* Still Need Help */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-violet-900/30 to-indigo-900/30 border border-violet-500/20 text-center">
          <h3 className="text-lg font-bold text-white mb-2">Still have questions?</h3>
          <p className="text-white/60 text-sm mb-5">
            Can&apos;t find what you&apos;re looking for? Our team is happy to help.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
