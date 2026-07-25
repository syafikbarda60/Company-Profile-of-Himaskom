import DesktopInformasiPage, { Article } from "@/components/desktop/InformasiPage";
import MobileInformasiPage from "@/components/mobile/InformasiPage";
import styles from "@/components/style/Layout.module.css";

export const metadata = {
  title: "Info Riset dan Teknologi (Ristek) - HIMASKOM UNDIP",
  description: "Informasi seputar kompetisi teknologi, pelatihan coding, workshop IoT, prestasi akademik, dan artikel keilmuan Teknik Komputer.",
};

const ristekArticles: Article[] = [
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

export default function RistekInfoPage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopInformasiPage 
          category="ristek" 
          subtitle="Riset dan Teknologi" 
          articles={ristekArticles} 
        />
      </div>
      <div className={styles.mobileContainer}>
        <MobileInformasiPage 
          category="ristek" 
          subtitle="Riset dan Teknologi" 
          articles={ristekArticles} 
        />
      </div>
    </main>
  );
}
