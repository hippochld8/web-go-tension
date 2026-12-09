import type { HealthyAlternative, SnackItem } from "@/types/game";

export const DAILY_SODIUM_LIMIT_MG = 2000;

export const SNACK_ITEMS: SnackItem[] = [
  {
    id: "snk-1",
    name: "Mi instan kuah (1 bungkus penuh)",
    portion: "1 bungkus (85 g) + seluruh bumbu",
    sodium_mg: 1280,
    category: "mie_instan",
    level: "tinggi",
    note: "Sekitar 64% batas natrium harian langsung terpakai dari satu mangkuk.",
    swap_suggestion: "Pakai separuh bumbu, tambah sawi hijau dan telur rebus.",
  },
  {
    id: "snk-2",
    name: "Seblak kuah pedas instan / jajanan",
    portion: "1 mangkuk sedang + bumbu gurih",
    sodium_mg: 1150,
    category: "jajanan_kantin",
    level: "tinggi",
    note: "Kombinasi kerupuk, penyedap rasa, dan saus sambal membuat natriumnya melonjak.",
    swap_suggestion: "Minta kurangi penyedap, tambah sayur kol atau caisim dan telur.",
  },
  {
    id: "snk-3",
    name: "Keripik kentang / singkong bumbu balado",
    portion: "1 bungkus besar (68 g / 3 sajian)",
    sodium_mg: 780,
    category: "camilan_kemasan",
    level: "tinggi",
    note: "Sering habis sendiri saat istirahat padahal isinya 3 takaran saji.",
    swap_suggestion: "Bagi dengan 2 teman atau ganti dengan kacang rebus tanpa garam berlebih.",
  },
  {
    id: "snk-4",
    name: "Ayam crispy cepat saji + 2 saset saus sambal",
    portion: "1 potong dada/paha + 2 saset saus",
    sodium_mg: 940,
    category: "cepat_saji",
    level: "tinggi",
    note: "Tepung berbumbu dan 2 saset saus sambal menyumbang hampir separuh batas harian.",
    swap_suggestion: "Pilih ayam bakar/ungkep tanpa tambahan saus berlebih plus lalapan.",
  },
  {
    id: "snk-5",
    name: "Bakso kuah + kecap & saus sambal",
    portion: "1 mangkuk (5 butir) + 2 sdm saus/kecap",
    sodium_mg: 1020,
    category: "jajanan_kantin",
    level: "tinggi",
    note: "Daging olahan bakso dan kuah kaldu sudah tinggi natrium bahkan sebelum ditambah saus.",
    swap_suggestion: "Kurangi kuah yang diminum dan cocol saus secukupnya.",
  },
  {
    id: "snk-6",
    name: "Sosis siap makan kemasan",
    portion: "1 batang besar (65 g)",
    sodium_mg: 620,
    category: "camilan_kemasan",
    level: "tinggi",
    note: "Daging ultra-proses memakai garam dan pengawet natrium cukup tinggi.",
    swap_suggestion: "Ganti dengan telur rebus, tahu isi kukus, atau tempe bacem.",
  },
  {
    id: "snk-7",
    name: "Cilok / cireng + saus kacang & saus sambal",
    portion: "1 porsi (8-10 butir)",
    sodium_mg: 540,
    category: "jajanan_kantin",
    level: "sedang",
    note: "Bumbu tabur dan saus kemasan botolan adalah penyumbang natrium terbesarnya.",
    swap_suggestion: "Pilih bumbu kacang rumahan secukupnya tanpa taburan bumbu bubuk.",
  },
  {
    id: "snk-8",
    name: "Gorengan (2 pcs) + cocolan saus botolan",
    portion: "2 potong + 1 sdm saus sambal",
    sodium_mg: 420,
    category: "jajanan_kantin",
    level: "sedang",
    note: "Selain natrium dari adonan dan saus, gorengan menyumbang lemak jenuh.",
    swap_suggestion: "Makan dengan cabai rawit segar daripada saus botolan, atau pilih ubi kukus.",
  },
  {
    id: "snk-9",
    name: "Biskuit krim cokelat kemasan",
    portion: "1 bungkus kecil (45 g)",
    sodium_mg: 190,
    category: "camilan_kemasan",
    level: "sedang",
    note: "Meski rasanya manis, pengembang natrium bikarbonat tetap menambah natrium dan gula.",
    swap_suggestion: "Pilih roti gandum isi telur atau potongan buah segar.",
  },
  {
    id: "snk-10",
    name: "Minuman teh kemasan / boba manis",
    portion: "1 gelas / botol (350-500 ml)",
    sodium_mg: 85,
    category: "minuman",
    level: "rendah",
    note: "Natriumnya rendah, tetapi gulanya bisa mencapai 25-40 g (hampir batas 50 g/hari).",
    swap_suggestion: "Pilih air putih dingin, teh tawar, atau infused water lemon.",
  },
];

