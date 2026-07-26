import DesktopInformasiPage from "@/components/desktop/InformasiPage";
import MobileInformasiPage from "@/components/mobile/InformasiPage";
import styles from "@/components/style/Layout.module.css";
import { ristekArticles } from "@/data/siteData";
import type { Article } from "@/data/siteData";

export const metadata = {
  title: "Info Riset dan Teknologi (Ristek) - HIMASKOM UNDIP",
  description: "Informasi seputar kompetisi teknologi, pelatihan coding, workshop IoT, prestasi akademik, dan artikel keilmuan Teknik Komputer.",
};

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
