import type { TensiPediaCard } from "@/types/game";

export const TENSIPEDIA_CARDS: TensiPediaCard[] = [
  {
    id: "TP-01",
    topic: "Natrium & Jajanan",
    headline: "Batas garam harianmu cuma 1 sendok teh",
    fact_body:
      "Kemenkes RI dan WHO menganjurkan asupan natrium maksimal 2.000 mg per hari, setara sekitar 1 sendok teh garam dapur (5 gram). Konsumsi berlebih menarik cairan ke pembuluh darah sehingga tekanan darah naik perlahan.",
    micro_action:
      "Cek angka Natrium (mg) di belakang kemasan sebelum beli camilan di kantin.",
    reference: "Kemenkes RI (Pedoman G4-G1-L5) & WHO",
  },
  {
    id: "TP-02",
    topic: "Label Pangan",
    headline: "Awas jebakan jumlah sajian per kemasan",
    fact_body:
      "Angka natrium pada label Informasi Nilai Gizi biasanya dihitung per satu takaran saji, bukan satu bungkus penuh. Jika tertulis 3 sajian per kemasan dan kamu habiskan semua, total natriumnya langsung dikali tiga.",
    micro_action:
      "Selalu kalikan angka Natrium dengan jumlah sajian per kemasan sebelum makan habis sendiri.",
    reference: "BPOM RI & Kemenkes RI",
  },
  {
    id: "TP-03",
    topic: "Natrium & Jajanan",
    headline: "Satu bungkus mi instan sudah makan lebih dari separuh jatah",
    fact_body:
      "Rata-rata satu bungkus mi instan goreng maupun kuah mengandung 900 hingga 1.350 mg natrium, sebagian besar berasal dari paket bumbu bubuk dan kecapnya. Itu sudah mencapai 45% sampai 67% batas maksimal harian.",
    micro_action:
      "Pakai setengah sampai tiga perempat bumbu mi instan saja, lalu tambah sayur sawi atau telur.",
    reference: "Data Komposisi Pangan Indonesia & Kemenkes RI",
  },
  {
    id: "TP-04",
    topic: "Fakta Tensi",
    headline: "Hipertensi tidak pilih umur, remaja juga bisa kena",
    fact_body:
      "Hipertensi sering dijuluki silent killer karena jarang menimbulkan gejala di awal. Survei kesehatan menunjukkan peningkatan tekanan darah sudah mulai terdeteksi sejak usia remaja 15 sampai 18 tahun akibat pola makan tinggi garam dan kurang gerak.",
    micro_action:
      "Ikut cek tensi gratis saat ada skrining UKS atau posyandu remaja minimal 6 bulan sekali.",
    reference: "Kemenkes RI (SKI / Riskesdas) & WHO",
  },
  {
    id: "TP-05",
    topic: "Diet DASH & Kalium",
    headline: "Kalium adalah sahabat pembuluh darahmu",
    fact_body:
      "Mineral kalium membantu ginjal membuang kelebihan natrium lewat urine dan merilekskan dinding pembuluh darah. Buah lokal seperti pisang, pepaya, alpukat, dan kacang-kacangan adalah sumber kalium yang ramah kantong pelajar.",
    micro_action:
      "Tukar satu jajan gurih sore ini dengan satu buah pisang atau potongan pepaya segar.",
    reference: "Diet DASH (NHLBI) & WHO",
  },
  {
    id: "TP-06",
    topic: "Aktivitas Fisik",
    headline: "Tubuh remaja butuh 60 menit gerak aktif tiap hari",
    fact_body:
      "WHO merekomendasikan anak dan remaja usia 5 sampai 17 tahun beraktivitas fisik intensitas sedang hingga berat minimal 60 menit per hari. Olahraga teratur membuat jantung memompa darah lebih efisien sehingga tekanan di arteri turun.",
    micro_action:
      "Pilih jalan kaki cepat saat berangkat atau pulang sekolah, atau ikut ekstra olahraga rutin.",
    reference: "WHO Guidelines on Physical Activity",
  },
  {
    id: "TP-07",
    topic: "Natrium & Jajanan",
    headline: "Saus sambal dan kecap menyumbang garam tersembunyi",
    fact_body:
      "Satu sendok makan saus sambal atau kecap asin bisa mengandung 250 hingga 500 mg natrium. Kebiasaan menuang saus berlebih pada gorengan, bakso, atau cilok diam-diam melipatgandakan asupan garam harian.",
    micro_action:
      "Cukup cocol saus secukupnya daripada menuangkannya langsung ke seluruh porsi jajanan.",
    reference: "Kemenkes RI & USDA FoodData Central",
  },
  {
    id: "TP-08",
    topic: "Tidur & Stres",
    headline: "Begadang bikin pembuluh darah kerja lembur",
    fact_body:
      "Saat tidur nyenyak, tekanan darah normalnya turun sekitar 10% sampai 20% (nocturnal dipping) agar jantung beristirahat. Remaja SMA butuh 8 sampai 10 jam tidur per malam; kurang tidur kronis memicu hormon stres dan menaikkan tensi.",
    micro_action:
      "Aktifkan mode tidur di ponsel 30 menit sebelum jam 22.00 agar tidak keterusan scrolling.",
    reference: "CDC Sleep & Blood Pressure / American Academy of Sleep Medicine",
  },
  {
    id: "TP-09",
    topic: "Fakta Tensi",
    headline: "Kenali angka normal: di bawah 120/80 mmHg",
    fact_body:
      "Tekanan darah dibaca dalam dua angka: sistolik (saat jantung memompa) dan diastolik (saat jantung beristirahat). Nilai optimal adalah di bawah 120/80 mmHg, sedangkan 140/90 mmHg ke atas sudah masuk kategori hipertensi.",
    micro_action:
      "Catat hasil pengukuran tensimu setiap kali pemeriksaan kesehatan di sekolah.",
    reference: "Kemenkes RI & Perhimpunan Dokter Hipertensi Indonesia (InaSH)",
  },
  {
    id: "TP-10",
    topic: "Label Pangan",
    headline: "Rumus sakti G4-G1-L5 dari Kemenkes",
    fact_body:
      "Batas konsumsi harian orang Indonesia diringkas dalam rumus G4-G1-L5: maksimal 4 sendok makan gula (50 g), 1 sendok teh garam (2.000 mg natrium), dan 5 sendok makan lemak (67 g) per orang per hari.",
    micro_action:
      "Ingat urutan 4-1-5 setiap kali memilih paket makan siang dan minuman di kantin.",
    reference: "Permenkes RI No. 30 Tahun 2013 & Kemenkes RI",
  },
  {
    id: "TP-11",
    topic: "Tidur & Stres",
    headline: "Stres tugas menumpuk ikut memicu lonjakan tensi",
    fact_body:
      "Saat stres menghadapi ujian atau tekanan sosial, tubuh melepas adrenalin dan kortisol yang mempercepat detak jantung serta menyempitkan pembuluh darah. Mengelola stres sejak dini melindungi kesehatan jantung jangka panjang.",
    micro_action:
      "Saat panik atau jenuh belajar, lakukan teknik napas 4-4-4 selama 2 menit untuk menenangkan detak jantung.",
    reference: "WHO Mental Health & American Heart Association",
  },
  {
    id: "TP-12",
    topic: "Natrium & Jajanan",
    headline: "Camilan manis juga sering menyimpan natrium",
    fact_body:
      "Jangan tertipu rasa manis di lidah. Biskuit krim, roti isi kemasan, minuman cokelat instan, dan kue pabrikan tetap memakai pengembang serta pengawet berbasis natrium seperti natrium bikarbonat atau natrium benzoat.",
    micro_action:
      "Periksa baris Natrium pada label makanan manis, bukan hanya pada camilan asin.",
    reference: "BPOM RI & Diet DASH (NHLBI)",
  },
  {
    id: "TP-13",
    topic: "Aktivitas Fisik",
    headline: "Duduk terlalu lama termasuk faktor risiko tersendiri",
    fact_body:
      "Gaya hidup sedentari seperti duduk main gim atau menonton berjam-jam tanpa jeda memperlambat aliran darah dan metabolisme. Bahkan jika kamu olahraga di akhir pekan, duduk pasif terlalu lama tetap perlu diputus.",
    micro_action:
      "Berdiri dan lakukan peregangan ringan selama 3 menit setiap 45 sampai 60 menit duduk.",
    reference: "WHO Sedentary Behaviour Guidelines",
  },
  {
    id: "TP-14",
    topic: "Diet DASH & Kalium",
    headline: "Isi Piringku: separuh piring wajib sayur dan buah",
    fact_body:
      "Diet DASH dan panduan Isi Piringku Kemenkes menyarankan setengah porsi piring makan diisi sayur dan buah kaya serat, antioksidan, dan mineral. Serat membantu menjaga berat badan ideal dan elastisitas pembuluh darah.",
    micro_action:
      "Pastikan selalu ada minimal satu jenis sayur hijau atau lalapan di piring makan siangmu.",
    reference: "Kemenkes RI (Isi Piringku) & Diet DASH",
  },
  {
    id: "TP-15",
    topic: "Natrium & Jajanan",
    headline: "Air putih lebih ampuh daripada minuman manis kemasan",
    fact_body:
      "Minuman berperisa, teh botol manis, dan minuman energi tinggi gula serta kafein dapat memicu kenaikan berat badan dan lonjakan tekanan darah sementara. Air putih menjaga hidrasi tanpa menambah beban gula maupun natrium.",
    micro_action:
      "Bawa tumbler air putih minimal 600 ml dari rumah setiap hari sekolah.",
    reference: "Kemenkes RI & WHO Sugar Intake Guidelines",
  },
  {
    id: "TP-16",
    topic: "Fakta Tensi",
    headline: "Asap rokok dan vape langsung menyempitkan arteri",
    fact_body:
      "Nikotin pada rokok konvensional maupun rokok elektrik (vape) merangsang penyempitan pembuluh darah seketika dan merusak lapisan dalam arteri. Paparan asap rokok sebagai perokok pasif juga membawa risiko serupa.",
    micro_action:
      "Jauhi rokok dan vape, serta pilih tempat nongkrong yang bebas asap rokok.",
    reference: "WHO Tobacco Free Initiative & Kemenkes RI",
  },
  {
    id: "TP-17",
    topic: "Diet DASH & Kalium",
    headline: "Makanan segar hampir selalu jauh lebih rendah garam",
    fact_body:
      "Sekitar 70% lebih asupan natrium harian biasanya datang dari makanan olahan dan kemasan (sosis, nugget, kornet, keripik), bukan dari masakan bahan segar. Mengurangi pangan ultra-proses adalah cara tercepat memangkas natrium.",
    micro_action:
      "Pilih lauk olahan segar seperti telur dadar, tahu, tempe, atau ayam ungkep daripada sosis kemasan.",
    reference: "Diet DASH (NHLBI) & CDC Sodium Facts",
  },
  {
    id: "TP-18",
    topic: "Label Pangan",
    headline: "Klaim rendah natrium punya standar resmi",
    fact_body:
      "Menurut regulasi BPOM RI, produk pangan olahan baru boleh mencantumkan klaim rendah natrium jika kandungan natriumnya tidak lebih dari 120 mg per 100 gram (padat) atau per 100 ml (cair). Jangan hanya percaya desain kemasan yang terlihat sehat.",
    micro_action:
      "Bandingkan dua merek camilan serupa di rak dan pilih yang persentase % AKG Natriumnya paling kecil.",
    reference: "Peraturan BPOM RI tentang Klaim pada Label Pangan Olahan",
  },
];

export const TENSIPEDIA_BY_ID: Record<string, TensiPediaCard> = Object.fromEntries(
  TENSIPEDIA_CARDS.map((card) => [card.id, card])
);
