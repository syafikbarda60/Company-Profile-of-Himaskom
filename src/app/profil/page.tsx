import DesktopProfil from "@/components/desktop/Profil";
import MobileProfil from "@/components/mobile/Profil";
import styles from "@/components/style/Layout.module.css";

export default function ProfilPage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopProfil />
      </div>
      <div className={styles.mobileContainer}>
        <MobileProfil />
      </div>
    </main>
  );
}
