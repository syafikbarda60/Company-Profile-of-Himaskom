import DesktopInformasiPage from "@/components/desktop/InformasiPage";
import MobileInformasiPage from "@/components/mobile/InformasiPage";
import styles from "@/components/style/Layout.module.css";
import { kesmaArticles } from "@/data/siteData";
import type { Article } from "@/data/siteData";

export const metadata = {
  title: "Info Kesejahteraan Mahasiswa (Kesma) - HIMASKOM UNDIP",
  description: "Informasi seputar beasiswa BCA, pendaftaran kerja praktek (KP), lowongan magang, lowongan karir MT Danone, dan kesejahteraan mahasiswa Teknik Komputer.",
};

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