export const HEALTHY_ALTERNATIVES: HealthyAlternative[] = [
  {
    id: "alt-1",
    name: "Pisang ambon atau potongan pepaya segar",
    sodium_mg: 2,
    key_nutrient: "Tinggi Kalium (~400 mg)",
    benefit: "Kalium membantu ginjal mengeluarkan kelebihan natrium dan menjaga pembuluh darah rileks.",
  },
  {
    id: "alt-2",
    name: "Kacang tanah rebus / edamame rebus",
    sodium_mg: 35,
    key_nutrient: "Serat & Magnesium",
    benefit: "Kenyang lebih lama saat jam istirahat dengan rasa gurih alami tanpa bumbu bubuk.",
  },
  {
    id: "alt-3",
    name: "Ubi jalar kukus atau jagung rebus",
    sodium_mg: 25,
    key_nutrient: "Kalium & Karbohidrat Kompleks",
    benefit: "Energi stabil untuk fokus belajar di kelas tanpa lonjakan garam dan minyak.",
  },
  {
    id: "alt-4",
    name: "Roti gandum isi telur & selada",
    sodium_mg: 210,
    key_nutrient: "Protein & Serat",
    benefit: "Jauh lebih rendah natrium dibanding mi instan atau sosis siap makan.",
  },
  {
    id: "alt-5",
    name: "Air putih atau air kelapa murni tanpa sirup",
    sodium_mg: 15,
    key_nutrient: "Hidrasi & Elektrolit Alami",
    benefit: "Menggantikan cairan setelah jam olahraga tanpa tambahan gula maupun kafein.",
  },
];

export interface NutritionLabelSample {
  id: string;
  productName: string;
  tagLabel: string;
  isBetterChoice: boolean;
  servingSize: string;
  servingsPerPack: number;
  caloriesPerServing: number;
  sodiumPerServingMg: number;
  sugarPerServingG: number;
  satFatPerServingG: number;
  fiberPerServingG: number;
  verdict: string;
}

export const NUTRITION_SAMPLES: NutritionLabelSample[] = [
  {
    id: "high-sodium",
    productName: "Keripik Kentang Rasa Balado Ekstra",
    tagLabel: "Tinggi Natrium",
    isBetterChoice: false,
    servingSize: "25 g",
    servingsPerPack: 3,
    caloriesPerServing: 140,
    sodiumPerServingMg: 290,
    sugarPerServingG: 3,
    satFatPerServingG: 4.5,
    fiberPerServingG: 1,
    verdict:
      "Kelihatannya cuma 290 mg per sajian, tetapi satu bungkus berisi 3 sajian. Jika dihabiskan sendiri, kamu langsung menyerap 870 mg natrium (44% batas harian!).",
  },
  {
    id: "low-sodium",
    productName: "Kacang Panggang Original Tanpa Bumbu Tabur",
    tagLabel: "Pilihan Lebih Ramah Tensi",
    isBetterChoice: true,
    servingSize: "30 g",
    servingsPerPack: 2,
    caloriesPerServing: 160,
    sodiumPerServingMg: 65,
    sugarPerServingG: 2,
    satFatPerServingG: 1.5,
    fiberPerServingG: 3,
    verdict:
      "Meski dihabiskan 1 bungkus penuh (2 sajian), total natriumnya hanya 130 mg (6,5% batas harian) dan tetap memberi 6 g serat serta protein nabati.",
  },
];

