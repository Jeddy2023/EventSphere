"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle, XCircle, Clock, Loader2 } from "lucide-react";
import AdminLayout from "@/components/layout/AdminLayout";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Textarea from "@/components/ui/Textarea";
import { useAuth } from "@/lib/auth";
import { roleUpgradeService } from "@/services/role-upgrade.service";
import {
  reviewRoleUpgradeSchema,
  type ReviewRoleUpgradeFormValues,
} from "@/schemas";
import { formatDate, getStatusColor } from "@/lib/utils";
import type { RoleUpgradeRequest } from "@/types";
import toast from "react-hot-toast";

export default function AdminRoleRequestsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [requests, setRequests] = useState<RoleUpgradeRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewTarget, setReviewTarget] = useState<{
    req: RoleUpgradeRequest;
    decision: "APPROVED" | "REJECTED";
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewRoleUpgradeFormValues>({
    resolver: zodResolver(reviewRoleUpgradeSchema),
  });

  useEffect(() => {
    if (!isLoading && user && user.role !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
    if (isLoading) return;

    roleUpgradeService
      .getAllRequests()
      .then((res) => setRequests(res.items))
      .catch(() => toast.error("Failed to load requests"))
      .finally(() => setLoading(false));
  }, [isLoading, user, router]);

  const handleReview = async (data: ReviewRoleUpgradeFormValues) => {
    if (!reviewTarget) return;
    setSubmitting(true);
    try {
      const updated = await roleUpgradeService.reviewRequest(
        reviewTarget.req.id,
        {
          decision: reviewTarget.decision,
          reason: data.reason,
        }
      );
      setRequests((prev) =>
        prev.map((r) => (r.id === updated.id ? updated : r))
      );
      toast.success(
        `Request ${reviewTarget.decision.toLowerCase()} successfully`
      );
      setReviewTarget(null);
      reset();
    } catch {
      toast.error("Failed to review request");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading || !user) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
        </div>
      </AdminLayout>
    );
  }

  const pending = requests.filter((r) => r.status === "PENDING");
  const reviewed = requests.filter((r) => r.status !== "PENDING");

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-black text-white">
            Role Upgrade Requests
          </h1>
          <p className="text-white/50 mt-1">
            Review and manage Organizer upgrade applications
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: "Pending",
              value: pending.length,
              color: "text-yellow-400",
            },
            {
              label: "Approved",
              value: requests.filter((r) => r.status === "APPROVED").length,
              color: "text-emerald-400",
            },
            {
              label: "Rejected",
              value: requests.filter((r) => r.status === "REJECTED").length,
              color: "text-red-400",
            },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="p-4 rounded-2xl bg-white/3 border border-white/5 text-center"
            >
              <div className={`text-3xl font-black ${color}`}>
                {loading ? "—" : value}
              </div>
              <div className="text-xs text-white/40 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Pending Requests */}
        {pending.length > 0 && (
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="p-5 border-b border-white/5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-400" />
              <h2 className="font-semibold text-white">
                Pending Review ({pending.length})
              </h2>
            </div>
            <div className="p-3 space-y-2">
              {pending.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-xl bg-white/3 border border-yellow-500/10 hover:border-yellow-500/20 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <ArrowUpRight className="w-4 h-4 text-yellow-400" />
                        <p className="text-sm font-semibold text-white">
                          Request for{" "}
                          <span className="text-violet-400">
                            {req.requestedRole}
                          </span>
                        </p>
                      </div>
                      <p className="text-sm text-white/60 mt-1 leading-relaxed">
                        {req.reason}
                      </p>
                      <p className="text-xs text-white/30 mt-2">
                        User ID: {req.userId} · {formatDate(req.createdAt)}
                      </p>
                    </div>
                    <div className="flex sm:flex-col gap-2 flex-shrink-0">
                      <button
                        onClick={() =>
                          setReviewTarget({ req, decision: "APPROVED" })
                        }
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium hover:bg-emerald-500/30 transition-colors"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() =>
                          setReviewTarget({ req, decision: "REJECTED" })
                        }
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-medium hover:bg-red-500/20 transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviewed */}
        {reviewed.length > 0 && (
          <div className="rounded-2xl bg-white/3 border border-white/5">
            <div className="p-5 border-b border-white/5">
              <h2 className="font-semibold text-white">Reviewed Requests</h2>
            </div>
            <div className="p-3 space-y-2">
              {reviewed.map((req) => (
                <div
                  key={req.id}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/3 transition-colors"
                >
                  <div>
                    {req.status === "APPROVED" ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">
                      {req.requestedRole} request
                    </p>
                    <p className="text-xs text-white/40">
                      {formatDate(req.createdAt)}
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
          </div>
        )}

        {!loading && requests.length === 0 && (
          <div className="py-20 text-center rounded-2xl border border-white/5">
            <ArrowUpRight className="w-14 h-14 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">No role upgrade requests</p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={!!reviewTarget}
        onClose={() => {
          setReviewTarget(null);
          reset();
        }}
        title={`${reviewTarget?.decision === "APPROVED" ? "Approve" : "Reject"} Role Request`}
        size="md"
      >
        <form onSubmit={handleSubmit(handleReview)} className="space-y-4">
          <div
            className={`p-4 rounded-xl border ${
              reviewTarget?.decision === "APPROVED"
                ? "bg-emerald-500/10 border-emerald-500/20"
                : "bg-red-500/10 border-red-500/20"
            }`}
          >
            <p
              className={`text-sm font-medium ${reviewTarget?.decision === "APPROVED" ? "text-emerald-400" : "text-red-400"}`}
            >
              {reviewTarget?.decision === "APPROVED"
                ? "This will grant the user Organizer access to create and manage events."
                : "This will deny the role upgrade request. The user will remain as Participant."}
            </p>
          </div>

          <input
            type="hidden"
            value={reviewTarget?.decision}
            {...register("decision")}
          />

          <Textarea
            label="Admin Note (Optional)"
            placeholder="Leave a note for the user explaining your decision..."
            {...register("reason")}
          />

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                setReviewTarget(null);
                reset();
              }}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant={
                reviewTarget?.decision === "APPROVED" ? "primary" : "danger"
              }
              loading={submitting}
              className="flex-1"
            >
              {reviewTarget?.decision === "APPROVED" ? "Approve" : "Reject"}
            </Button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
