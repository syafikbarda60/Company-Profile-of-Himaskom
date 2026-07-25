import DesktopBidang from "@/components/desktop/Bidang";
import MobileBidang from "@/components/mobile/Bidang";
import styles from "@/components/style/Layout.module.css";

export const metadata = {
  title: "Deskripsi Bidang & Unit - HIMASKOM UNDIP",
  description: "Daftar, deskripsi tugas, divisi, dan anggota bidang serta unit kerja Himpunan Mahasiswa Teknik Komputer Universitas Diponegoro.",
};

export default function BidangPage() {
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopBidang />
      </div>
      <div className={styles.mobileContainer}>
        <MobileBidang />
      </div>
    </main>
  );
}
