"use client";

import { useMemo, useState } from "react";
import { Minus, Plus, RotateCcw, Sparkles } from "lucide-react";
import {
  DAILY_SODIUM_LIMIT_MG,
  HEALTHY_ALTERNATIVES,
  SNACK_ITEMS,
} from "@/data/education";
import type { SnackItem } from "@/types/game";

const CATEGORY_OPTIONS: { value: "all" | SnackItem["category"]; label: string }[] = [
  { value: "all", label: "Semua Jajanan" },
  { value: "mie_instan", label: "Mi Instan" },
  { value: "jajanan_kantin", label: "Jajanan Kantin" },
  { value: "camilan_kemasan", label: "Camilan Kemasan" },
  { value: "cepat_saji", label: "Cepat Saji" },
  { value: "minuman", label: "Minuman" },
];

export default function JajananPage() {
  const [category, setCategory] = useState<"all" | SnackItem["category"]>("all");
  const [counts, setCounts] = useState<Record<string, number>>({});

  const filteredSnacks = useMemo(() => {
    if (category === "all") return SNACK_ITEMS;
    return SNACK_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const totalSodium = useMemo(() => {
    return SNACK_ITEMS.reduce(
      (sum, item) => sum + (counts[item.id] ?? 0) * item.sodium_mg,
      0
    );
  }, [counts]);

  const totalItems = useMemo(() => {
    return Object.values(counts).reduce((sum, qty) => sum + qty, 0);
  }, [counts]);

  const percentLimit = Math.round((totalSodium / DAILY_SODIUM_LIMIT_MG) * 100);
  const progressWidth = Math.min(percentLimit, 100);

  const statusTone =
    percentLimit >= 100
      ? {
          bar: "bg-coral",
          text: "text-coral",
          message:
            "Sudah melewati batas harian 2.000 mg! Imbangi dengan air putih dan buah tinggi kalium, serta kurangi makanan asin di waktu makan berikutnya.",
        }
      : percentLimit >= 65
      ? {
          bar: "bg-amber-warn",
          text: "text-amber-warn",
          message:
            "Hampir menyentuh batas harian. Ingat, makanan utama pagi, siang, dan malam juga masih menyumbang natrium.",
        }
      : {
          bar: "bg-emerald-dash",
          text: "text-emerald-dash",
          message:
            "Masih dalam batas aman. Tetap perhatikan porsi saus, bumbu tabur, dan perbanyak sayur serta buah.",
        };

  function adjustCount(id: string, delta: number) {
    setCounts((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-8 sm:px-6 md:pt-10">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Info Jajanan & Estimasi Natrium
      </h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
        Ketuk tombol tambah pada jajanan yang biasa kamu makan dalam sehari untuk
        melihat seberapa cepat asupan natrium mendekati batas maksimal 2.000 mg.
      </p>

      {/* Kalkulator Natrium Harian Sticky */}
      <section className="sticky top-[84px] z-30 mt-6 rounded-3xl border border-line bg-surface/96 p-5 shadow-xs backdrop-blur-sm">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-muted">
              Estimasi natrium jajanan pilihanmu
            </p>
            <p className="mt-0.5 font-display text-2xl font-extrabold text-ink tabular-nums">
              {totalSodium.toLocaleString("id-ID")} mg{" "}
              <span className="text-base font-semibold text-muted">
                / 2.000 mg ({percentLimit}%)
              </span>
            </p>
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={() => setCounts({})}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-subtle px-3 text-sm font-bold text-ink transition-colors duration-150 hover:bg-line/70"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="mt-3 h-3 w-full overflow-hidden rounded-lg bg-subtle">
          <div
            className={`h-full rounded-lg transition-[width,background-color] duration-200 ${statusTone.bar}`}
            style={{ width: `${progressWidth}%` }}
          />
        </div>

        <p className={`mt-2.5 text-sm font-medium ${statusTone.text}`}>
          {totalItems === 0
            ? "Pilih minimal satu jajanan di bawah untuk mulai menghitung."
            : statusTone.message}
        </p>
      </section>

      {/* Filter Kategori */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-xl font-bold text-ink">
          Daftar jajanan populer remaja
        </h2>
        <label className="flex items-center gap-2 text-sm font-semibold text-muted">
          <span>Kategori:</span>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as "all" | SnackItem["category"])
            }
            className="h-[42px] rounded-xl border border-line bg-surface px-3 py-2 text-sm font-bold text-ink focus:border-ink focus:outline-none"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Daftar Jajanan */}
      <div className="mt-4 divide-y divide-line rounded-3xl border border-line bg-surface">
        {filteredSnacks.map((item) => {
          const qty = counts[item.id] ?? 0;
          const levelColor =
            item.level === "tinggi"
              ? "text-coral"
              : item.level === "sedang"
              ? "text-amber-warn"
              : "text-emerald-dash";

          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="max-w-xl">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="font-display text-base font-bold text-ink">
                    {item.name}
                  </h3>
                  <span className={`text-sm font-extrabold tabular-nums ${levelColor}`}>
                    {item.sodium_mg.toLocaleString("id-ID")} mg natrium
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted">{item.portion}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {item.note}
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-dash">
                  Trik sehat: {item.swap_suggestion}
                </p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  aria-label={`Kurangi ${item.name}`}
                  disabled={qty === 0}
                  onClick={() => adjustCount(item.id, -1)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors duration-150 hover:bg-subtle disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-base font-extrabold text-ink tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={`Tambah ${item.name}`}
                  onClick={() => adjustCount(item.id, 1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-coral text-white transition-colors duration-150 hover:bg-coral-hover"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alternatif Jajanan Kantin Sehat */}
      <section className="mt-10">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-dash" />
          <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
            Alternatif jajanan kantin lebih sehat
          </h2>
        </div>
        <p className="mt-1 text-sm text-muted">
          Rendah natrium, kaya kalium dan serat untuk membantu menjaga tekanan
          darah tetap stabil.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {HEALTHY_ALTERNATIVES.map((alt) => (
            <div
              key={alt.id}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-ink">
                  {alt.name}
                </h3>
                <span className="shrink-0 text-sm font-bold text-emerald-dash tabular-nums">
                  ~{alt.sodium_mg} mg
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-muted">
                {alt.key_nutrient}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {alt.benefit}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
