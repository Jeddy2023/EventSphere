"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Search, Trash2, Shield, Loader2 } from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useAuth } from "@/lib/auth";
import { usersService } from "@/services/users.service";
import { formatDate, getRoleBadgeColor, getInitials } from "@/lib/utils";
import type { User } from "@/types";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!isLoading && user && user.role !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
    if (isLoading) return;

    usersService
      .getAllUsers()
      .then(setUsers)
      .catch(() => toast.error("Failed to load users"))
      .finally(() => setLoading(false));
  }, [isLoading, user, router]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await usersService.deleteUser(deleteTarget.id);
      setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
      toast.success("User deleted successfully");
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete user");
    } finally {
      setDeleting(false);
    }
  };

  const filtered = users.filter((u) => {
    const matchSearch =
      !search ||
      u.firstName.toLowerCase().includes(search.toLowerCase()) ||
      u.lastName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "ALL" || u.role === filterRole;
    return matchSearch && matchRole;
  });

  if (isLoading || !user) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-white">Manage Users</h1>
          <p className="text-white/50 mt-1">
            View and manage all platform users
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: "Total Users",
              value: users.length,
              color: "from-violet-600 to-indigo-600",
            },
            {
              label: "Organizers",
              value: users.filter((u) => u.role === "ORGANIZER").length,
              color: "from-cyan-600 to-blue-600",
            },
            {
              label: "Participants",
              value: users.filter((u) => u.role === "PARTICIPANT").length,
              color: "from-emerald-600 to-teal-600",
            },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="p-4 rounded-2xl bg-white/3 border border-white/5"
            >
              <div className="text-2xl font-black text-white">
                {loading ? "—" : value}
              </div>
              <div className="text-xs text-white/40 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500 transition-colors text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["ALL", "PARTICIPANT", "ORGANIZER", "ADMIN"].map((r) => (
              <button
                key={r}
                onClick={() => setFilterRole(r)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  filterRole === r
                    ? "bg-violet-600 text-white"
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-14 rounded-2xl bg-white/3 animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-white/5">
            <Users className="w-14 h-14 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">No users found</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      User
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider hidden sm:table-cell">
                      Email
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider hidden lg:table-cell">
                      Department
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider hidden md:table-cell">
                      Joined
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map((u) => (
                    <tr
                      key={u.id}
                      className="hover:bg-white/2 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                            {getInitials(u.firstName, u.lastName)}
                          </div>
                          <p className="text-sm font-medium text-white">
                            {u.firstName} {u.lastName}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-white/60 hidden sm:table-cell">
                        {u.email}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getRoleBadgeColor(u.role)}`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-white/60 hidden lg:table-cell">
                        {u.department || "—"}
                      </td>
                      <td className="px-4 py-4 text-sm text-white/60 hidden md:table-cell">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {u.role !== "ADMIN" && (
                            <button
                              onClick={() => setDeleteTarget(u)}
                              className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                              title="Delete user"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                          {u.role === "ADMIN" && (
                            <span title="Admin protected">
                              <Shield className="w-4 h-4 text-violet-400" />
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete User"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-white/60 text-sm">
            Permanently delete{" "}
            <span className="text-white font-semibold">
              {deleteTarget?.firstName} {deleteTarget?.lastName}
            </span>
            ? All their data will be removed.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              loading={deleting}
              className="flex-1"
            >
              Delete User
            </Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
}
