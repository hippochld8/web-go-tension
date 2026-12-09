import Link from "next/link";
import { ArrowRight, Dice5 } from "lucide-react";
import { ParallaxLayer } from "@/components/ParallaxLayer";
import { RULEBOOK_STEPS } from "@/data/education";

export default function AturanPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-8 sm:px-6 md:pt-10">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Cara Bermain Go!Tension
      </h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Rujukan cepat aturan main papan fisik Go!Tension yang terintegrasi
        dengan Companion Web ini untuk 2 sampai 6 pemain.
      </p>

      <ParallaxLayer speed={0.04}>
        <ol className="mt-7 space-y-4">
          {RULEBOOK_STEPS.map((item, index) => (
            <li
              key={item.step}
              className="flex gap-4 rounded-2xl border border-line bg-surface p-5 transition-[transform,border-color] duration-150 hover:border-coral/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral font-display text-base font-extrabold text-white tabular-nums">
                {index + 1}
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-ink sm:text-lg">
                  {item.step}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </ParallaxLayer>

      <ParallaxLayer speed={-0.04}>
        <section className="mt-8 rounded-3xl border border-line bg-subtle p-6">
          <h2 className="font-display text-lg font-extrabold text-ink">
            Tiga kategori kartu misi di Companion Web
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm font-bold text-coral">Misi Mandiri</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Tantangan pengetahuan singkat, hitung label pangan, atau simulasi
                keputusan sehat individu.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-amber-warn">Misi Kerja Sama</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Diskusi singkat, menyusun menu sehat, atau peregangan bareng teman
                satu papan permainan.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-sun-ink">Misi Tantangan</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Adu cepat tebak fakta, sumber kalium, atau debat sehat singkat
                antar-pemain.
              </p>
            </div>
          </div>
        </section>
      </ParallaxLayer>

      <div className="mt-8">
        <Link
          href="/main"
          className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-coral px-6 py-3.5 text-base font-bold text-white transition-colors duration-150 hover:bg-coral-hover"
        >
          <Dice5 className="h-5 w-5" />
          <span>Siap Main? Buat atau Gabung Room</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
