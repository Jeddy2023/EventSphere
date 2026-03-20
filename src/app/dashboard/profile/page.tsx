"use client";

import { useEffect, useState } from "react";
import { User, Mail, Phone, BookOpen, Hash, Shield, Check, Loader2 } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import { usersService } from "@/services/users.service";
import { getInitials, getRoleBadgeColor } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { user, isLoading, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    department: "",
    enrollment: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone || "",
        department: user.department || "",
        enrollment: user.enrollment || "",
      });
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await usersService.getMe();
      setUser({ ...updated, ...form });
      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading || !user) {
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
          <h1 className="text-2xl font-black text-white">Profile Settings</h1>
          <p className="text-white/50 mt-1">Manage your account information</p>
        </div>

        {/* Avatar & Role */}
        <div className="flex items-center gap-5 p-6 rounded-2xl bg-white/3 border border-white/5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
            {getInitials(user.firstName, user.lastName)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-white/50 text-sm mt-0.5">{user.email}</p>
            <span
              className={`inline-flex items-center gap-1.5 mt-2 text-xs font-medium px-2.5 py-1 rounded-full border ${getRoleBadgeColor(user.role)}`}
            >
              <Shield className="w-3 h-3" />
              {user.role}
            </span>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSave}
          className="space-y-5 p-6 rounded-2xl bg-white/3 border border-white/5"
        >
          <h2 className="font-semibold text-white border-b border-white/5 pb-4">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First Name"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              leftIcon={<User className="w-4 h-4" />}
            />
            <Input
              label="Last Name"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
          </div>

          <Input
            label="Email Address"
            value={user.email}
            disabled
            leftIcon={<Mail className="w-4 h-4" />}
            hint="Email cannot be changed"
          />

          <Input
            label="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            leftIcon={<Phone className="w-4 h-4" />}
            placeholder="+1 (555) 000-0000"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              leftIcon={<BookOpen className="w-4 h-4" />}
              placeholder="e.g., Computer Science"
            />
            <Input
              label="Enrollment Number"
              value={form.enrollment}
              onChange={(e) => setForm({ ...form, enrollment: e.target.value })}
              leftIcon={<Hash className="w-4 h-4" />}
              placeholder="e.g., CS2021001"
            />
          </div>

          <Button type="submit" loading={loading} className="w-full">
            <Check className="w-4 h-4" />
            Save Changes
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
