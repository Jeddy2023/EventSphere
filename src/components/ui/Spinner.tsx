import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  fullPage?: boolean;
}

export default function Spinner({ size = "md", className, fullPage }: SpinnerProps) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#0A0A0F]/80 backdrop-blur-sm z-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className={cn("animate-spin text-violet-400", sizes.lg)} />
          <p className="text-white/50 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Loader2 className={cn("animate-spin text-violet-400", sizes[size], className)} />
  );
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-10 h-10 animate-spin text-violet-400" />
        <p className="text-white/50 text-sm">Loading...</p>
      </div>
    </div>
  );
}
