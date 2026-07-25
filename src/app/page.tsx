import DesktopDashboard from "@/components/desktop/Dashboard";
import MobileDashboard from "@/components/mobile/Dashboard";
import styles from "@/components/style/Layout.module.css";

export default function Home() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopDashboard />
      </div>
      <div className={styles.mobileContainer}>
        <MobileDashboard />
      </div>
    </main>
  );
}
