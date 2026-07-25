"use client";

import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import styles from "../style/desktop/Filosofi.module.css";

export default function DesktopFilosofi() {
  return (
    <div className={styles.filosofiPage}>
      <DesktopHeader />
      
      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Filosofi Logo</h1>
        </div>

        <div className={styles.gridContainer}>
          {/* Row 1, Col 1: Tiga Bintang */}
          <div className={`${styles.philosophyItemLeft} ${styles.row1}`}>
            <div className={styles.itemTextLeft}>
              <h3 className={styles.itemTitleLeft}>Tiga Bintang</h3>
              <p className={styles.itemDescLeft}>
                Tiga Bintang melambangkan tiga nilai utama HIMASKOM Undip 2026, yaitu Kolaboratif, Adaptif, dan Keberlanjutan.
              </p>
            </div>
            <div className={styles.iconWrapper}>
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/a5ba88d054fe96205a491afea5d63f14243be68e?width=128" 
                alt="Star Icon" 
                className={styles.iconImg} 
              />
            </div>
          </div>

          {/* Row 1-2, Col 2: Central Logo Circle (Spans both rows) */}
          <div className={styles.middleColumn}>
            <div className={styles.logoCircleGlow}>
              <img 
                src="/img/Asset 5 1 (1).png" 
                alt="Logo Himaskom" 
                className={styles.mainLogoImg} 
              />
            </div>
          </div>

          {/* Row 1, Col 3: Setengah Lingkaran */}
          <div className={`${styles.philosophyItemRight} ${styles.row1}`}>
            <div className={styles.iconWrapper}>
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/c503119a4314cef16e8d29f3fdaf46c0b0e1510c?width=128" 
                alt="Phoenix Icon" 
                className={styles.iconImg} 
              />
            </div>
            <div className={styles.itemTextRight}>
              <h3 className={styles.itemTitleRight}>Setengah Lingkaran</h3>
              <p className={styles.itemDescRight}>
                Lengkungan helai berbentuk seperti wadah, pada HIMASKOM 2026 diharapkan untuk menjalankan dan menjaga konsistensi untuk mewadahi kebutuhan Teknik Komputer. Serta dapat menjadi wadah pengembangan kepada pengurus himpunan menjadi karakter yang lebih baik.
              </p>
            </div>
          </div>

          {/* Row 2, Col 1: Kepala Mengarah Ke Atas */}
          <div className={`${styles.philosophyItemLeft} ${styles.row2}`}>
            <div className={styles.itemTextLeft}>
              <h3 className={styles.itemTitleLeft}>Kepala Mengarah Ke Atas</h3>
              <p className={styles.itemDescLeft}>
                Kepala yang mengarah ke atas merepresentasikan orientasi progresif, menegaskan bahwa HIMASKOM 2026 senantiasa bergerak maju dan tidak berhenti dalam proses perkembangan. Arah tersebut mencerminkan semangat untuk terus beradaptasi, serta mencapai tujuan yang lebih tinggi secara berkelanjutan.
              </p>
            </div>
            <div className={styles.iconWrapper}>
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/a5ba88d054fe96205a491afea5d63f14243be68e?width=128" 
                alt="Star Icon" 
                className={styles.iconImg} 
              />
            </div>
          </div>

          {/* Row 2, Col 3: 8 Helai Sayap */}
          <div className={`${styles.philosophyItemRight} ${styles.row2}`}>
            <div className={styles.iconWrapper}>
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/c503119a4314cef16e8d29f3fdaf46c0b0e1510c?width=128" 
                alt="Phoenix Icon" 
                className={styles.iconImg} 
              />
            </div>
            <div className={styles.itemTextRight}>
              <h3 className={styles.itemTitleRight}>8 Helai Sayap</h3>
              <p className={styles.itemDescRight}>
                Delapan helai pada sayap merepresentasikan enam bidang dan dua unit dalam struktur HIMASKOM. Setiap Ujung helai yang mengarah ke atas melambangkan budaya progresif sebagai dorongan untuk terus bertumbuh dan berkembang ke arah yang lebih baik. Sementara bentuk sayap yang saling menyambung mencerminkan sinergi, bahwa setiap elemen dalam himpunan bergerak selaras, saling menguatkan dalam menjalankan fungsi himpunan Bersama.
              </p>
            </div>
          </div>
        </div>
      </main>

      <DesktopFooter />
    </div>
  );
}
