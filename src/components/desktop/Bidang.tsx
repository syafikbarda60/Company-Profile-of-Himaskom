"use client";

import { useState } from "react";
import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import styles from "../style/desktop/Bidang.module.css";

interface Role {
  title: string;
  desc: string;
  items?: string[];
}

interface Member {
  name: string;
  role: string;
  avatar: string;
  photo?: string;
}

interface Division {
  id: string;
  name: string;
  title: string;
  image: string;
  roles: Role[];
  members: Member[];
}

const divisionsData: Division[] = [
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
      { 
        name: "Alifio Rayhan", 
        role: "Hokage / Ketua", 
        avatar: "AR",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
      { 
        name: "Fakhri Alamsyah", 
        role: "Bunda / Wakil Ketua", 
        avatar: "FA",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Bidang",
        desc: "Memimpin bidang PSDM dalam merumuskan dan melaksanakan program kaderisasi, pelatihan, dan pengembangan kompetensi kepengurusan serta mahasiswa Teknik Komputer."
      },
      {
        title: "Kaderisasi",
        desc: "Mengurus alur kaderisasi mahasiswa baru Teknik Komputer, mengawal transisi mahasiswa menjadi warga Teknik Komputer, serta menjaga keberlanjutan regenerasi kepengurusan himpunan.",
        items: [
          "1. Alur Kaderisasi Mahasiswa Baru",
          "2. Monitoring Perkembangan Anggota",
          "3. LKMM-PD (Latihan Keterampilan Manajemen Mahasiswa)",
          "4. Upgrading Pengurus Internal"
        ]
      },
      {
        title: "Pelatihan & Litbang",
        desc: "Menyelenggarakan pelatihan soft skill dan hard skill kepemimpinan, riset psikologi perkembangan organisasi, serta melakukan evaluasi berkala terhadap kepengurusan.",
        items: [
          "1. Workshop Leadership & Soft Skill",
          "2. Evaluasi Tengah Tahun (ETT)",
          "3. Rapat Evaluasi Bulanan Himpunan",
          "4. Survei Kepuasan dan Kinerja Pengurus"
        ]
      }
    ],
    members: [
      { 
        name: "Muhammad Zaki", 
        role: "Kepala Bidang PSDM", 
        avatar: "MZ",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Bidang",
        desc: "Bertanggung jawab memfasilitasi pengembangan riset akademik, kompetisi ilmiah, serta karya inovatif teknologi di kalangan mahasiswa Teknik Komputer."
      },
      {
        title: "Riset Akademik",
        desc: "Mengoordinasikan kegiatan bimbingan belajar menjelang ujian UTS dan UAS, mengelola bank soal, serta mengadakan pendampingan Program Kreativitas Mahasiswa (PKM).",
        items: [
          "1. Bimbingan Belajar UTS & UAS",
          "2. Pengelolaan Drive Bank Soal",
          "3. Sosialisasi PKM (Program Kreativitas Mahasiswa)",
          "4. Klinik & Review PKM Terpadu"
        ]
      },
      {
        title: "Inovasi Teknologi",
        desc: "Wadah bagi mahasiswa untuk melakukan eksperimen teknologi, pembuatan project IoT or software, serta mengelola workshop praktis dunia kerja IT.",
        items: [
          "1. Himaskom Developer Talk (Dev-Talk)",
          "2. IoT & Hardware Workshop",
          "3. Workshop UI/UX & Web Development",
          "4. Kolaborasi Project Teknologi Himpunan"
        ]
      }
    ],
    members: [
      { 
        name: "Kevin Sanjaya", 
        role: "Kepala Bidang Ristek", 
        avatar: "KS",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Bidang",
        desc: "Menjembatani aspirasi mahasiswa dengan birokrasi departemen, mengurus keringanan UKT, beasiswa, serta mengelola bantuan kesejahteraan finansial & akademik."
      },
      {
        title: "Advokasi & Aspirasi",
        desc: "Menerima keluhan, saran, dan kendala seputar perkuliahan dan UKT serta menyampaikannya kepada pihak program studi/departemen demi kenyamanan belajar mengajar.",
        items: [
          "1. Kotak Aspirasi Mahasiswa",
          "2. Pengawalan Banding UKT",
          "3. Forum Advokasi Akademik",
          "4. Info Beasiswa Update"
        ]
      },
      {
        title: "Kesejahteraan & Sosial",
        desc: "Mengelola database penerima bantuan, mengorganisasikan aksi sosial kemanusiaan tanggap bencana, serta menjaga ikatan kebersamaan mahasiswa.",
        items: [
          "1. Aksi Sosial Tanggap Bencana",
          "2. Database Beasiswa Mahasiswa",
          "3. CE Care (Bantuan Sosial Internal)",
          "4. Informasi Kost & Kebutuhan Kuliah"
        ]
      }
    ],
    members: [
      { 
        name: "Rangga Dewa", 
        role: "Kepala Bidang Kesma", 
        avatar: "RD",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Bidang",
        desc: "Mengembangkan potensi minat bakat, kebugaran jasmani, serta prestasi non-akademis mahasiswa Teknik Komputer di bidang seni, olahraga, dan e-sports."
      },
      {
        title: "Divisi Olahraga",
        desc: "Mewadahi latihan fisik rutin mingguan serta mempersiapkan tim delegasi Teknik Komputer untuk kompetisi olahraga antar departemen/fakultas.",
        items: [
          "1. Latihan Rutin (Futsal, Badminton, Basket)",
          "2. E-sports Internal Tournament",
          "3. CE Cup (Computer Engineering Cup)",
          "4. Pengelolaan Inventaris Alat Olahraga"
        ]
      },
      {
        title: "Divisi Seni",
        desc: "Menyelenggarakan kegiatan apresiasi seni, panggung musik, fotografi, dan mendorong kreativitas non-olahraga mahasiswa.",
        items: [
          "1. CE Art & Jamming Session",
          "2. Pameran Fotografi & Desain",
          "3. CE Band & Paduan Suara",
          "4. Publikasi Karya Seni Mahasiswa"
        ]
      }
    ],
    members: [
      { 
        name: "Genta Buana", 
        role: "Kepala Bidang Mikad", 
        avatar: "GB",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Bidang",
        desc: "Membangun jejaring kolaborasi profesional dengan alumni, instansi perusahaan teknologi, serta organisasi/himpunan eksternal universitas."
      },
      {
        title: "Hubungan Alumni",
        desc: "Menyelenggarakan forum diskusi alumni dan menjaga relasi erat dengan Ikatan Alumni Teknik Komputer (IATK) demi alur karir mahasiswa lulusan.",
        items: [
          "1. Alumni Talk & Sharing Session",
          "2. Database Relasi Alumni Terpadu",
          "3. Forum Temu Alumni Tahunan",
          "4. Info Lowongan Kerja & Magang Alumni"
        ]
      },
      {
        title: "Hubungan Eksternal",
        desc: "Mengatur kunjungan industri ke perusahaan teknologi, menyelenggarakan studi banding dengan himpunan mahasiswa universitas lain, serta menjalin kerja sama eksternal.",
        items: [
          "1. Kunjungan Industri (Company Visit)",
          "2. Studi Banding Antar Himpunan",
          "3. Delegasi Rapat Koordinasi Nasional",
          "4. Pengabdian Masyarakat Kolaboratif"
        ]
      }
    ],
    members: [
      { 
        name: "Reyhan Malik", 
        role: "Kepala Bidang Hublu", 
        avatar: "RM",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Unit",
        desc: "Mengelola media komunikasi resmi, publikasi media sosial, editing visual, serta dokumentasi seluruh kegiatan HIMASKOM."
      },
      {
        title: "Hubungan Masyarakat",
        desc: "Mengatur siaran pers berita resmi, poster kegiatan, serta menjaga citra dan branding publik yang baik bagi himpunan Teknik Komputer.",
        items: [
          "1. Pengelolaan Instagram & TikTok Resmi",
          "2. Penyusunan Press Release Bulanan",
          "3. Poster Ucapan Hari Besar & Apresiasi",
          "4. Penyebaran Informasi Departemen"
        ]
      },
      {
        title: "Multimedia & Web",
        desc: "Membuat desain grafis publikasi, dokumentasi foto/video kegiatan, editing media, serta pengembangan dan pengelolaan website profil HIMASKOM.",
        items: [
          "1. Desain Feed Instagram Kreatif",
          "2. Editing Aftermovie & Konten Video",
          "3. Dokumentasi Visual Event Himpunan",
          "4. Pengelolaan & Pembaruan Web Himaskom"
        ]
      }
    ],
    members: [
      { 
        name: "Arya Saloka", 
        role: "Kepala Unit InfoKom", 
        avatar: "AS",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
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
      {
        title: "Kepala Unit",
        desc: "Menumbuhkan jiwa kewirausahaan pengurus dan mengelola unit usaha mandiri guna menunjang kemandirian finansial organisasi HIMASKOM."
      },
      {
        title: "Himaskom Store",
        desc: "Mengembangkan produk merchandise resmi Teknik Komputer, mengelola pemesanan Jaket Angkatan, Jas PDH, serta melakukan pemasaran ritel.",
        items: [
          "1. Pembuatan & Distribusi Jaket Angkatan",
          "2. Penjualan Kemeja PDH Resmi",
          "3. Produksi Merchandise (Keychain, Stiker, Kaos)",
          "4. Pengelolaan Store Online & Offline"
        ]
      },
      {
        title: "Kemitraan Bisnis",
        desc: "Mencari peluang kemitraan komersial, media partner berbayar, sponsor eksternal untuk kegiatan event besar, serta memberikan pelatihan kewirausahaan.",
        items: [
          "1. Pengadaan Sponsorship Event Besar",
          "2. Kerja Sama Media Partner Komersial",
          "3. Seminar & Workshop Kewirausahaan",
          "4. Program Garage Sale Himpunan"
        ]
      }
    ],
    members: [
      { 
        name: "Atta Halilintar", 
        role: "Kepala Unit EkoBis", 
        avatar: "AH",
        photo: "https://api.builder.io/api/v1/image/assets/TEMP/b25b5cdc20b372dcce76fa36d05a549ebf29aa4d?width=762" 
      },
      { name: "Aurel Hermansyah", role: "Sekretaris Unit", avatar: "AH" },
      { name: "Thariq Halilintar", role: "Staf EkoBis", avatar: "TH" },
      { name: "Gen Halilintar", role: "Staf EkoBis", avatar: "GH" }
    ]
  }
];

