/**
 * ============================================================
 * HIMASKOM SITE DATA - CENTRALIZED CONFIGURATION
 * ============================================================
 * 
 * File ini berisi SEMUA data dinamis website HIMASKOM.
 * Untuk mengubah gambar, teks, atau data anggota, cukup edit file ini saja.
 * 
 * CATATAN: Gambar hero di landing page TIDAK termasuk di sini
 *          karena bersifat statis dan jarang berubah.
 * ============================================================
 */

// ── TYPE DEFINITIONS ──────────────────────────────────────────

export interface UpdateCard {
  id: string;
  badge: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  content?: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Article {
  id: string;
  badge: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  type: "Artikel" | "Info_Lomba" | "Prestasi";
  content?: string[];
}

export interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
}

export interface Role {
  title: string;
  desc: string;
  items?: string[];
}

export interface Member {
  name: string;
  role: string;
  avatar: string;
  photo?: string;
}

export interface Division {
  id: string;
  name: string;
  title: string;
  image: string;
  roles: Role[];
  members: Member[];
}

// ── DASHBOARD DATA ────────────────────────────────────────────

export const latestUpdates: UpdateCard[] = [
  {
    id: "u1",
    badge: "ACADEMIC",
    title: "Workshop Internet of Things (IoT) 2024",
    desc: "Mengenal lebih dalam tentang implementasi sensor dan kontrol jarak jauh menggunakan NodeMCU.",
    date: "12 MEI 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/4b10174df7fcbc750eb2099d9ba6d96b67de89fe?width=1128"
  },
  {
    id: "u2",
    badge: "ACADEMIC",
    title: "Workshop Internet of Things (IoT) 2024",
    desc: "Mengenal lebih dalam tentang implementasi sensor dan kontrol jarak jauh menggunakan NodeMCU.",
    date: "12 MEI 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/4b10174df7fcbc750eb2099d9ba6d96b67de89fe?width=1128"
  }
];

export const infoLomba: UpdateCard[] = [
  {
    id: "l1",
    badge: "COMPETITION",
    title: "Gemastik XIX 2026",
    desc: "Persiapkan tim terbaikmu untuk bersaing di ajang divisi pemrograman dan IoT tingkat nasional.",
    date: "24 AGUSTUS 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/7df82e666a7b74495c2b0d36746ef7414bc7cbe3?width=1128"
  },
  {
    id: "l2",
    badge: "COMPETITION",
    title: "Gemastik XIX 2026",
    desc: "Persiapkan tim terbaikmu untuk bersaing di ajang divisi pemrograman dan IoT tingkat nasional.",
    date: "24 AGUSTUS 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/7df82e666a7b74495c2b0d36746ef7414bc7cbe3?width=1128"
  }
];

export const galleryImages: {
  col1: GalleryImage[];
  col2: GalleryImage[];
  col3: GalleryImage[];
} = {
  col1: [
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/4cc5ea980c2d5691be941497b7afd164a06fd989?width=532", alt: "Gallery 1" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/def4ddb710cad17e4d425add92ba4c36035f33a4?width=532", alt: "Gallery 2" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/9ca5bf7de08b104da1c33c4bda34705b2fd947eb?width=532", alt: "Gallery 3" }
  ],
  col2: [
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/d75fba9a33be176813554cfccca0e0fa2224d69c?width=875", alt: "Gallery 4" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/d75fba9a33be176813554cfccca0e0fa2224d69c?width=875", alt: "Gallery 5" }
  ],
  col3: [
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/26ce25a6883912cc45ca2667903c887010ef3755?width=532", alt: "Gallery 6" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/28da21ba7352d97b033e41d680c87ee51105ed53?width=532", alt: "Gallery 7" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/37f962257bf0ae401f9577201f9f60e3def1dff4?width=532", alt: "Gallery 8" }
  ]
};

export const mobileGalleryImages: GalleryImage[] = [
  { src: "https://api.builder.io/api/v1/image/assets/TEMP/4cc5ea980c2d5691be941497b7afd164a06fd989?width=532", alt: "Gallery 1" },
  { src: "https://api.builder.io/api/v1/image/assets/TEMP/def4ddb710cad17e4d425add92ba4c36035f33a4?width=532", alt: "Gallery 2" },
  { src: "https://api.builder.io/api/v1/image/assets/TEMP/d75fba9a33be176813554cfccca0e0fa2224d69c?width=875", alt: "Gallery 3" }
];

