"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Check, ChevronRight } from "lucide-react";
import { ParallaxLayer } from "@/components/ParallaxLayer";
import { MISSIONS } from "@/data/missions";
import { DAILY_SODIUM_LIMIT_MG, SNACK_ITEMS } from "@/data/education";
import type { MissionCategory } from "@/types/game";

const HeroScene3D = dynamic(
  () => import("@/components/HeroScene3D").then((m) => m.HeroScene3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-28 w-28 rounded-3xl bg-subtle" />
      </div>
    ),
  }
);

const DICE_OUTCOMES: Record<number, string> = {
  1: "Maju 1 petak. Awas, di depan ada Petak Misi Mandiri.",
  2: "Maju 2 petak. Siap adu cepat sebut sumber kalium bareng teman.",
  3: "Maju 3 petak. Cek lagi jajananmu biar tidak lewat 2.000 mg.",
  4: "Maju 4 petak. Pas berhenti di zona kartu Tensi-Pedia.",
  5: "Maju 5 petak. Satu langkah lagi menuju jalur akhir papan.",
  6: "Keluar dari markas. Kamu dapat giliran lempar dadu sekali lagi.",
};

const CATEGORY_LABEL: Record<MissionCategory, string> = {
  mandiri: "Misi Mandiri",
  kerjasama: "Misi Kerja Sama",
  tantangan: "Misi Tantangan",
};

const CATEGORY_COLOR: Record<MissionCategory, string> = {
  mandiri: "text-coral",
  kerjasama: "text-amber-warn",
  tantangan: "text-sun-ink",
};

const MODULE_LINKS = [
  {
    href: "/label-pangan",
    title: "Baca Label Pangan",
    desc: "Bandingkan natrium 1 takaran saji vs 1 bungkus penuh dan pahami patokan G4-G1-L5.",
  },
  {
    href: "/jajanan",
    title: "Kalkulator Jajanan Kantin",
    desc: "Hitung total natrium 10 jajanan populer remaja dan lihat opsi camilan tinggi kalium.",
  },
  {
    href: "/hipertensi",
    title: "Pencegahan Hipertensi",
    desc: "Kenali kategori tekanan darah mmHg, 5 faktor risiko remaja, dan pola makan Diet DASH.",
  },
  {
    href: "/aturan",
    title: "Aturan Main Papan",
    desc: "Urutan main berbasis Ludo dari bikin kode room, keluar pion, sampai syarat menang.",
  },
];

