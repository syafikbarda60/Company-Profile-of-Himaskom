"use client";

import styles from "../style/desktop/Budaya.module.css";

export default function DesktopBudaya() {
  return (
    <section className={styles.budayaBlock}>
      {/* HEADER SECTION */}
      <div className={styles.budayaHeader}>
        <h1 className={styles.budayaTitle}>BUDAYA KABINET :</h1>
        <h2 className={styles.budayaSubtitle}>Eskalasi Karya</h2>
      </div>

      {/* CULTURE LIST */}
      <div className={styles.cultureList}>
        {/* Culture 1: SINERGIS */}
        <div className={styles.cultureItem}>
          <div className={styles.itemHeader}>
            <div className={styles.numberBox}>
              <span className={styles.numberLabel}>01</span>
            </div>
            <h3 className={styles.itemTitle}>SINERGIS</h3>
          </div>
          
          <p className={styles.coreDesc}>
            Memiliki makna untuk melakukan kerja sama dalam internal dan eksternal guna mencapai cita-cita yang optimal secara bersama.
          </p>

          <div className={styles.relevanceBlock}>
            <span className={styles.relevanceLabel}>Relevansi :</span>
            <p className={styles.relevanceText}>
              Sinergis tidak akan terbentuk tanpa adanya kontribusi bersifat kolaboratif. Budaya sinergis ditanamkan dengan harapan mencapai visi misi bersama melalui tindakan nyata antar pengurus dalam memberikan pelayanan terbaik untuk Departemen Teknik Komputer.
            </p>
          </div>
        </div>

        {/* Culture 2: PROGRESIF */}
        <div className={styles.cultureItem}>
          <div className={styles.itemHeader}>
            <div className={styles.numberBox}>
              <span className={styles.numberLabel}>02</span>
            </div>
            <h3 className={styles.itemTitle}>PROGRESIF</h3>
          </div>
          
          <p className={styles.coreDesc}>
            Memiliki keinginan untuk maju, berkembang, dan melakukan perbaikan berkelanjutan.
          </p>

          <div className={styles.valBlock}>
            <div className={styles.valRow}>
              <span className={styles.relevanceLabel}>Poin nilai :</span>
              <p className={styles.relevanceText}>Mendukung Adaptif dan Berkelanjutan</p>
            </div>
            
            <div className={styles.valRow}>
              <span className={styles.relevanceLabel}>Relevansi :</span>
              <p className={styles.relevanceText}>
                Bentuk progresif akan lebih optimal jika dari pengurus memiliki sikap adaptif untuk terus mengoptimalkan fungsi dan program kerja yang berkelanjutan Dengan harapan keberjalanan HIMASKOM memberikan pelayanan terbaik bagi Departemen Teknik Komputer dengan selalu bergerak ke depan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
