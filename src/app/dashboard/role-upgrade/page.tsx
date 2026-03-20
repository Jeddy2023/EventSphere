"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Clock, CheckCircle, XCircle, Send, Loader2 } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import { roleUpgradeService } from "@/services/role-upgrade.service";
import {
  roleUpgradeRequestSchema,
  type RoleUpgradeRequestFormValues,
} from "@/schemas";
import { formatDate, getStatusColor } from "@/lib/utils";
import type { RoleUpgradeRequest } from "@/types";
import toast from "react-hot-toast";

export default function RoleUpgradePage() {
  const { user, isLoading } = useAuth();
  const [requests, setRequests] = useState<RoleUpgradeRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoleUpgradeRequestFormValues>({
    resolver: zodResolver(roleUpgradeRequestSchema),
    defaultValues: { requestedRole: "ORGANIZER" },
  });

  useEffect(() => {
    if (isLoading) return;
    roleUpgradeService
      .getMyRequests()
      .then((res) => setRequests(res.items))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  }, [isLoading]);

  const hasPending = requests.some((r) => r.status === "PENDING");

  const onSubmit = async (data: RoleUpgradeRequestFormValues) => {
    setSubmitting(true);
    try {
      const req = await roleUpgradeService.submitRequest(data);
      setRequests((prev) => [req, ...prev]);
      reset();
      toast.success(
        "Role upgrade request submitted! An admin will review it shortly."
      );
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || "Failed to submit request");
    } finally {
      setSubmitting(false);
    }
  };

  const statusIcon = {
    PENDING: <Clock className="w-4 h-4 text-yellow-400" />,
    APPROVED: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    REJECTED: <XCircle className="w-4 h-4 text-red-400" />,
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="text-2xl font-black text-white">Role Upgrade</h1>
          <p className="text-white/50 mt-1">
            Request to become an Organizer and manage campus events.
          </p>
        </div>

        {/* Current Role */}
        <div className="p-5 rounded-2xl bg-white/3 border border-white/5">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
            Your Current Role
          </p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">{user?.role}</p>
              <p className="text-sm text-white/50">
                {user?.role === "ORGANIZER"
                  ? "You are already an Organizer!"
                  : user?.role === "ADMIN"
                    ? "You have the highest role."
                    : "Submit a request below to upgrade to Organizer."}
              </p>
            </div>
          </div>
        </div>

        {/* Request Form */}
        {user?.role === "PARTICIPANT" && (
          <div className="p-6 rounded-2xl bg-white/3 border border-white/5">
            <h2 className="font-semibold text-white mb-5">
              Submit Upgrade Request
            </h2>

            {hasPending ? (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <Clock className="w-5 h-5 text-yellow-400" />
                <p className="text-sm text-yellow-400">
                  You already have a pending request. Please wait for admin
                  review.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                  <p className="text-sm text-violet-300 font-medium mb-1">
                    Requesting upgrade to:
                  </p>
                  <p className="text-lg font-bold text-white">ORGANIZER</p>
                  <p className="text-xs text-white/50 mt-1">
                    Organizers can create events, manage registrations, mark
                    attendance, and issue certificates.
                  </p>
                </div>

                <Textarea
                  label="Why do you want to become an Organizer?"
                  placeholder="Explain your role in college, departments you're involved in, events you plan to organize..."
                  error={errors.reason?.message}
                  className="min-h-[140px]"
                  {...register("reason")}
                />

                <input
                  type="hidden"
                  {...register("requestedRole")}
                  value="ORGANIZER"
                />

                <Button type="submit" loading={submitting} className="w-full">
                  <Send className="w-4 h-4" />
                  Submit Request
                </Button>
              </form>
            )}
          </div>
        )}

        {/* Request History */}
        {requests.length > 0 && (
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="p-5 border-b border-white/5">
              <h2 className="font-semibold text-white">Request History</h2>
            </div>
            {loading ? (
              <div className="p-5 space-y-3">
                {[...Array(2)].map((_, i) => (
                  <div
                    key={i}
                    className="h-16 rounded-xl bg-white/3 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {requests.map((req) => (
                  <div
                    key={req.id}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/3 transition-colors"
                  >
                    <div>{statusIcon[req.status]}</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        Request for {req.requestedRole}
                      </p>
                      <p className="text-xs text-white/40 mt-0.5 line-clamp-1">
                        {req.reason}
                      </p>
                      <p className="text-xs text-white/30 mt-0.5">
                        Submitted {formatDate(req.createdAt)}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getStatusColor(req.status)}`}
                    >
                      {req.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