export const BP_CATEGORIES = [
  {
    label: "Normal / Optimal",
    systolic: "< 120",
    diastolic: "< 80",
    tone: "good" as const,
    note: "Pertahankan pola makan seimbang, batasi garam, dan aktif bergerak 60 menit/hari.",
  },
  {
    label: "Pra-Hipertensi (Waspada)",
    systolic: "120 - 139",
    diastolic: "80 - 89",
    tone: "warn" as const,
    note: "Tanda awal untuk mulai memangkas jajanan tinggi natrium, perbaiki jam tidur, dan rutin olahraga.",
  },
  {
    label: "Hipertensi",
    systolic: ">= 140",
    diastolic: ">= 90",
    tone: "danger" as const,
    note: "Perlu konsultasi ke tenaga kesehatan/puskesmas untuk pemantauan lebih lanjut.",
  },
];

export const RISK_FACTORS = [
  {
    title: "Pola makan tinggi natrium & rendah serat",
    detail:
      "Sering mengonsumsi mi instan, camilan gurih kemasan, saus berlebih, dan jarang makan sayur atau buah kaya kalium.",
  },
  {
    title: "Kurang gerak (sedentari) & screen time berlebih",
    detail:
      "Duduk berjam-jam bermain gim atau scrolling media sosial tanpa jeda mengurangi kelenturan pembuluh darah.",
  },
  {
    title: "Kurang tidur & kebiasaan begadang",
    detail:
      "Tidur kurang dari 8 jam per malam mengganggu penurunan tekanan darah alami saat tubuh beristirahat.",
  },
  {
    title: "Stres akademik dan tekanan sosial",
    detail:
      "Stres berkepanjangan memicu hormon adrenalin dan kortisol yang meningkatkan denyut jantung serta tekanan pembuluh darah.",
  },
  {
    title: "Paparan rokok dan vape",
    detail:
      "Nikotin mempersempit pembuluh darah secara langsung, baik pada pengguna aktif maupun perokok pasif.",
  },
];

export const RULEBOOK_STEPS = [
  {
    step: "Persiapan & Buat Room",
    summary:
      "Siapkan papan fisik Go!Tension, dadu, dan pion untuk 2 sampai 6 pemain. Satu pemain membuat Room di web untuk mendapat Kode Room, lalu pemain lain bergabung memakai kode tersebut.",
  },
  {
    step: "Keluar Pion dari Rumah",
    summary:
      "Permainan memakai mekanika dasar Ludo. Lempar dadu bergantian; lemparan angka 6 mengeluarkan 1 pion dari kandang ke petak Start dan memberi 1 kesempatan lempar tambahan.",
  },
  {
    step: "Berhenti di Petak Misi",
    summary:
      "Setiap kali pion berhenti tepat di Petak Misi pada papan fisik, pemain tersebut menekan tombol Kocok / Ambil Misi di ponselnya. Kartu misi acak akan tampil tanpa pengulangan beruntun.",
  },
  {
    step: "Jalankan Misi & Terapkan Konsekuensi",
    summary:
      "Selesaikan misi sesuai kategori (Mandiri, Kerja Sama, atau Tantangan). Setelah dicek bersama memakai Panduan Validasi, tekan tombol Misi Berhasil atau Misi Gagal, lalu gerakkan pion sesuai instruksi papan.",
  },
  {
    step: "Buka Kartu Tensi-Pedia Bersama",
    summary:
      "Begitu hasil misi dikonfirmasi, 1 kartu wawasan Tensi-Pedia otomatis muncul serentak di layar seluruh pemain dan tersimpan di tab Koleksi untuk dibaca ulang kapan saja.",
  },
  {
    step: "Kondisi Menang",
    summary:
      "Pemain pertama yang berhasil membawa pionnya mencapai ruang Finish sesuai aturan papan Go!Tension keluar sebagai pemenang, sambil membawa pulang koleksi pengetahuan Tensi-Pedia!",
  },
];
