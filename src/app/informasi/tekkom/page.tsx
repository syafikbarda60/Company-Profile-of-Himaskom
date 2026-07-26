import DesktopInformasiPage from "@/components/desktop/InformasiPage";
import MobileInformasiPage from "@/components/mobile/InformasiPage";
import styles from "@/components/style/Layout.module.css";
import { tekkomArticles } from "@/data/siteData";
import type { Article } from "@/data/siteData";

export const metadata = {
  title: "Info Teknik Komputer (Tekkom) - HIMASKOM UNDIP",
  description: "Informasi seputar pengumuman departemen Teknik Komputer, jadwal ujian, registrasi praktikum, sosialisasi kurikulum, dan event akademik.",
};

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