export default function DesktopBidang() {
  const [selectedDiv, setSelectedDiv] = useState<Division>(divisionsData[0]);
  const [activeTab, setActiveTab] = useState<"deskripsi" | "anggota">("deskripsi");

  return (
    <div className={styles.bidangPage}>
      <DesktopHeader />

      {/* Watermark Background */}
      <div className={styles.watermarkContainer}>
        <div className={styles.watermarkE}>E</div>
        <div className={styles.watermarkSkalasi}>skalasi</div>
        <div className={styles.watermarkK}>K</div>
        <div className={styles.watermarkArya}>arya</div>
      </div>

      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>{selectedDiv.title}</h1>
        </div>

        {/* Division Selector Pills */}
        <div className={styles.divisionSelector}>
          {divisionsData.map((div) => (
            <button
              key={div.id}
              className={`${styles.selectorButton} ${selectedDiv.id === div.id ? styles.selectorActive : styles.selectorInactive}`}
              onClick={() => {
                setSelectedDiv(div);
                setActiveTab("deskripsi"); // Reset to description on switch
              }}
            >
              {div.name}
            </button>
          ))}
        </div>

        {/* Tab Switcher */}
        <div className={styles.tabSwitcher}>
          <button 
            className={`${styles.tabButton} ${activeTab === "deskripsi" ? styles.tabActive : styles.tabInactive}`}
            onClick={() => setActiveTab("deskripsi")}
          >
            Deskripsi
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === "anggota" ? styles.tabActive : styles.tabInactive}`}
            onClick={() => setActiveTab("anggota")}
          >
            Anggota
          </button>
        </div>

        {activeTab === "deskripsi" ? (
          <>
            {/* Image Section */}
            <div className={styles.imageSection}>
              <div className={styles.mainImageWrapper}>
                <img 
                  className={styles.mainImage}
                  src={selectedDiv.image}
                  alt={selectedDiv.title}
                />
              </div>
            </div>

            {/* Description Text Section */}
            <div className={styles.textContainer}>
              {selectedDiv.roles.map((role, idx) => (
                <div key={`${role.title}-${idx}`} className={styles.roleSection}>
                  <h3 className={styles.roleTitle}>{role.title}</h3>
                  <p className={styles.roleDesc}>{role.desc}</p>
                  {role.items && (
                    <ul className={styles.roleList}>
                      {role.items.map((item, index) => (
                        <li key={index} className={styles.roleListItem}>
                          <span className={styles.listBullet} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Members list - Figma Pop-out Card Layout */
          <div className={styles.membersGrid}>
            {selectedDiv.members.map((member, idx) => (
              <div key={`${member.name}-${idx}`} className={styles.cardContainer}>
                {/* Background card with gradient & watermark */}
                <div className={styles.memberCardBg}>
                  <div className={styles.cardWatermark}>
                    <span className={styles.cardWatermarkText}>Eskalasi Karya</span>
                  </div>
                  <div className={styles.cardFadeOverlay} />
                </div>

                {/* Profile Photo (Pop-out 3D Effect) or Fallback Initials Avatar */}
                {member.photo ? (
                  <div className={styles.memberPhotoWrapper}>
                    <img 
                      src={member.photo} 
                      alt={member.name} 
                      className={styles.memberPhoto} 
                    />
                  </div>
                ) : (
                  <div className={styles.memberAvatarFallback}>{member.avatar}</div>
                )}

                {/* Profile Info (Centered at bottom) */}
                <div className={styles.memberInfoBlock}>
                  <h4 className={styles.memberName}>{member.name}</h4>
                  <span className={styles.memberRole}>{member.role.replace(/ \/ /g, "_").replace(/ /g, "_").toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <DesktopFooter />
    </div>
  );
}
