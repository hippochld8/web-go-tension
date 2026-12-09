import Link from "next/link";
import { ArrowRight, Activity, HeartPulse, ShieldAlert } from "lucide-react";
import { ParallaxLayer } from "@/components/ParallaxLayer";
import { BP_CATEGORIES, RISK_FACTORS } from "@/data/education";

export default function HipertensiPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-8 sm:px-6 md:pt-10">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Pencegahan Hipertensi Sejak Usia Remaja
      </h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
        Hipertensi dikenal sebagai silent killer karena sering tidak menunjukkan
        gejala sampai muncul komplikasi. Membangun kebiasaan sehat sejak bangku
        SMA adalah investasi terbaik untuk jantung dan pembuluh darahmu.
      </p>

      {/* Kategori Tekanan Darah */}
      <section className="mt-8">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-5 w-5 text-coral" />
          <h2 className="font-display text-xl font-bold text-ink">
            Kenali angka tekanan darahmu (mmHg)
          </h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {BP_CATEGORIES.map((cat) => {
            const accent =
              cat.tone === "good"
                ? "text-emerald-dash border-emerald-dash/30"
                : cat.tone === "warn"
                ? "text-amber-warn border-amber-warn/30"
                : "text-coral border-coral/30";

            return (
              <div
                key={cat.label}
                className={`rounded-2xl border bg-surface p-5 ${accent}`}
              >
                <p className="text-sm font-bold">{cat.label}</p>
                <p className="mt-2 font-display text-2xl font-extrabold text-ink tabular-nums">
                  {cat.systolic} / {cat.diastolic}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cat.note}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Faktor Risiko Modifiable */}
      <section className="mt-10">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-amber-warn" />
          <h2 className="font-display text-xl font-bold text-ink">
            Faktor risiko remaja yang bisa diubah
          </h2>
        </div>
        <p className="mt-1 text-sm text-muted">
          Berbeda dengan faktor keturunan, lima kebiasaan di bawah ini sepenuhnya
          berada di kendalimu setiap hari.
        </p>

        <div className="mt-4 divide-y divide-line rounded-3xl border border-line bg-surface">
          {RISK_FACTORS.map((risk) => (
            <div key={risk.title} className="p-5">
              <h3 className="font-display text-base font-bold text-ink">
                {risk.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {risk.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pola Hidup Sehat: Diet DASH & Aktivitas Fisik */}
      <ParallaxLayer speed={-0.04}>
        <section className="mt-10 rounded-3xl border border-line bg-subtle p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-coral" />
            <h2 className="font-display text-xl font-extrabold text-ink">
              4 Pilar Kebiasaan Anti-Hipertensi (Diet DASH dan WHO)
            </h2>
          </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              Batasi garam di bawah 2.000 mg/hari
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Kurangi pangan ultra-proses, kurangi takaran bumbu mi instan, dan
              jangan menuang saus atau kecap asin berlebihan.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              Perbanyak buah, sayur, dan kacang-kacangan
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Diet DASH menekankan asupan kalium, magnesium, dan serat alami
              untuk membantu menurunkan ketegangan dinding pembuluh darah.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              Aktif bergerak minimal 60 menit tiap hari
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Bisa dicicil lewat jalan cepat, bersepeda, olahraga di sekolah, dan
              jeda peregangan tiap 45 sampai 60 menit duduk belajar.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              Tidur 8 sampai 10 jam & kelola stres
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Kurangi screen time sebelum tidur, sempatkan relaksasi napas saat
              tugas menumpuk, dan hindari rokok maupun vape.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/main"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-coral px-5 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-coral-hover"
          >
            <span>Uji pengetahuanmu di Room Go!Tension</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      </ParallaxLayer>
    </div>
  );
}
