"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Sparkles, Mail, Lock, ArrowRight } from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/schemas";
import { authService } from "@/services/auth.service";
import { usersService } from "@/services/users.service";
import { useAuth } from "@/lib/auth";
import { setAuthCookies } from "@/lib/cookies";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, user, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      const dest =
        user.role === "ADMIN"
          ? "/admin"
          : user.role === "ORGANIZER"
            ? "/organizer"
            : "/dashboard";
      router.replace(dest);
    }
  }, [isLoading, isAuthenticated, user, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    try {
      const {
        accessToken,
        refreshToken,
        user: authUser,
      } = await authService.login(data);

      setAuthCookies(accessToken, refreshToken);

      const fullUser = await (async () => {
        try {
          return await usersService.getMe();
        } catch {
          return {
            ...authUser,
            firstName: authUser.email.split("@")[0],
            lastName: "",
            phone: null,
            department: null,
            enrollment: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
        }
      })();

      login(fullUser, accessToken, refreshToken);
      toast.success(`Welcome back, ${fullUser.firstName}!`);

      const params = new URLSearchParams(window.location.search);
      const callbackUrl = params.get("callbackUrl");

      if (callbackUrl) {
        router.push(callbackUrl);
      } else if (fullUser.role === "ADMIN") {
        router.push("/admin");
      } else if (fullUser.role === "ORGANIZER") {
        router.push("/organizer");
      } else {
        router.push("/dashboard");
      }
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex">
      {/* Left — Illustration */}
      <div className="hidden lg:flex flex-1 relative bg-gradient-to-br from-violet-950 to-indigo-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-cyan-600/20 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col justify-center items-center w-full p-16 text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-2xl shadow-violet-500/40 mb-8 animate-float">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">
            Welcome back to
            <br />
            <span className="gradient-text">EventSphere</span>
          </h2>
          <p className="text-white/60 text-lg max-w-sm">
            Sign in to access your dashboard, manage registrations, and stay
            updated on campus events.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 w-full max-w-xs">
            {[
              { value: "120+", label: "Events" },
              { value: "5K+", label: "Students" },
              { value: "24", label: "Depts" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center"
              >
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="text-xs text-white/50 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">
              Event<span className="text-violet-400">Sphere</span>
            </span>
          </Link>

          <h1 className="text-3xl font-black text-white mb-2">Sign In</h1>
          <p className="text-white/50 mb-8">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              Create one free
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
              {...register("email")}
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Your password"
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              }
              error={errors.password?.message}
              {...register("password")}
            />

            <div className="flex justify-end">
              <Link
                href="#"
                className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              loading={loading}
              size="lg"
              className="w-full"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-white/40">
            By signing in, you agree to our{" "}
            <Link href="#" className="text-white/60 hover:text-white">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-white/60 hover:text-white">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
