import DesktopInformasiPage, { Article } from "@/components/desktop/InformasiPage";
import MobileInformasiPage from "@/components/mobile/InformasiPage";
import styles from "@/components/style/Layout.module.css";

export const metadata = {
  title: "Info Teknik Komputer (Tekkom) - HIMASKOM UNDIP",
  description: "Informasi seputar pengumuman departemen Teknik Komputer, jadwal ujian, registrasi praktikum, sosialisasi kurikulum, dan event akademik.",
};

const tekkomArticles: Article[] = [
  {
    id: "t1",
    badge: "AKADEMIK",
    title: "Seminar Proposal & Alur Pendaftaran Tugas Akhir",
    desc: "Panduan lengkap alur pendaftaran, persyaratan berkas, dan tenggat waktu pengusulan seminar proposal serta sidang TA.",
    date: "13 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ee1a265691060938640ad7427218659d57a2cbcc?width=1000",
    type: "Artikel"
  },
  {
    id: "t2",
    badge: "KAMPUS",
    title: "Kuliah Umum Tren Generative AI di Dunia Industri",
    desc: "Kuliah tamu menghadirkan pemateri Tech Expert dari startup terkemuka untuk membahas implementasi praktis model AI.",
    date: "11 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896",
    type: "Artikel"
  },
  {
    id: "t3",
    badge: "KURIKULUM",
    title: "Sosialisasi Mata Kuliah Pilihan Kurikulum Baru",
    desc: "Penjelasan konsentrasi mata kuliah pilihan baru mencakup Cloud Computing, IoT, Cyber Security, dan Embedded System.",
    date: "8 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896",
    type: "Artikel"
  },
  {
    id: "t4",
    badge: "EVENT",
    title: "Pendaftaran CE Expo & Graduation Day 2026",
    desc: "Pameran karya tugas akhir mahasiswa terbaik serta perayaan kelulusan wisuda dan silaturahmi alumni Teknik Komputer.",
    date: "5 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ee1a265691060938640ad7427218659d57a2cbcc?width=1000",
    type: "Prestasi"
  },
  {
    id: "t5",
    badge: "KAMPUS",
    title: "Pelaksanaan Visitasi Akreditasi Internasional IABEE",
    desc: "Persiapan visitasi lapangan oleh asesor akreditasi internasional IABEE untuk sertifikasi kompetensi global program studi.",
    date: "2 Mei 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896",
    type: "Prestasi"
  },
  {
    id: "t6",
    badge: "LOMBA",
    title: "Pemenang CE Creative Design Challenge 2026",
    desc: "Pengumuman pemenang kompetisi desain poster kreatif, UI/UX, dan branding logo antar mahasiswa aktif Teknik Komputer.",
    date: "30 April 2026",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896",
    type: "Prestasi"
  }
];

export default function TekkomInfoPage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopInformasiPage 
          category="tekkom" 
          subtitle="Teknik Komputer" 
          articles={tekkomArticles} 
        />
      </div>
      <div className={styles.mobileContainer}>
        <MobileInformasiPage 
          category="tekkom" 
          subtitle="Teknik Komputer" 
          articles={tekkomArticles} 
        />
      </div>
    </main>
  );
}
