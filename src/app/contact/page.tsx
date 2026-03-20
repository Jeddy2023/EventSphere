"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* Header */}
      <div className="pt-28 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative">
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="mt-3 text-white/50 text-lg">We&apos;re here to help with any questions or support.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
              <p className="text-white/50 leading-relaxed">
                Have a question about EventSphere? Need help with your account? Reach out to us through any of the channels below.
              </p>
            </div>

            {[
              { icon: Mail, label: "Email", value: "support@eventsphere.edu", sub: "We reply within 24 hours" },
              { icon: Phone, label: "Phone", value: "+1 (555) 000-0000", sub: "Mon–Fri, 9AM–5PM" },
              { icon: MapPin, label: "Address", value: "Campus Hub, University Ave", sub: "EventSphere HQ" },
              { icon: Clock, label: "Office Hours", value: "Mon–Fri 9AM–6PM", sub: "Weekends by appointment" },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">{label}</p>
                  <p className="text-sm font-medium text-white mt-0.5">{value}</p>
                  <p className="text-xs text-white/40 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}

            <div className="p-5 rounded-xl bg-gradient-to-br from-violet-900/30 to-indigo-900/30 border border-violet-500/20">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-violet-400" />
                <span className="text-sm font-semibold text-white">Live Chat</span>
              </div>
              <p className="text-sm text-white/60">
                For urgent issues, our support team is available on live chat during business hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white/3 border border-white/5 rounded-2xl p-7">
            <h2 className="text-xl font-bold text-white mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Your Name *"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <Input
                  label="Email Address *"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <Input
                label="Subject"
                placeholder="What is this about?"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
              <Textarea
                label="Message *"
                placeholder="Tell us how we can help you..."
                className="min-h-[140px]"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <Button type="submit" loading={loading} size="lg" className="w-full">
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