export const companyProfileVideo = {
  thumbnail: "https://api.builder.io/api/v1/image/assets/TEMP/049acb280b18e4414da08d88d56c71301f45e978?width=1957",
  alt: "Video Thumbnail"
};

export const podcastData = {
  cover: "https://api.builder.io/api/v1/image/assets/TEMP/0198523cf679b61c923104bb61dcb5a3f40b677a?width=432",
  title: "PIMNAS BLABLABLA",
  subtitle: "Dec 31. COMPCAST (Computer Bla bla bla)"
};

// ── INFORMASI PAGES DATA ──────────────────────────────────────

export const ristekArticles: Article[] = [
  {
    id: "r1",
    badge: "WEB DEV",
    title: "Team webdev berhasil menjuarai kompetisi nasional",
    desc: "Selamat kepada tim developer website profile Himaskom atas pencapaian gemilang menjuarai turnamen tingkat nasional.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896",
    type: "Prestasi"
  },
  {
    id: "r2",
    badge: "ACADEMIC",
    title: "Gemastik XVII",
    desc: "Pagelaran Mahasiswa Nasional Bidang Teknologi Informasi dan Komunikasi Tahun 2026. Persiapkan tim terbaikmu sekarang juga!",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/21ba7e0ebfe4a761c0a0616dcd007f106df3c7e5?width=896",
    type: "Info_Lomba"
  },
  {
    id: "r3",
    badge: "ACADEMIC",
    title: "Workshop Internet of Things (IoT) 2024",
    desc: "Mengenal lebih dalam tentang implementasi sensor dan kontrol jarak jauh menggunakan NodeMCU dan Firebase Realtime Database.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896",
    type: "Artikel"
  },
  {
    id: "r4",
    badge: "WEB DEV",
    title: "Release Website Profile Himaskom V2",
    desc: "Unit Infokom berkolaborasi dengan Bidang Ristek merilis pembaruan besar profile website Himaskom dengan performa dan desain baru.",
    date: "10 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896",
    type: "Artikel"
  },
  {
    id: "r5",
    badge: "ROBOTICS",
    title: "Juara 1 Kontes Robot Indonesia (KRI)",
    desc: "Tim robotik mahasiswa Teknik Komputer sukses menyabet juara umum kategori robot cerdas berkat inovasi sensor visual terbaru.",
    date: "5 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/21ba7e0ebfe4a761c0a0616dcd007f106df3c7e5?width=896",
    type: "Prestasi"
  },
  {
    id: "r6",
    badge: "SOFTWARE",
    title: "Pendaftaran Hackathon National 2026",
    desc: "Info pendaftaran kompetisi coding hackathon terbesar di Indonesia untuk mahasiswa aktif tingkat sarjana dan diploma.",
    date: "2 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896",
    type: "Info_Lomba"
  },
  {
    id: "r7",
    badge: "AI",
    title: "Workshop Machine Learning Intermediate",
    desc: "Pelatihan coding AI Python menggunakan PyTorch bersama pemateri ahli AI dari startup terkemuka di Jakarta secara hybrid.",
    date: "28 April 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896",
    type: "Artikel"
  }
];

