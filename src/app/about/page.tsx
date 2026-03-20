import Link from "next/link";
import { Sparkles, Target, Users, Globe, Award, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const team = [
  { name: "Dr. Sarah Johnson", role: "Faculty Advisor", dept: "Computer Science" },
  { name: "Michael Chen", role: "Lead Developer", dept: "CS Final Year" },
  { name: "Priya Sharma", role: "UI/UX Designer", dept: "IT Final Year" },
  { name: "James Wilson", role: "Backend Engineer", dept: "CS Final Year" },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To eliminate the barriers between students and campus events by providing a centralized, digital-first platform that makes participation effortless.",
    color: "from-violet-600 to-indigo-600",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "We believe in the power of community. EventSphere is designed to bring students, faculty, and departments together.",
    color: "from-cyan-600 to-blue-600",
  },
  {
    icon: Globe,
    title: "Accessibility",
    desc: "Available 24/7, fully responsive, and designed to work flawlessly on any device — no one misses out on an opportunity.",
    color: "from-pink-600 to-rose-600",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Built to the highest standards of software engineering, EventSphere delivers fast, reliable, and secure experiences.",
    color: "from-amber-600 to-orange-600",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* Hero */}
      <div className="pt-28 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            About EventSphere
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Built for <span className="gradient-text">campus life</span>,<br />
            by students.
          </h1>
          <p className="mt-6 text-white/60 text-lg leading-relaxed">
            EventSphere is a full-stack college event management platform developed for the
            Aptech TechWiz 6 competition. It solves the real problem of fragmented event
            communication on campuses by providing one unified, powerful platform.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-white text-center mb-12">
          What We <span className="gradient-text">Stand For</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="p-7 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
              <p className="text-white/50 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="max-w-6xl mx-auto px-4 py-16 border-t border-white/5">
        <h2 className="text-3xl font-black text-white text-center mb-12">
          Meet the <span className="gradient-text">Team</span>
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, role, dept }) => (
            <div key={name} className="text-center p-6 rounded-2xl bg-white/3 border border-white/5 hover:border-violet-500/30 transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xl font-black text-white mx-auto mb-4">
                {name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <p className="font-semibold text-white text-sm">{name}</p>
              <p className="text-violet-400 text-xs mt-1">{role}</p>
              <p className="text-white/40 text-xs mt-0.5">{dept}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="max-w-6xl mx-auto px-4 py-16 border-t border-white/5">
        <h2 className="text-3xl font-black text-white text-center mb-12">
          Built With <span className="gradient-text">Modern Tech</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {["Next.js 15", "TypeScript", "Tailwind CSS v4", "React Hook Form", "Zod", "Axios", "Zustand", "Cloudinary", "Node.js", "PostgreSQL"].map(
            (tech) => (
              <span key={tech} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 hover:text-white hover:border-violet-500/30 transition-colors">
                {tech}
              </span>
            )
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="p-10 rounded-3xl bg-gradient-to-br from-violet-900/40 to-indigo-900/40 border border-violet-500/20 text-center">
          <h2 className="text-2xl font-black text-white">Join EventSphere Today</h2>
          <p className="mt-3 text-white/60">Be part of the revolution in campus event management.</p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link href="/signup" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition-opacity">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
