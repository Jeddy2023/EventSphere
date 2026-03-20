"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sparkles,
  LayoutDashboard,
  Calendar,
  Users,
  ArrowUpRight,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronRight,
  Shield,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { authService } from "@/services/auth.service";
import toast from "react-hot-toast";

const adminNav = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/events", icon: Calendar, label: "All Events" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/role-requests", icon: ArrowUpRight, label: "Role Requests" },
];

const organizerNav = [
  { href: "/organizer", icon: LayoutDashboard, label: "Overview" },
  { href: "/organizer/events", icon: Calendar, label: "My Events" },
  { href: "/organizer/events/create", icon: Calendar, label: "Create Event" },
];

interface AdminLayoutProps {
  children: ReactNode;
  isOrganizer?: boolean;
}

export default function AdminLayout({
  children,
  isOrganizer,
}: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = isOrganizer ? organizerNav : adminNav;

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {}
    logout();
    toast.success("Logged out successfully");
    router.push("/");
  };

  return (
    <div className="h-screen bg-[#0A0A0F] flex overflow-hidden">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#0D0D15] border-r border-white/5 flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0 lg:static lg:inset-auto"
        )}
      >
        {/* Logo */}
        <div className="p-5 border-b border-white/5 flex-shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">
              Event<span className="text-violet-400">Sphere</span>
            </span>
          </Link>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-lg bg-violet-500/20 text-violet-400 border border-violet-500/20">
            <Shield className="w-3 h-3" />
            {isOrganizer ? "Organizer" : "Admin"} Panel
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          <p className="px-3 py-2 text-xs font-semibold text-white/30 uppercase tracking-wider">
            Management
          </p>
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                pathname === href
                  ? "bg-violet-600/20 text-violet-300 border border-violet-500/20"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
              {pathname === href && (
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-violet-400" />
              )}
            </Link>
          ))}
        </nav>

        {/* User */}
        {user && (
          <div className="p-3 border-t border-white/5 flex-shrink-0">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {getInitials(user.firstName, user.lastName)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-violet-400 font-medium">
                  {user.role}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="mt-2 w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="flex-shrink-0 h-16 bg-[#0A0A0F]/80 backdrop-blur-xl border-b border-white/5 flex items-center px-4 sm:px-6 gap-4">
          <button
            className="lg:hidden p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-colors"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
          <h1 className="text-white font-semibold text-sm sm:text-base">
            {isOrganizer ? "Organizer" : "Admin"} Dashboard
          </h1>
          <div className="flex-1" />
          <button className="relative p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-violet-500" />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
