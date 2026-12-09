import type { Mission } from "@/types/game";

export const MISSIONS: Mission[] = [
  {
    id: "MSN-01",
    title: "Batas Sakti Garam Harian",
    category: "mandiri",
    prompt:
      "Sebutkan batas maksimal asupan natrium (dalam mg) atau takaran sendok teh garam per hari menurut anjuran Kemenkes RI dan WHO!",
    validation_note:
      "Jawaban benar: Maksimal 2.000 mg natrium per hari, atau setara sekitar 1 sendok teh (5 gram) garam dapur.",
    reward_action: "Maju 3 langkah di papan",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-01",
  },
  {
    id: "MSN-02",
    title: "Hitung Jebakan Takaran Saji",
    category: "mandiri",
    prompt:
      "Sebungkus keripik kentang mencantumkan Natrium 320 mg per sajian, dengan keterangan 3 sajian per kemasan. Jika kamu menghabiskan satu bungkus sendirian saat istirahat, berapa total natrium yang masuk ke tubuhmu?",
    validation_note:
      "Jawaban benar: 320 mg x 3 = 960 mg natrium (hampir separuh jatah harian 2.000 mg!).",
    reward_action: "Maju 3 langkah di papan",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-02",
  },
  {
    id: "MSN-03",
    title: "Trik Sehat Makan Mi Instan",
    category: "kerjasama",
    prompt:
      "Diskusikan bersama pemain di sebelah kananmu selama 30 detik: sebutkan minimal 2 cara praktis agar menyantap mi instan tetap lebih ramah tekanan darah!",
    validation_note:
      "Panduan validasi: Mengurangi takaran bumbu (misal pakai 1/2 atau 3/4), menambahkan sayuran hijau (sawi/bayam/tomat) sebagai sumber kalium dan serat, menambah protein segar (telur), atau tidak menghabiskan seluruh kuahnya.",
    reward_action: "Kamu dan partner masing-masing maju 2 langkah",
    penalty_action: "Kamu mundur 1 langkah",
    tensipedia_id: "TP-03",
  },
  {
    id: "MSN-04",
    title: "Mitos atau Fakta: Penyakit Orang Tua?",
    category: "mandiri",
    prompt:
      "Temanmu bilang: 'Santai aja, hipertensi cuma menyerang orang usia 40 tahun ke atas, anak SMA aman!' Jelaskan apakah pernyataan itu mitos atau fakta beserta alasannya.",
    validation_note:
      "Jawaban benar: MITOS. Hipertensi bisa mulai berkembang sejak usia remaja (15-18 tahun) tanpa gejala (silent killer) akibat pola makan tinggi natrium, kurang gerak, obesitas, dan kurang tidur.",
    reward_action: "Bebaskan 1 pion dari rumah atau maju 2 langkah",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-04",
  },
  {
    id: "MSN-05",
    title: "Adu Cepat Sumber Kalium",
    category: "tantangan",
    prompt:
      "Tantang 1 pemain pilihanmu! Bergantian sebutkan buah atau makanan alami kaya kalium yang membantu menurunkan tekanan darah. Siapa yang kehabisan ide dalam 5 detik dinyatakan kalah.",
    validation_note:
      "Contoh valid: Pisang, pepaya, alpukat, jeruk, semangka, bayam, kentang rebus, ubi, kacang hijau, edamame, air kelapa murni.",
    reward_action: "Pemenang tantangan maju 3 langkah",
    penalty_action: "Yang kalah mundur 2 langkah",
    tensipedia_id: "TP-05",
  },
  {
    id: "MSN-06",
    title: "Target Gerak Remaja WHO",
    category: "mandiri",
    prompt:
      "Berapa menit minimal aktivitas fisik intensitas sedang sampai berat yang direkomendasikan WHO untuk remaja usia SMA setiap harinya?",
    validation_note:
      "Jawaban benar: Minimal 60 menit per hari (bisa dicicil lewat olahraga, jalan cepat, bersepeda, atau aktivitas aktif lainnya).",
    reward_action: "Maju 2 langkah dan dapat 1x lempar dadu ekstra",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-06",
  },
  {
    id: "MSN-07",
    title: "Detektif Garam Tersembunyi",
    category: "kerjasama",
    prompt:
      "Bekerja samalah dengan pemain di sebelah kirimu: sebutkan 3 bahan pelengkap atau bumbu kantin yang sering dianggap sepele padahal tinggi natrium!",
    validation_note:
      "Contoh valid: Saus sambal, saus tomat, kecap asin, kecap manis dalam jumlah banyak, bumbu tabur balado/keju, penyedap rasa/kaldu bubuk, acar asin, sambal kemasan.",
    reward_action: "Kamu dan partner masing-masing maju 2 langkah",
    penalty_action: "Kamu mundur 2 langkah",
    tensipedia_id: "TP-07",
  },
  {
    id: "MSN-08",
    title: "Jam Tidur Ideal Pelajar SMA",
    category: "mandiri",
    prompt:
      "Sebutkan durasi tidur malam yang ideal untuk remaja usia 15-18 tahun, dan jelaskan singkat kenapa begadang berpengaruh pada tekanan darah!",
    validation_note:
      "Jawaban benar: 8 sampai 10 jam per malam. Saat tidur tekanan darah seharusnya turun untuk mengistirahatkan jantung; kurang tidur membuat hormon stres naik dan tensi tetap tinggi.",
    reward_action: "Maju 3 langkah di papan",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-08",
  },
  {
    id: "MSN-09",
    title: "Tebak Angka Tensi Normal",
    category: "tantangan",
    prompt:
      "Adu cepat dengan semua pemain di room! Siapa yang paling cepat menyebutkan batas angka tekanan darah normal (sistolik/diastolik) DAN batas mulai masuk kategori hipertensi?",
    validation_note:
      "Jawaban benar: Normal/optimal di bawah 120/80 mmHg; kategori hipertensi dimulai dari 140/90 mmHg ke atas.",
    reward_action: "Jika kamu tercepat, maju 4 langkah",
    penalty_action: "Jika pemain lain lebih cepat, kamu mundur 1 langkah",
    tensipedia_id: "TP-09",
  },
  {
    id: "MSN-10",
    title: "Urai Kode G4-G1-L5",
    category: "mandiri",
    prompt:
      "Kemenkes RI punya panduan populer bernama G4-G1-L5. Kepanjangan dari G4, G1, dan L5 itu apa saja?",
    validation_note:
      "Jawaban benar: Gula maksimal 4 sendok makan (50 g), Garam maksimal 1 sendok teh (2.000 mg natrium), Lemak maksimal 5 sendok makan (67 g) per hari.",
    reward_action: "Maju 3 langkah di papan",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-10",
  },
  {
    id: "MSN-11",
    title: "Simulasi Napas Anti-Stres",
    category: "kerjasama",
    prompt:
      "Ajak seluruh pemain di meja melakukan 2 siklus teknik pernapasan 4-4-4 bersama-sama (tarik napas 4 detik, tahan 4 detik, hembuskan 4 detik) untuk meredakan stres!",
    validation_note:
      "Panduan validasi: Misi berhasil jika kamu berhasil memandu semua pemain menyelesaikan 2 siklus napas dengan tenang tanpa tertawa putus di tengah jalan.",
    reward_action: "Kamu maju 3 langkah, pemain lain maju 1 langkah",
    penalty_action: "Kamu diam di tempat (lewat 1 giliran)",
    tensipedia_id: "TP-11",
  },
  {
    id: "MSN-12",
    title: "Cebakan Rasa Manis",
    category: "tantangan",
    prompt:
      "Tantang pemain dengan posisi pion terdepan: apakah makanan yang rasanya manis seperti biskuit krim atau roti kemasan pasti bebas natrium? Berikan alasan dalam 10 detik!",
    validation_note:
      "Jawaban benar: TIDAK. Makanan manis pabrikan tetap mengandung natrium dari pengembang (baking soda/natrium bikarbonat) dan pengawet berbasis natrium.",
    reward_action: "Kamu maju 3 langkah",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-12",
  },
  {
    id: "MSN-13",
    title: "Peregangan Anti-Sedentari",
    category: "kerjasama",
    prompt:
      "Terlalu lama duduk main HP bikin aliran darah melambat! Berdiri bersama minimal 1 pemain lain dan praktikkan peregangan bahu serta kaki selama 15 detik.",
    validation_note:
      "Panduan validasi: Kedua pemain berdiri dan melakukan peregangan dengan benar selama 15 detik penuh.",
    reward_action: "Kamu dan partner maju 2 langkah",
    penalty_action: "Mundur 1 langkah",
    tensipedia_id: "TP-13",
  },
  {
    id: "MSN-14",
    title: "Rancang Menu Kantin DASH",
    category: "kerjasama",
    prompt:
      "Bersama 1 teman pilihanmu, susun 1 paket menu makan siang kantin sekolah yang seimbang (karbohidrat, protein tidak ultra-proses, sayur/buah, dan minuman rendah gula) dalam 20 detik!",
    validation_note:
      "Contoh valid: Nasi + ayam bakar/telur balado tidak terlalu asin + tumis kangkung/capcay + potongan buah pisang/melon + air putih.",
    reward_action: "Kamu dan partner maju 3 langkah",
    penalty_action: "Kamu mundur 2 langkah",
    tensipedia_id: "TP-14",
  },
  {
    id: "MSN-15",
    title: "Pilih Minuman Istirahat",
    category: "tantangan",
    prompt:
      "Adu argumen singkat (15 detik) melawan 1 pemain lain: kenapa membawa tumbler air putih ke sekolah lebih menguntungkan untuk tekanan darah dibanding beli minuman kemasan manis setiap istirahat?",
    validation_note:
      "Poin kunci: Air putih bebas gula tambahan, bebas natrium tersembunyi, dan bebas kafein berlebih, sehingga menjaga berat badan dan tekanan darah tetap stabil.",
    reward_action: "Maju 2 langkah atau bebaskan 1 pion dari rumah",
    penalty_action: "Mundur 1 langkah",
    tensipedia_id: "TP-15",
  },
  {
    id: "MSN-16",
    title: "Tolak Asap dengan Cerdas",
    category: "mandiri",
    prompt:
      "Jelaskan secara singkat bagaimana nikotin pada rokok maupun vape memengaruhi pembuluh darah dan tekanan darah!",
    validation_note:
      "Jawaban benar: Nikotin menyebabkan pembuluh darah menyempit secara langsung, detak jantung meningkat, dan merusak dinding arteri sehingga tekanan darah naik.",
    reward_action: "Maju 3 langkah di papan",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-16",
  },
  {
    id: "MSN-17",
    title: "Tebak Juara Pangan Segar",
    category: "tantangan",
    prompt:
      "Sebutkan 3 pasangan tukar jajanan (1 makanan ultra-proses diganti 1 pangan segar rendah natrium) lebih cepat dari pemain di sebelah kananmu!",
    validation_note:
      "Contoh valid: Sosis kemasan -> telur rebus; keripik gurih -> kacang rebus/buah potong; nugget goreng -> tempe/tahu kukus atau bacem tidak asin; minuman bersoda -> air putih/infused water.",
    reward_action: "Maju 3 langkah di papan",
    penalty_action: "Mundur 2 langkah",
    tensipedia_id: "TP-17",
  },
  {
    id: "MSN-18",
    title: "Audit Label Pangan",
    category: "kerjasama",
    prompt:
      "Bersama 1 teman di meja, sebutkan 3 informasi paling penting yang wajib dicek pertama kali pada tabel Informasi Nilai Gizi di belakang kemasan jajanan!",
    validation_note:
      "Jawaban benar: 1) Takaran saji & jumlah sajian per kemasan, 2) Kandungan Natrium/Garam (mg & % AKG), 3) Kandungan Gula dan Lemak jenuh/trans.",
    reward_action: "Kamu dan partner maju 3 langkah",
    penalty_action: "Kamu mundur 2 langkah",
    tensipedia_id: "TP-18",
  },
];
