import Link from "next/link";
import { Sparkles, Github, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  platform: [
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "About Us", href: "/about" },
    { label: "FAQs", href: "/faq" },
  ],
  account: [
    { label: "Sign In", href: "/login" },
    { label: "Register", href: "/signup" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Event<span className="text-violet-400">Sphere</span>
              </span>
            </Link>
            <p className="mt-4 text-white/50 text-sm leading-relaxed max-w-xs">
              The all-in-one college event management platform. Discover, register, and participate in events that shape your campus journey.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Mail className="w-3.5 h-3.5" />
                <span>hello@eventsphere.edu</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Phone className="w-3.5 h-3.5" />
                <span>+1 (555) 000-0000</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <MapPin className="w-3.5 h-3.5" />
                <span>Campus Hub, University Ave</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {footerLinks.platform.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Account</h4>
            <ul className="space-y-2.5">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} EventSphere. All rights reserved.
          </p>
          <p className="text-white/30 text-sm">
            Built with ♥ for the Aptech TechWiz 6 Competition
          </p>
        </div>
      </div>
    </footer>
  );
}