export const kesmaArticles: Article[] = [
  {
    id: "k1",
    badge: "MAGANG",
    title: "Pendaftaran KP untuk Pengambilan IRS Ganjil 2026/2027",
    desc: "Berikut pengumuman balancing pembimbing KP untuk pengambilan IRS Ganjil 2026/2027.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/3c6785b44c360c5252ae95353c6dc9308f2cef9f?width=896",
    type: "Artikel"
  },
  {
    id: "k2",
    badge: "BEASISWA",
    title: "Beasiswa Bakti BCA",
    desc: "Program ini ditujukan bagi mahasiswa S1/D4 semester 4 yang ingin mengembangkan diri tidak hanya secara akademik, tetapi juga dalam aspek kepemimpinan dan karakter.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=896",
    type: "Info_Lomba"
  },
  {
    id: "k3",
    badge: "KARIER",
    title: "Danone MT Star",
    desc: "Danone Indonesia kembali membuka program Management Trainee STAR (MT STAR) 2026! Program ini merupakan pengembangan selama 3 tahun yang dirancang untuk mencetak calon pemimpin masa depan di Danone Indonesia.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=896",
    type: "Artikel"
  },
  {
    id: "k4",
    badge: "MAGANG",
    title: "Pendaftaran KP untuk Pengambilan IRS Ganjil 2026/2027",
    desc: "Berikut pengumuman balancing pembimbing KP untuk pengambilan IRS Ganjil 2026/2027.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/3c6785b44c360c5252ae95353c6dc9308f2cef9f?width=896",
    type: "Artikel"
  },
  {
    id: "k5",
    badge: "BEASISWA",
    title: "Beasiswa Bakti BCA",
    desc: "Program ini ditujukan bagi mahasiswa S1/D4 semester 4 yang ingin mengembangkan diri tidak hanya secara akademik, tetapi juga dalam aspek kepemimpinan dan karakter.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=896",
    type: "Info_Lomba"
  },
  {
    id: "k6",
    badge: "KARIER",
    title: "Danone MT Star",
    desc: "Danone Indonesia kembali membuka program Management Trainee STAR (MT STAR) 2026! Program ini merupakan pengembangan selama 3 tahun yang dirancang untuk mencetak calon pemimpin masa depan di Danone Indonesia.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=896",
    type: "Artikel"
  }
];

export const tekkomArticles: Article[] = [
  {
    id: "t1",
    badge: "AKADEMIK",
    title: "Panduan Alur Tugas Akhir Teknik Komputer",
    desc: "Informasi lengkap mengenai alur pengajuan proposal, bimbingan, dan ujian sidang tugas akhir.",
    date: "12 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=896",
    type: "Artikel"
  },
  {
    id: "t2",
    badge: "EVENT",
    title: "Kuliah Umum: Artificial Intelligence in Industry",
    desc: "Sesi kuliah umum bersama pakar industri tentang penerapan AI di sektor manufaktur dan teknologi.",
    date: "10 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/3c6785b44c360c5252ae95353c6dc9308f2cef9f?width=896",
    type: "Artikel"
  },
  {
    id: "t3",
    badge: "INFO",
    title: "Perubahan Kurikulum Teknik Komputer 2026",
    desc: "Departemen merilis kurikulum terbaru dengan penekanan pada embedded systems, AI, dan cybersecurity.",
    date: "8 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896",
    type: "Info_Lomba"
  },
  {
    id: "t4",
    badge: "EXPO",
    title: "CE Expo 2026: Pameran Karya Mahasiswa",
    desc: "Pameran tahunan proyek akhir dan inovasi teknologi buatan mahasiswa Teknik Komputer UNDIP.",
    date: "5 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/21ba7e0ebfe4a761c0a0616dcd007f106df3c7e5?width=896",
    type: "Prestasi"
  },
  {
    id: "t5",
    badge: "AKADEMIK",
    title: "Info Perwalian Semester Ganjil 2026/2027",
    desc: "Jadwal dan tata cara perwalian akademik bagi seluruh mahasiswa aktif departemen Teknik Komputer.",
    date: "1 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896",
    type: "Artikel"
  }
];

// ── STORE DATA ────────────────────────────────────────────────

export const productsData: Product[] = [
  {
    id: "p1",
    name: "Workshirt 02 Think Precise, Build Wise",
    price: "Rp 175.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/0e0ac503129592b8d366c03222d22bace328b917?width=1151"
  },
  {
    id: "p2",
    name: "Official Jacket Himaskom 2026",
    price: "Rp 210.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/58a69466dfb3b890ee9a4990c7490212df88eb44?width=1000"
  },
  {
    id: "p3",
    name: "CE T-Shirt V1 Black",
    price: "Rp 95.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896"
  },
  {
    id: "p4",
    name: "Himaskom Official Lanyard",
    price: "Rp 25.000",
    category: "Accessories",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ee1a265691060938640ad7427218659d57a2cbcc?width=1000"
  },
  {
    id: "p5",
    name: "Sticker Pack Computer Engineer",
    price: "Rp 15.000",
    category: "Merchandise",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896"
  },
  {
    id: "p6",
    name: "Premium Keychain Himaskom",
    price: "Rp 10.000",
    category: "Accessories",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/77b8c66e2c34db314d33923c5e8ef81d6f22c672?width=1000"
  },
  {
    id: "p7",
    name: "Workshirt 02 Think Precise, Build Wise (Alt)",
    price: "Rp 175.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/0e0ac503129592b8d366c03222d22bace328b917?width=1151"
  },
  {
    id: "p8",
    name: "Official Jacket Himaskom 2026 (Alt)",
    price: "Rp 210.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/58a69466dfb3b890ee9a4990c7490212df88eb44?width=1000"
  }
];

