import DesktopFilosofi from "@/components/desktop/Filosofi";
import MobileFilosofi from "@/components/mobile/Filosofi";
import styles from "@/components/style/Layout.module.css";

export const metadata = {
  title: "Filosofi Logo HIMASKOM UNDIP",
  description: "Makna dan filosofi di balik logo Himpunan Mahasiswa Teknik Komputer Universitas Diponegoro.",
};

export default function FilosofiPage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopFilosofi />
      </div>
      <div className={styles.mobileContainer}>
        <MobileFilosofi />
      </div>
    </main>
  );
}