export function HomeInteractive() {
  // Hero 3D Dice interactive state
  const [rollTrigger, setRollTrigger] = useState(0);
  const [rolledFace, setRolledFace] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);

  // Section 2: Single playable mission card state
  const [categoryFilter, setCategoryFilter] = useState<"all" | MissionCategory>("all");
  const [missionCursor, setMissionCursor] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [cardTilt, setCardTilt] = useState(false);

  // Section 3: Open hairline snack sodium checker state
  const [selectedSnacks, setSelectedSnacks] = useState<string[]>(["snk-1"]);

  const filteredMissions = useMemo(() => {
    if (categoryFilter === "all") return MISSIONS;
    return MISSIONS.filter((m) => m.category === categoryFilter);
  }, [categoryFilter]);

  const currentMission =
    filteredMissions[missionCursor % filteredMissions.length] ?? MISSIONS[0];

  const quickSnacks = useMemo(() => SNACK_ITEMS.slice(0, 5), []);

  const handleRollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    setRollTrigger((n) => n + 1);
  };

  const handleRollResult = (face: number) => {
    setRolledFace(face);
    setIsRolling(false);
  };

  const handleShuffleMission = () => {
    setShowAnswer(false);
    setCardTilt(true);
    setMissionCursor((prev) => (prev + 1) % filteredMissions.length);
    window.setTimeout(() => setCardTilt(false), 180);
  };

  const toggleSnack = (id: string) => {
    setSelectedSnacks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalMg = quickSnacks.reduce(
    (sum, s) => (selectedSnacks.includes(s.id) ? sum + s.sodium_mg : sum),
    0
  );
  const percent = Math.round((totalMg / DAILY_SODIUM_LIMIT_MG) * 100);
  const barWidth = Math.min(percent, 100);

  const tone =
    percent >= 100
      ? {
          bar: "bg-coral",
          text: "text-coral",
          note: "Lewat batas 2.000 mg sehari, padahal makan utama di rumah belum dihitung.",
        }
      : percent >= 60
      ? {
          bar: "bg-flame",
          text: "text-amber-warn",
          note: "Lebih dari separuh jatah garam harian habis di jam istirahat. Imbangi dengan air putih dan buah.",
        }
      : percent > 0
      ? {
          bar: "bg-sun",
          text: "text-sun-ink",
          note: "Masih aman untuk camilan, asal saus dan bumbu taburnya tidak ditambah lagi.",
        }
      : {
          bar: "bg-line",
          text: "text-muted",
          note: "Ketuk jajanan di samping untuk melihat porsinya terhadap batas 2.000 mg Kemenkes RI.",
        };

  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
      {/* SECTION 1: AIRY FRAMELESS 3D HERO */}
      <ParallaxLayer blurTransition speed={0.04}>
        <section className="grid grid-cols-1 content-center items-center gap-4 pt-3 pb-14 sm:gap-6 sm:pt-5 sm:pb-20 md:min-h-[calc(100svh-5.5rem)] md:grid-cols-12 md:gap-4 md:pt-8 md:pb-24">
          <div className="md:col-span-6 animate-rise">
            <h1 className="font-display text-[clamp(2.15rem,8.4vw,4.15rem)] font-semibold leading-[1.08] tracking-tight text-ink">
              Main bareng,
              <br />
              <span className="text-coral">tensi tetap santai</span>
            </h1>

            <p className="mt-4 max-w-lg text-base font-normal leading-relaxed text-muted sm:mt-5 sm:text-[18px] lg:text-[19px]">
              Bikin room untuk 2 sampai 6 pemain tanpa daftar akun. Kocok kartu
              misi dari HP dan buka koleksi Tensi-Pedia serentak di satu meja.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
              <Link
                href="/main"
                className="group inline-flex h-[48px] sm:h-[52px] items-stretch overflow-hidden rounded-2xl text-[15px] sm:text-base font-medium text-white shadow-[0_8px_22px_-12px_rgba(220,38,38,0.5)] transition-transform duration-150 active:scale-[0.98]"
              >
                <span className="flex items-center bg-coral px-5 sm:px-6 transition-colors duration-150 group-hover:bg-coral-hover">
                  Masuk Mode Room
                </span>
                <span className="flex items-center justify-center bg-flame px-3 sm:px-3.5 transition-colors duration-150 group-hover:bg-[#EA580C]">
                  <ChevronRight className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={2.4} />
                </span>
              </Link>

              <Link
                href="/aturan"
                className="inline-flex min-h-[44px] items-center text-[15px] sm:text-base font-medium text-ink underline decoration-flame/60 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-coral hover:decoration-coral"
              >
                Baca aturan main
              </Link>
            </div>
          </div>

          {/* Frameless Three.js 3D Dice & Pawns — compact on mobile so it fits cleanly above the fold */}
          <div className="md:col-span-6 animate-rise-delay-1">
            <div className="flex flex-col items-center md:items-end">
              <div
                onClick={handleRollDice}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleRollDice();
                  }
                }}
                aria-label="Lempar dadu 3D Go!Tension"
                className="relative h-[240px] w-full sm:h-[320px] md:h-[380px] lg:h-[430px] lg:translate-x-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral rounded-3xl"
              >
                <HeroScene3D
                  rollTrigger={rollTrigger}
                  onRollResult={handleRollResult}
                />
              </div>

              <div className="mt-1 flex w-full max-w-sm flex-col items-center text-center md:items-end md:text-right">
                <button
                  type="button"
                  onClick={handleRollDice}
                  disabled={isRolling}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-sun px-5 py-2 text-[15px] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-[#FDE047] active:scale-[0.97] disabled:opacity-60"
                >
                  {isRolling
                    ? "Dadu berputar..."
                    : rolledFace
                    ? `Dapat angka ${rolledFace}, lempar lagi`
                    : "Coba lempar dadu 3D"}
                </button>

                <p className="mt-2 text-sm sm:text-[15px] font-normal leading-relaxed text-muted">
                  {rolledFace
                    ? DICE_OUTCOMES[rolledFace]
                    : "Geser kursor atau ketuk dadu langsung untuk melihat gerak 3D."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </ParallaxLayer>

      {/* SECTION 2: SINGLE PLAYABLE MISSION CARD */}
      <ParallaxLayer blurTransition speed={0.04}>
        <section className="border-t border-line py-20 md:py-32">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">
                Kocok kartu misi
              </h2>

              <p className="mt-4 text-[17px] font-normal leading-relaxed text-muted">
                Tiap pion berhenti di Petak Misi, HP langsung mengocok tantangan
                asli tanpa berulang. Pilih kategori di bawah dan coba jawab
                pertanyaannya.
              </p>

              {/* Minimalist underline filter tabs */}
              <div
                role="tablist"
                aria-label="Filter kategori misi"
                className="mt-7 flex flex-wrap gap-4 border-b border-line sm:mt-8 sm:gap-6"
              >
                {[
                  { id: "all" as const, label: "Semua" },
                  { id: "mandiri" as const, label: "Mandiri" },
                  { id: "kerjasama" as const, label: "Kerja Sama" },
                  { id: "tantangan" as const, label: "Tantangan" },
                ].map((tab) => {
                  const active = categoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setCategoryFilter(tab.id);
                        setMissionCursor(0);
                        setShowAnswer(false);
                      }}
                      className={`relative min-h-[44px] cursor-pointer pb-2.5 text-[15px] font-medium transition-colors duration-150 ${
                        active ? "text-coral" : "text-muted hover:text-ink"
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-coral"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleShuffleMission}
                className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center rounded-xl bg-subtle px-5 py-2.5 text-[15px] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-sun/65 active:scale-[0.98]"
              >
                Kocok misi berikutnya
              </button>
            </div>

            {/* The ONE focal tactile mission card */}
            <div className="md:col-span-7">
              <article
                className={`rounded-3xl border border-line bg-surface/95 p-7 shadow-[0_14px_38px_-24px_rgba(220,38,38,0.18)] transition-transform duration-200 sm:p-9 ${
                  cardTilt ? "-rotate-1 scale-[0.99]" : "rotate-0 scale-100"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-display text-[15px] font-medium ${
                      CATEGORY_COLOR[currentMission.category]
                    }`}
                  >
                    {CATEGORY_LABEL[currentMission.category]}
                  </span>
                  <span className="text-[15px] font-normal text-muted tabular-nums">
                    {currentMission.id}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-ink sm:text-[1.85rem]">
                  {currentMission.title}
                </h3>

                <p className="mt-4 text-[17px] font-normal leading-relaxed text-muted">
                  {currentMission.prompt}
                </p>

                <div className="mt-8 border-t border-line pt-5">
                  {showAnswer ? (
                    <div className="space-y-2.5">
                      <p className="text-[15px] font-semibold text-coral">
                        Panduan validasi
                      </p>
                      <p className="text-base font-normal leading-relaxed text-ink">
                        {currentMission.validation_note}
                      </p>
                      <p className="text-[15px] font-medium text-emerald-dash">
                        Hadiah di papan: {currentMission.reward_action}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <p className="text-[15px] font-normal text-muted">
                        Hadiah: {currentMission.reward_action}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAnswer(true)}
                        className="min-h-[44px] cursor-pointer rounded-xl bg-ink px-5 py-2.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-coral"
                      >
                        Intip jawaban
                      </button>
                    </div>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>
      </ParallaxLayer>

      {/* SECTION 3: OPEN HAIRLINE SODIUM CHECKER */}
      <ParallaxLayer blurTransition speed={0.04}>
        <section className="border-t border-line py-20 md:py-32">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">
                Cek garam kantin
              </h2>

              <div className="mt-8">
                <div className="flex items-baseline gap-3">
                  <p className="font-display text-4xl font-semibold text-ink tabular-nums sm:text-5xl">
                    {totalMg.toLocaleString("id-ID")} mg
                  </p>
                  <span className={`text-lg font-medium tabular-nums ${tone.text}`}>
                    {percent}%
                  </span>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-md bg-subtle">
                  <div
                    className={`h-full rounded-md transition-[width,background-color] duration-300 ease-out ${tone.bar}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>

                <p className={`mt-4 text-base leading-relaxed font-normal sm:text-[17px] ${tone.text}`}>
                  {tone.note}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href="/jajanan"
                    className="inline-flex min-h-[46px] items-center text-base font-medium text-coral underline decoration-coral/40 decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-coral"
                  >
                    Buka kalkulator lengkap
                  </Link>
                  {selectedSnacks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSnacks([])}
                      className="min-h-[44px] cursor-pointer text-[15px] font-normal text-muted transition-colors duration-150 hover:text-ink"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="divide-y divide-line border-y border-line">
                {quickSnacks.map((snack) => {
                  const active = selectedSnacks.includes(snack.id);
                  return (
                    <button
                      key={snack.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleSnack(snack.id)}
                      className="group flex w-full min-h-[72px] cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-150 hover:bg-subtle/45 px-2 -mx-2 rounded-xl"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                            active
                              ? "border-coral bg-coral text-white"
                              : "border-line bg-surface text-transparent group-hover:border-flame"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                        </span>
                        <div>
                          <p
                            className={`font-display text-[17px] font-medium transition-colors duration-150 ${
                              active ? "text-coral" : "text-ink"
                            }`}
                          >
                            {snack.name}
                          </p>
                          <p className="text-[15px] font-normal text-muted">
                            {snack.portion}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 font-display text-[17px] font-medium text-ink tabular-nums">
                        {snack.sodium_mg.toLocaleString("id-ID")} mg
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </ParallaxLayer>

      {/* SECTION 4: MINIMALIST TYPOGRAPHIC INDEX */}
      <ParallaxLayer blurTransition speed={0.04}>
        <section className="border-t border-line py-20 md:py-32">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">
              Panduan mandiri
            </h2>
            <p className="mt-3 text-[17px] font-normal leading-relaxed text-muted">
              Buka langsung saat kerja kelompok atau ketika memilih camilan di
              kantin sekolah.
            </p>
          </div>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {MODULE_LINKS.map((mod) => (
              <Link
                key={mod.href}
                href={mod.href}
                className="group flex flex-col justify-between gap-2 py-6 transition-colors duration-150 sm:flex-row sm:items-center sm:gap-8"
              >
                <h3 className="font-display text-[22px] font-medium text-ink transition-[color,transform] duration-200 group-hover:translate-x-1.5 group-hover:text-coral sm:text-[26px]">
                  {mod.title}
                </h3>

                <p className="text-base font-normal leading-relaxed text-muted sm:max-w-md sm:text-right sm:text-[17px]">
                  {mod.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </ParallaxLayer>
    </div>
  );
}
