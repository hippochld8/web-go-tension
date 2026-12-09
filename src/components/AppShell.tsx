"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { PageBackground } from "@/components/PageBackground";

const CENTER_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/label-pangan", label: "Label Pangan" },
  { href: "/jajanan", label: "Jajanan" },
  { href: "/hipertensi", label: "Pencegahan" },
];

const MOBILE_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/label-pangan", label: "Label Pangan" },
  { href: "/jajanan", label: "Jajanan" },
  { href: "/hipertensi", label: "Pencegahan" },
  { href: "/aturan", label: "Aturan Main" },
];

function DesktopNavDock() {
  const pathname = usePathname();
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Navigasi utama"
      className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-line bg-[#FFF2E2]/92 p-1.5 shadow-[0_10px_30px_-16px_rgba(26,17,13,0.22)] backdrop-blur-md"
    >
      {CENTER_LINKS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative rounded-full px-4 py-1.5 text-[15px] transition-[background-color,color,transform,box-shadow] duration-200 ease-out ${
              active
                ? "bg-white font-semibold text-coral shadow-[0_2px_10px_-3px_rgba(220,38,38,0.24)]"
                : "font-medium text-muted hover:-translate-y-[1px] hover:bg-white/65 hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileSidebarDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  // Close drawer only when route actually changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  // Close on Escape key & lock body scroll while open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div
      id="mobile-sidebar"
      aria-hidden={!open}
      className={`md:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      {/* Dimmed backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
      />

      {/* Slide-in right sidebar panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className={`absolute inset-y-0 right-0 flex w-[280px] max-w-[82vw] flex-col justify-between border-l border-line bg-canvas p-6 shadow-2xl transition-transform duration-250 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          {/* Top row inside sidebar */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={onClose}
              className="font-display text-xl font-semibold tracking-tight"
            >
              <span className="text-coral">GO!</span>
              <span className="text-ink">TENSION</span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors duration-150 hover:bg-subtle"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation links */}
          <nav aria-label="Navigasi mobile" className="mt-8 flex flex-col gap-1.5">
            {MOBILE_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base transition-colors duration-150 ${
                    active
                      ? "bg-subtle font-semibold text-coral"
                      : "font-medium text-ink hover:bg-subtle/60"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-coral"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom CTA & credit */}
        <div className="border-t border-line pt-5">
          <Link
            href="/main"
            onClick={onClose}
            className="group flex h-12 w-full items-stretch overflow-hidden rounded-2xl text-[15px] font-medium text-white shadow-[0_8px_20px_-10px_rgba(220,38,38,0.5)] transition-transform duration-150 active:scale-[0.98]"
          >
            <span className="flex flex-1 items-center justify-center bg-coral px-4 transition-colors duration-150 group-hover:bg-coral-hover">
              Masuk Mode Room
            </span>
            <span className="flex items-center justify-center bg-flame px-3.5 transition-colors duration-150 group-hover:bg-[#EA580C]">
              <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
            </span>
          </Link>

          <p className="mt-4 text-xs text-muted">
            Referensi: Kemenkes RI, WHO, dan Diet DASH
          </p>
        </div>
      </aside>
    </div>
  );
}

function WarmCursorAura() {
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const onMove = (e: PointerEvent) => {
      if (!auraRef.current) return;
      auraRef.current.style.opacity = "1";
      auraRef.current.style.transform = `translate3d(${e.clientX - 180}px, ${
        e.clientY - 180
      }px, 0)`;
    };

    const onLeave = () => {
      if (auraRef.current) auraRef.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-500 md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(249,115,22,0.07) 0%, rgba(250,204,21,0.05) 42%, transparent 72%)",
        willChange: "transform, opacity",
      }}
    />
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const handleCloseSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-canvas text-ink">
      <PageBackground />
      <WarmCursorAura />

      {/* Completely transparent floating navbar (no bar background, no top white shadow) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
          {/* Two-tone playful wordmark in frosted floating surface */}
          <Link
            href="/"
            className="pointer-events-auto inline-flex h-10 items-center rounded-full border border-line/80 bg-canvas/80 px-4 font-display text-xl font-semibold tracking-tight shadow-[0_8px_24px_-16px_rgba(26,17,13,0.2)] backdrop-blur-md transition-colors duration-150 hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:text-2xl"
          >
            <span className="text-coral">GO!</span>
            <span className="text-ink">TENSION</span>
          </Link>

          {/* Center floating dock (desktop) */}
          <Suspense fallback={<div className="hidden md:block h-10 w-96" />}>
            <DesktopNavDock />
          </Suspense>

          {/* Right actions (desktop): frosted Aturan button + split two-tone Main Room CTA */}
          <div className="pointer-events-auto hidden md:flex items-center gap-2.5">
            <Link
              href="/aturan"
              className="inline-flex h-10 items-center rounded-xl border border-line bg-[#FFF2E2]/88 px-4 text-[15px] font-medium text-ink shadow-[0_6px_18px_-12px_rgba(26,17,13,0.2)] backdrop-blur-md transition-[background-color,color,transform] duration-150 hover:bg-white hover:text-coral active:scale-[0.97]"
            >
              Aturan
            </Link>
            <Link
              href="/main"
              className="group inline-flex h-10 items-stretch overflow-hidden rounded-xl text-[15px] font-medium text-white shadow-[0_6px_18px_-10px_rgba(220,38,38,0.55)] transition-transform duration-150 active:scale-[0.97]"
            >
              <span className="flex items-center bg-coral px-4 transition-colors duration-150 group-hover:bg-coral-hover">
                Main Room
              </span>
              <span className="flex items-center justify-center bg-flame px-2.5 transition-colors duration-150 group-hover:bg-[#EA580C]">
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2.5}
                />
              </span>
            </Link>
          </div>

          {/* Mobile sidebar trigger button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={sidebarOpen}
            aria-controls="mobile-sidebar"
            className="pointer-events-auto md:hidden flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-[#FFF2E2]/92 text-ink shadow-[0_6px_20px_-12px_rgba(26,17,13,0.22)] backdrop-blur-md transition-colors duration-150 hover:bg-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 pt-20 pb-12 md:pt-22 md:pb-16">
        <Suspense fallback={null}>
          <BackButton />
        </Suspense>
        {children}
      </main>

      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-display font-semibold text-ink">
            <span className="text-coral">GO!</span>TENSION
          </p>
          <p>Referensi: Kemenkes RI, WHO, dan Diet DASH (NHLBI)</p>
        </div>
      </footer>

      <Suspense fallback={null}>
        <MobileSidebarDrawer
          open={sidebarOpen}
          onClose={handleCloseSidebar}
        />
      </Suspense>
    </div>
  );
}
