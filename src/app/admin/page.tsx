"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Calendar,
  CheckCircle,
  Clock,
  TrendingUp,
  AlertCircle,
  Loader2,
} from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import { useAuth } from "@/lib/auth";
import { eventsService } from "@/services/events.service";
import { usersService } from "@/services/users.service";
import { roleUpgradeService } from "@/services/role-upgrade.service";
import { formatDate } from "@/lib/utils";
import type { Event, User, RoleUpgradeRequest } from "@/types";

export default function AdminDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [roleRequests, setRoleRequests] = useState<RoleUpgradeRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && user && user.role !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
    if (isLoading) return;

    Promise.all([
      eventsService.getAll().catch(() => []),
      usersService.getAllUsers().catch(() => []),
      roleUpgradeService
        .getAllRequests()
        .catch(() => ({ total: 0, items: [] })),
    ])
      .then(([evts, usrs, reqs]) => {
        setEvents(evts);
        setUsers(usrs);
        setRoleRequests(reqs.items);
      })
      .finally(() => setLoading(false));
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  const pending = events.filter((e) => e.status === "PENDING");
  const approved = events.filter((e) => e.status === "APPROVED");
  const pendingRoles = roleRequests.filter((r) => r.status === "PENDING");

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      color: "from-violet-600 to-indigo-600",
      change: "+12%",
    },
    {
      label: "Total Events",
      value: events.length,
      icon: Calendar,
      color: "from-cyan-600 to-blue-600",
      change: "+8%",
    },
    {
      label: "Approved Events",
      value: approved.length,
      icon: CheckCircle,
      color: "from-emerald-600 to-teal-600",
      change: "+5%",
    },
    {
      label: "Pending Approvals",
      value: pending.length + pendingRoles.length,
      icon: Clock,
      color: "from-amber-600 to-orange-600",
      change: "",
    },
  ];

  const roleBreakdown = [
    {
      role: "Participants",
      count: users.filter((u) => u.role === "PARTICIPANT").length,
      color: "bg-cyan-500",
    },
    {
      role: "Organizers",
      count: users.filter((u) => u.role === "ORGANIZER").length,
      color: "bg-violet-500",
    },
    {
      role: "Admins",
      count: users.filter((u) => u.role === "ADMIN").length,
      color: "bg-pink-500",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-black text-white">Admin Dashboard</h1>
          <p className="text-white/50 mt-1">
            Overview of EventSphere platform activity
          </p>
        </div>

        {/* Alerts */}
        {(pending.length > 0 || pendingRoles.length > 0) && (
          <div className="flex flex-col sm:flex-row gap-3">
            {pending.length > 0 && (
              <div className="flex-1 flex items-center gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                <p className="text-sm text-yellow-400">
                  <span className="font-bold">{pending.length}</span> event
                  {pending.length !== 1 && "s"} pending approval
                </p>
                <button
                  onClick={() => router.push("/admin/events")}
                  className="ml-auto text-xs text-yellow-400 underline hover:no-underline"
                >
                  Review
                </button>
              </div>
            )}
            {pendingRoles.length > 0 && (
              <div className="flex-1 flex items-center gap-3 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                <AlertCircle className="w-5 h-5 text-violet-400 flex-shrink-0" />
                <p className="text-sm text-violet-400">
                  <span className="font-bold">{pendingRoles.length}</span> role
                  upgrade request{pendingRoles.length !== 1 && "s"} pending
                </p>
                <button
                  onClick={() => router.push("/admin/role-requests")}
                  className="ml-auto text-xs text-violet-400 underline hover:no-underline"
                >
                  Review
                </button>
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-32 rounded-2xl bg-white/3 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ label, value, icon: Icon, color, change }) => (
              <div
                key={label}
                className="p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-white/40">{label}</span>
                  {change && (
                    <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />
                      {change}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Events */}
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="p-5 border-b border-white/5">
              <h2 className="font-semibold text-white">Recent Events</h2>
            </div>
            <div className="p-3 space-y-1">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-12 rounded-xl bg-white/3 animate-pulse"
                  />
                ))
              ) : events.length === 0 ? (
                <p className="text-center py-6 text-white/40 text-sm">
                  No events yet
                </p>
              ) : (
                events.slice(0, 6).map((e) => (
                  <div
                    key={e.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {e.title}
                      </p>
                      <p className="text-xs text-white/40">
                        {formatDate(e.date)}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        e.status === "APPROVED"
                          ? "text-emerald-400 bg-emerald-400/10"
                          : e.status === "PENDING"
                            ? "text-yellow-400 bg-yellow-400/10"
                            : "text-red-400 bg-red-400/10"
                      }`}
                    >
                      {e.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* User Role Breakdown */}
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="p-5 border-b border-white/5">
              <h2 className="font-semibold text-white">User Distribution</h2>
            </div>
            <div className="p-5 space-y-4">
              {loading ? (
                [...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-10 rounded-xl bg-white/3 animate-pulse"
                  />
                ))
              ) : (
                roleBreakdown.map(({ role, count, color }) => (
                  <div key={role}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-white/70">{role}</span>
                      <span className="text-white font-semibold">{count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <div
                        className={`h-full rounded-full ${color}`}
                        style={{
                          width: users.length
                            ? `${(count / users.length) * 100}%`
                            : "0%",
                        }}
                      />
                    </div>
                  </div>
                ))
              )}

              {/* Recent Users */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                  Recent Signups
                </p>
                {users.slice(0, 4).map((u) => (
                  <div key={u.id} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {u.firstName[0]}
                      {u.lastName[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">
                        {u.firstName} {u.lastName}
                      </p>
                      <p className="text-xs text-white/30 truncate">
                        {u.email}
                      </p>
                    </div>
                    <span className="text-xs text-violet-400">{u.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
