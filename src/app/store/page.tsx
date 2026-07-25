import DesktopStore from "@/components/desktop/Store";
import MobileStore from "@/components/mobile/Store";
import styles from "@/components/style/Layout.module.css";

export const metadata = {
  title: "HIMASKOM Store - Merchandise Resmi Teknik Komputer",
  description: "Official merchandise store Himpunan Mahasiswa Teknik Komputer Universitas Diponegoro. Beli PDH, jaket angkatan, kaos, lanyard, dan stiker resmi.",
};

export default function StorePage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopStore />
      </div>
      <div className={styles.mobileContainer}>
        <MobileStore />
      </div>
    </main>
  );
}
