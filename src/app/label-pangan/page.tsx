"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { ParallaxLayer } from "@/components/ParallaxLayer";
import { DAILY_SODIUM_LIMIT_MG, NUTRITION_SAMPLES } from "@/data/education";

export default function LabelPanganPage() {
  const [portionMode, setPortionMode] = useState<"serving" | "whole">("whole");

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-8 sm:px-6 md:pt-10">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Panduan Membaca Label Pangan
      </h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
        Sebelum membeli camilan atau minuman kemasan di kantin, biasakan membalik
        kemasan dan cek tabel Informasi Nilai Gizi dalam 3 langkah singkat ini.
      </p>

      {/* 3 Langkah Membaca Label */}
      <ParallaxLayer speed={0.04}>
        <section className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line border-t-4 border-t-coral bg-surface p-5">
            <p className="text-sm font-bold text-coral tabular-nums">Langkah 1</p>
            <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
              Cek takaran saji dan jumlah sajian
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Semua angka gizi di tabel dihitung untuk satu kali takaran saji. Jika
              tertulis 3 sajian per kemasan dan kamu habiskan sendiri, kalikan
              semua angkanya dengan 3.
            </p>
          </div>

          <div className="rounded-2xl border border-line border-t-4 border-t-flame bg-surface p-5">
            <p className="text-sm font-bold text-amber-warn tabular-nums">
              Langkah 2
            </p>
            <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
              Perhatikan Natrium (Garam)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Batas maksimal Kemenkes RI adalah 2.000 mg natrium per hari (sekitar
              1 sendok teh garam). Usahakan satu camilan tidak menyedot lebih dari
              10% sampai 15% batas harianmu.
            </p>
          </div>

          <div className="rounded-2xl border border-line border-t-4 border-t-sun bg-surface p-5">
            <p className="text-sm font-bold text-sun-ink tabular-nums">
              Langkah 3
            </p>
            <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
              Cek Gula dan Lemak Jenuh
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Perhatikan juga gula tambahan dan lemak jenuh atau lemak trans.
              Asupan gula dan lemak berlebih ikut memicu kenaikan berat badan dan
              risiko hipertensi.
            </p>
          </div>
        </section>
      </ParallaxLayer>

      {/* Rumus G4-G1-L5 Kemenkes */}
      <section className="mt-8 rounded-3xl border border-line bg-surface p-6 text-ink sm:p-7">
        <h2 className="font-display text-xl font-extrabold">
          Patokan Harian Kemenkes RI: G4-G1-L5
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Batas anjuran konsumsi gula, garam, dan lemak per orang dalam sehari.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-canvas p-4">
            <p className="font-display text-2xl font-extrabold text-sun-ink tabular-nums">
              G4 • 50 g
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              Gula maksimal 4 sendok makan
            </p>
          </div>
          <div className="rounded-2xl bg-coral p-4">
            <p className="font-display text-2xl font-extrabold text-white tabular-nums">
              G1 • 2.000 mg
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Natrium maksimal 1 sendok teh garam
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-canvas p-4">
            <p className="font-display text-2xl font-extrabold text-amber-warn tabular-nums">
              L5 • 67 g
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              Lemak maksimal 5 sendok makan
            </p>
          </div>
        </div>
      </section>

      {/* Simulasi Perbandingan Label Kemasan */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
              Simulasi perbandingan label pangan
            </h2>
            <p className="mt-1 text-sm text-muted">
              Ubah porsi di bawah ini untuk melihat perbedaan natrium saat makan
              1 takaran saji dibanding menghabiskan 1 bungkus penuh.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih porsi simulasi"
            className="grid shrink-0 grid-cols-2 rounded-xl bg-subtle p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={portionMode === "serving"}
              onClick={() => setPortionMode("serving")}
              className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors duration-150 ${
                portionMode === "serving"
                  ? "bg-surface text-ink shadow-xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              1 Takaran Saji
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={portionMode === "whole"}
              onClick={() => setPortionMode("whole")}
              className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors duration-150 ${
                portionMode === "whole"
                  ? "bg-surface text-ink shadow-xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              1 Bungkus Penuh
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {NUTRITION_SAMPLES.map((sample) => {
            const multiplier =
              portionMode === "whole" ? sample.servingsPerPack : 1;
            const totalSodium = sample.sodiumPerServingMg * multiplier;
            const sodiumPercent = Math.round(
              (totalSodium / DAILY_SODIUM_LIMIT_MG) * 100
            );
            const totalCalories = sample.caloriesPerServing * multiplier;
            const totalSugar = sample.sugarPerServingG * multiplier;
            const totalSatFat = sample.satFatPerServingG * multiplier;
            const totalFiber = sample.fiberPerServingG * multiplier;

            return (
              <article
                key={sample.id}
                className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    {sample.isBetterChoice ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-dash shrink-0" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-coral shrink-0" />
                    )}
                    <span
                      className={`text-sm font-bold ${
                        sample.isBetterChoice
                          ? "text-emerald-dash"
                          : "text-coral"
                      }`}
                    >
                      {sample.tagLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold text-ink">
                    {sample.productName}
                  </h3>

                  {/* Mockup Tabel Informasi Nilai Gizi */}
                  <div className="mt-4 rounded-2xl border-2 border-ink bg-canvas p-4">
                    <p className="border-b-4 border-ink pb-2 font-display text-base font-extrabold text-ink">
                      Informasi Nilai Gizi
                    </p>
                    <div className="flex justify-between border-b border-line py-2 text-sm text-muted">
                      <span>Takaran saji: {sample.servingSize}</span>
                      <span className="font-semibold text-ink tabular-nums">
                        {portionMode === "whole"
                          ? `${sample.servingsPerPack} sajian (1 bungkus)`
                          : `1 dari ${sample.servingsPerPack} sajian`}
                      </span>
                    </div>

                    <dl className="divide-y divide-line text-sm">
                      <div className="flex justify-between py-2">
                        <dt className="font-semibold text-ink">Energi Total</dt>
                        <dd className="font-bold text-ink tabular-nums">
                          {totalCalories} kkal
                        </dd>
                      </div>
                      <div
                        className={`flex justify-between py-2.5 px-2 -mx-2 rounded-lg ${
                          sample.isBetterChoice
                            ? "bg-emerald-dash/10"
                            : "bg-coral/12"
                        }`}
                      >
                        <dt className="font-extrabold text-ink">
                          Natrium (Garam)
                        </dt>
                        <dd
                          className={`font-extrabold tabular-nums ${
                            sample.isBetterChoice
                              ? "text-emerald-dash"
                              : "text-coral"
                          }`}
                        >
                          {totalSodium} mg ({sodiumPercent}% AKG)
                        </dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-muted">Lemak Jenuh</dt>
                        <dd className="font-semibold text-ink tabular-nums">
                          {totalSatFat} g
                        </dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-muted">Gula</dt>
                        <dd className="font-semibold text-ink tabular-nums">
                          {totalSugar} g
                        </dd>
                      </div>
                      <div className="flex justify-between py-2">
                        <dt className="text-muted">Serat Pangan</dt>
                        <dd className="font-semibold text-ink tabular-nums">
                          {totalFiber} g
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {sample.verdict}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-8 flex justify-end">
        <Link
          href="/jajanan"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-coral px-5 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-coral-hover"
        >
          <span>Lanjut cek estimasi natrium jajanan populer</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