// ── DIVISIONS (BIDANG) DATA ───────────────────────────────────

export const divisionsData: Division[] = [
  {
    id: "bph",
    name: "BPH",
    title: "Badan Pengurus Harian",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a6502356117d92b8d9b0565f21f5a34ddf9a0305?width=1720",
    roles: [
      {
        title: "Hokage",
        desc: "Sebutan untuk ketua FST. Bertanggung jawab untuk memimpin dan menjalankan roda organisasi FST 2025 Bersama wakil ketua serta menjalankan fungsi eksternal."
      },
      {
        title: "Bunda",
        desc: "Sebutan untuk wakil ketua FST. Berperan memimpin dan menjalankan roda organisasi FST 2025 Bersama ketua serta menjalankan fungsi internal bersama anggota tim litbang dari setiap bidang."
      },
      {
        title: "Sekretaris",
        desc: "Sekretaris memiliki peran utama dalam mengelola administrasi, komunikasi, dan koordinasi kegiatan di FST. Selain menjalankan tugas administratif, sekretaris juga berperan sebagai penghubung antar pihak, baik internal maupun eksternal FST, memastikan informasi tersampaikan dengan jelas, serta mendukung pengarsipan dokumen secara sistematis dan teratur.",
        items: [
          "1. SOP Kesekretariatan",
          "2. Pengarsipan Dokumen",
          "3. Kalender Proker",
          "4. Database Pengurus",
          "5. Notulensi Rapat",
          "6. Forum Lingkar Sekbend",
          "7. Inventarisasi Properti",
          "8. Pengurusan Sertifikat"
        ]
      },
      {
        title: "Bendahara",
        desc: "Bendahara berkaitan dengan pengelolaan keuangan di FST. Memiliki tanggungjawab dalam pengaturan besar anggaran tiap - tiap proker, pengelolaan keuangan internal dalam bentuk kas dan mengawasi keluar masuknya uang di FST.",
        items: [
          "1. Pendataan Laporan Keuangan",
          "2. Pengadaan Kas Rutin",
          "3. Pembuatan LPJ dan Pencairan",
          "4. Forum Lingkar Bendahara"
        ]
      }
    ],
    members: [
      { name: "Alifio Rayhan", role: "Hokage / Ketua", avatar: "AR", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Fakhri Alamsyah", role: "Bunda / Wakil Ketua", avatar: "FA", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Salsabila Firdaus", role: "Sekretaris I", avatar: "SF" },
      { name: "Nabila Aurelia", role: "Sekretaris II", avatar: "NA" },
      { name: "Farah Adiba", role: "Bendahara I", avatar: "FA" },
      { name: "Rania Amanda", role: "Bendahara II", avatar: "RA" }
    ]
  },
  {
    id: "psdm",
    name: "PSDM",
    title: "Pengembangan Sumber Daya Mahasiswa",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/58a69466dfb3b890ee9a4990c7490212df88eb44?width=1000",
    roles: [
      { title: "Kepala Bidang", desc: "Memimpin bidang PSDM dalam merumuskan dan melaksanakan program kaderisasi, pelatihan, dan pengembangan kompetensi kepengurusan serta mahasiswa Teknik Komputer." },
      { title: "Kaderisasi", desc: "Mengurus alur kaderisasi mahasiswa baru Teknik Komputer, mengawal transisi mahasiswa menjadi warga Teknik Komputer, serta menjaga keberlanjutan regenerasi kepengurusan himpunan.", items: ["1. Alur Kaderisasi Mahasiswa Baru", "2. Monitoring Perkembangan Anggota", "3. LKMM-PD (Latihan Keterampilan Manajemen Mahasiswa)", "4. Upgrading Pengurus Internal"] },
      { title: "Pelatihan & Litbang", desc: "Menyelenggarakan pelatihan soft skill dan hard skill kepemimpinan, riset psikologi perkembangan organisasi, serta melakukan evaluasi berkala terhadap kepengurusan.", items: ["1. Workshop Leadership & Soft Skill", "2. Evaluasi Tengah Tahun (ETT)", "3. Rapat Evaluasi Bulanan Himpunan", "4. Survei Kepuasan dan Kinerja Pengurus"] }
    ],
    members: [
      { name: "Muhammad Zaki", role: "Kepala Bidang PSDM", avatar: "MZ", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Aisyah Rahmawati", role: "Sekretaris Bidang", avatar: "AR" },
      { name: "Daffa Pratama", role: "Staf Ahli PSDM", avatar: "DP" },
      { name: "Tasya Kamila", role: "Staf PSDM", avatar: "TK" },
      { name: "Ahmad Fauzi", role: "Staf PSDM", avatar: "AF" }
    ]
  },
  {
    id: "ristek",
    name: "Ristek",
    title: "Riset dan Teknologi",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ee1a265691060938640ad7427218659d57a2cbcc?width=1000",
    roles: [
      { title: "Kepala Bidang", desc: "Bertanggung jawab memfasilitasi pengembangan riset akademik, kompetisi ilmiah, serta karya inovatif teknologi di kalangan mahasiswa Teknik Komputer." },
      { title: "Riset Akademik", desc: "Mengoordinasikan kegiatan bimbingan belajar menjelang ujian UTS dan UAS, mengelola bank soal, serta mengadakan pendampingan Program Kreativitas Mahasiswa (PKM).", items: ["1. Bimbingan Belajar UTS & UAS", "2. Pengelolaan Drive Bank Soal", "3. Sosialisasi PKM (Program Kreativitas Mahasiswa)", "4. Klinik & Review PKM Terpadu"] },
      { title: "Inovasi Teknologi", desc: "Wadah bagi mahasiswa untuk melakukan eksperimen teknologi, pembuatan project IoT or software, serta mengelola workshop praktis dunia kerja IT.", items: ["1. Himaskom Developer Talk (Dev-Talk)", "2. IoT & Hardware Workshop", "3. Workshop UI/UX & Web Development", "4. Kolaborasi Project Teknologi Himpunan"] }
    ],
    members: [
      { name: "Kevin Sanjaya", role: "Kepala Bidang Ristek", avatar: "KS", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Sarah Wijaya", role: "Sekretaris Bidang", avatar: "SW" },
      { name: "Bryan Adams", role: "Staf Ristek", avatar: "BA" },
      { name: "Jessica Mila", role: "Staf Ristek", avatar: "JM" },
      { name: "Adi Nugroho", role: "Staf Ristek", avatar: "AN" }
    ]
  },
  {
    id: "kesma",
    name: "Kesma",
    title: "Kesejahteraan Mahasiswa",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/77b8c66e2c34db314d33923c5e8ef81d6f22c672?width=1000",
    roles: [
      { title: "Kepala Bidang", desc: "Menjembatani aspirasi mahasiswa dengan birokrasi departemen, mengurus keringanan UKT, beasiswa, serta mengelola bantuan kesejahteraan finansial & akademik." },
      { title: "Advokasi & Aspirasi", desc: "Menerima keluhan, saran, dan kendala seputar perkuliahan dan UKT serta menyampaikannya kepada pihak program studi/departemen demi kenyamanan belajar mengajar.", items: ["1. Kotak Aspirasi Mahasiswa", "2. Pengawalan Banding UKT", "3. Forum Advokasi Akademik", "4. Info Beasiswa Update"] },
      { title: "Kesejahteraan & Sosial", desc: "Mengelola database penerima bantuan, mengorganisasikan aksi sosial kemanusiaan tanggap bencana, serta menjaga ikatan kebersamaan mahasiswa.", items: ["1. Aksi Sosial Tanggap Bencana", "2. Database Beasiswa Mahasiswa", "3. CE Care (Bantuan Sosial Internal)", "4. Informasi Kost & Kebutuhan Kuliah"] }
    ],
    members: [
      { name: "Rangga Dewa", role: "Kepala Bidang Kesma", avatar: "RD", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Putri Lestari", role: "Sekretaris Bidang", avatar: "PL" },
      { name: "Dimas Anggara", role: "Staf Kesma", avatar: "DA" },
      { name: "Siti Rahma", role: "Staf Kesma", avatar: "SR" }
    ]
  },
  {
    id: "mikad",
    name: "Mikad",
    title: "Minat Keilmuan, Olahraga, dan Seni",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/37f962257bf0ae401f9577201f9f60e3def1dff4?width=1000",
    roles: [
      { title: "Kepala Bidang", desc: "Mengembangkan potensi minat bakat, kebugaran jasmani, serta prestasi non-akademis mahasiswa Teknik Komputer di bidang seni, olahraga, dan e-sports." },
      { title: "Divisi Olahraga", desc: "Mewadahi latihan fisik rutin mingguan serta mempersiapkan tim delegasi Teknik Komputer untuk kompetisi olahraga antar departemen/fakultas.", items: ["1. Latihan Rutin (Futsal, Badminton, Basket)", "2. E-sports Internal Tournament", "3. CE Cup (Computer Engineering Cup)", "4. Pengelolaan Inventaris Alat Olahraga"] },
      { title: "Divisi Seni", desc: "Menyelenggarakan kegiatan apresiasi seni, panggung musik, fotografi, dan mendorong kreativitas non-olahraga mahasiswa.", items: ["1. CE Art & Jamming Session", "2. Pameran Fotografi & Desain", "3. CE Band & Paduan Suara", "4. Publikasi Karya Seni Mahasiswa"] }
    ],
    members: [
      { name: "Genta Buana", role: "Kepala Bidang Mikad", avatar: "GB", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Nadya Almira", role: "Sekretaris Bidang", avatar: "NA" },
      { name: "Fajar Sadboy", role: "Staf Mikad", avatar: "FS" },
      { name: "Kevin Julio", role: "Staf Mikad", avatar: "KJ" }
    ]
  },
  {
    id: "hublu",
    name: "Hublu",
    title: "Hubungan Luar",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/58a69466dfb3b890ee9a4990c7490212df88eb44?width=1000",
    roles: [
      { title: "Kepala Bidang", desc: "Membangun jejaring kolaborasi profesional dengan alumni, instansi perusahaan teknologi, serta organisasi/himpunan eksternal universitas." },
      { title: "Hubungan Alumni", desc: "Menyelenggarakan forum diskusi alumni dan menjaga relasi erat dengan Ikatan Alumni Teknik Komputer (IATK) demi alur karir mahasiswa lulusan.", items: ["1. Alumni Talk & Sharing Session", "2. Database Relasi Alumni Terpadu", "3. Forum Temu Alumni Tahunan", "4. Info Lowongan Kerja & Magang Alumni"] },
      { title: "Hubungan Eksternal", desc: "Mengatur kunjungan industri ke perusahaan teknologi, menyelenggarakan studi banding dengan himpunan mahasiswa universitas lain, serta menjalin kerja sama eksternal.", items: ["1. Kunjungan Industri (Company Visit)", "2. Studi Banding Antar Himpunan", "3. Delegasi Rapat Koordinasi Nasional", "4. Pengabdian Masyarakat Kolaboratif"] }
    ],
    members: [
      { name: "Reyhan Malik", role: "Kepala Bidang Hublu", avatar: "RM", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Amanda Manopo", role: "Sekretaris Bidang", avatar: "AM" },
      { name: "Bintang Emon", role: "Staf Hublu", avatar: "BE" },
      { name: "Kiky Saputri", role: "Staf Hublu", avatar: "KS" }
    ]
  },
  {
    id: "infokom",
    name: "InfoKom",
    title: "Informasi dan Komunikasi",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ee1a265691060938640ad7427218659d57a2cbcc?width=1000",
    roles: [
      { title: "Kepala Unit", desc: "Mengelola media komunikasi resmi, publikasi media sosial, editing visual, serta dokumentasi seluruh kegiatan HIMASKOM." },
      { title: "Hubungan Masyarakat", desc: "Mengatur siaran pers berita resmi, poster kegiatan, serta menjaga citra dan branding publik yang baik bagi himpunan Teknik Komputer.", items: ["1. Pengelolaan Instagram & TikTok Resmi", "2. Penyusunan Press Release Bulanan", "3. Poster Ucapan Hari Besar & Apresiasi", "4. Penyebaran Informasi Departemen"] },
      { title: "Multimedia & Web", desc: "Membuat desain grafis publikasi, dokumentasi foto/video kegiatan, editing media, serta pengembangan dan pengelolaan website profil HIMASKOM.", items: ["1. Desain Feed Instagram Kreatif", "2. Editing Aftermovie & Konten Video", "3. Dokumentasi Visual Event Himpunan", "4. Pengelolaan & Pembaruan Web Himaskom"] }
    ],
    members: [
      { name: "Arya Saloka", role: "Kepala Unit InfoKom", avatar: "AS", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Glenca Chysara", role: "Sekretaris Unit", avatar: "GC" },
      { name: "Rizky Billar", role: "Staf InfoKom", avatar: "RB" },
      { name: "Raffi Ahmad", role: "Staf InfoKom", avatar: "RA" }
    ]
  },
  {
    id: "ekobis",
    name: "EkoBis",
    title: "Ekonomi dan Bisnis",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/77b8c66e2c34db314d33923c5e8ef81d6f22c672?width=1000",
    roles: [
      { title: "Kepala Unit", desc: "Menumbuhkan jiwa kewirausahaan pengurus dan mengelola unit usaha mandiri guna menunjang kemandirian finansial organisasi HIMASKOM." },
      { title: "Himaskom Store", desc: "Mengembangkan produk merchandise resmi Teknik Komputer, mengelola pemesanan Jaket Angkatan, Jas PDH, serta melakukan pemasaran ritel.", items: ["1. Pembuatan & Distribusi Jaket Angkatan", "2. Penjualan Kemeja PDH Resmi", "3. Produksi Merchandise (Keychain, Stiker, Kaos)", "4. Pengelolaan Store Online & Offline"] },
      { title: "Kemitraan Bisnis", desc: "Mencari peluang kemitraan komersial, media partner berbayar, sponsor eksternal untuk kegiatan event besar, serta memberikan pelatihan kewirausahaan.", items: ["1. Pengadaan Sponsorship Event Besar", "2. Kerja Sama Media Partner Komersial", "3. Seminar & Workshop Kewirausahaan", "4. Program Garage Sale Himpunan"] }
    ],
    members: [
      { name: "Atta Halilintar", role: "Kepala Unit EkoBis", avatar: "AH", photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" },
      { name: "Aurel Hermansyah", role: "Sekretaris Unit", avatar: "AH" },
      { name: "Thariq Halilintar", role: "Staf EkoBis", avatar: "TH" },
      { name: "Gen Halilintar", role: "Staf EkoBis", avatar: "GH" }
    ]
  }
];

// ── ARTICLE DETAIL HELPERS ────────────────────────────────────

export interface LombaDetails {
  tema: string;
  biaya: string;
  deadline: string;
  kategori: string;
  sistem: string;
  tingkat: string;
  penyelenggara: string;
  contactPerson: string;
  linkDaftar?: string;
  linkGuidebook?: string;
}

export interface ArticleDetail {
  id: string;
  badge: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  content: string[];
  backUrl: string;
  backLabel: string;
  isLomba?: boolean;
  lombaDetails?: LombaDetails;
}

export function getAllArticleIds(): string[] {
  const ids: string[] = [];
  latestUpdates.forEach(u => ids.push(u.id));
  infoLomba.forEach(l => ids.push(l.id));
  ristekArticles.forEach(r => ids.push(r.id));
  kesmaArticles.forEach(k => ids.push(k.id));
  tekkomArticles.forEach(t => ids.push(t.id));
  return ids;
}

export function getArticleById(id: string): ArticleDetail | null {
  const defaultContent = (title: string, desc: string) => [
    `${desc} Kegiatan ini menjadi momentum penting bagi HIMASKOM Universitas Diponegoro dalam melakukan penguatan keilmuan, evaluasi, serta kolaborasi antar mahasiswa Teknik Komputer agar semakin profesional, adaptif, dan berdaya saing di masa depan.`,
    `Dalam pelaksanaan kegiatan "${title}", seluruh panitia dan peserta menunjukkan antusiasme yang tinggi sejak awal pendaftaran hingga sesi utama berlangsung. Rangkaian acara diisi dengan pemaparan materi dari narasumber ahli, diskusi interaktif, serta studi kasus yang relevan dengan perkembangan teknologi masa kini. Hal ini sejalan dengan visi kabinet Eskalasi Karya untuk senantiasa menghadirkan program-program berdampak nyata bagi seluruh warga teknik komputer.`,
    `Selain sebagai sarana peningkatan kapasitas hardskill maupun softskill, forum ini juga menjadi wadah mempererat ikatan kebersamaan antar angkatan di lingkungan Departemen Teknik Komputer UNDIP. Melalui sinergi yang terbangun, diharapkan mahasiswa mampu mengimplementasikan wawasan yang diperoleh baik di dalam perkuliahan maupun dalam dunia profesional industri teknologi dan masyarakat luas.`,
    `Puncak kegiatan ditutup dengan sesi apresiasi, dokumentasi bersama, serta penyampaian rencana tindak lanjut dari bidang terkait. HIMASKOM UNDIP berkomitmen untuk terus konsisten menjaga kualitas pelaksanaan program kerja serta membuka peluang kolaborasi seluas-luasnya demi terwujudnya mahasiswa Teknik Komputer yang inovatif dan unggul.`
  ];

  const getLombaInfo = (item: any, date: string): { isLomba: boolean; lombaDetails?: LombaDetails } => {
    const isLomba = item.type === "Info_Lomba" || item.id === "l1" || item.id === "l2" || (item.badge && item.badge.toUpperCase().includes("LOMBA"));
    if (!isLomba) return { isLomba: false };

    if (item.lombaDetails) {
      return { isLomba: true, lombaDetails: item.lombaDetails };
    }

    if (item.id === "l1" || item.title.toLowerCase().includes("gemastik")) {
      return {
        isLomba: true,
        lombaDetails: {
          tema: "UI/UX & Software Development",
          biaya: "Rp 35.000",
          deadline: "15 Juli 2026",
          kategori: "Software",
          sistem: "Online",
          tingkat: "Nasional",
          penyelenggara: "Presidens / Puspresnas",
          contactPerson: "+62 858 0216 8956 (Kesma)",
          linkDaftar: "#",
          linkGuidebook: "#"
        }
      };
    }

    return {
      isLomba: true,
      lombaDetails: {
        tema: "Inovasi Teknologi & AI",
        biaya: "Gratis (Free Registration)",
        deadline: date || "30 Agustus 2026",
        kategori: "Software & Hardware",
        sistem: "Online / Hybrid",
        tingkat: "Nasional",
        penyelenggara: "HIMASKOM UNDIP x Mitra",
        contactPerson: "+62 812 3456 7890 (Ristek)",
        linkDaftar: "#",
        linkGuidebook: "#"
      }
    };
  };

  for (const u of latestUpdates) {
    if (u.id === id) {
      return {
        ...u,
        content: u.content || defaultContent(u.title, u.desc),
        backUrl: "/",
        backLabel: "BACK_TO_DASHBOARD",
        ...getLombaInfo(u, u.date)
      };
    }
  }
  for (const l of infoLomba) {
    if (l.id === id) {
      return {
        ...l,
        content: l.content || defaultContent(l.title, l.desc),
        backUrl: "/",
        backLabel: "BACK_TO_DASHBOARD",
        ...getLombaInfo(l, l.date)
      };
    }
  }
  for (const r of ristekArticles) {
    if (r.id === id) {
      return {
        ...r,
        content: r.content || defaultContent(r.title, r.desc),
        backUrl: "/informasi/ristek",
        backLabel: "BACK_TO_INFO_RISTEK",
        ...getLombaInfo(r, r.date)
      };
    }
  }
  for (const k of kesmaArticles) {
    if (k.id === id) {
      return {
        ...k,
        content: k.content || defaultContent(k.title, k.desc),
        backUrl: "/informasi/kesma",
        backLabel: "BACK_TO_INFO_KESMA",
        ...getLombaInfo(k, k.date)
      };
    }
  }
  for (const t of tekkomArticles) {
    if (t.id === id) {
      return {
        ...t,
        content: t.content || defaultContent(t.title, t.desc),
        backUrl: "/informasi/tekkom",
        backLabel: "BACK_TO_INFO_TEKKOM",
        ...getLombaInfo(t, t.date)
      };
    }
  }
  return null;
}

