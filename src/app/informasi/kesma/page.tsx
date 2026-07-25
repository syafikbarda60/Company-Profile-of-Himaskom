import DesktopInformasiPage, { Article } from "@/components/desktop/InformasiPage";
import MobileInformasiPage from "@/components/mobile/InformasiPage";
import styles from "@/components/style/Layout.module.css";

export const metadata = {
  title: "Info Kesejahteraan Mahasiswa (Kesma) - HIMASKOM UNDIP",
  description: "Informasi seputar beasiswa BCA, pendaftaran kerja praktek (KP), lowongan magang, lowongan karir MT Danone, dan kesejahteraan mahasiswa Teknik Komputer.",
};

const kesmaArticles: Article[] = [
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

export default function KesmaInfoPage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopInformasiPage 
          category="kesma" 
          subtitle="Kesejahteraan Mahasiswa" 
          articles={kesmaArticles} 
        />
      </div>
      <div className={styles.mobileContainer}>
        <MobileInformasiPage 
          category="kesma" 
          subtitle="Kesejahteraan Mahasiswa" 
          articles={kesmaArticles} 
        />
      </div>
    </main>
  );
}
