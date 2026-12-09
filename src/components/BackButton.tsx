"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  // Only show on subpages, not on the homepage
  if (pathname === "/") return null;

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pt-4 sm:px-6">
      <button
        type="button"
        onClick={handleBack}
        className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl pl-0 pr-3 py-1.5 text-[15px] font-medium text-muted transition-colors duration-150 hover:text-coral"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
          strokeWidth={2.2}
        />
        <span>Kembali</span>
      </button>
    </div>
  );
}
