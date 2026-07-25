import styles from "../style/desktop/Nilai.module.css";

export default function DesktopNilai() {
  const nilaiData = [
    {
      number: "01",
      title: "KOLABORATIF",
      details: [
        {
          label: "Konteks",
          text: "Mahasiswa membutuhkan berbagai kebutuhan (organisasi, lomba, berwirausaha, minat bakat, dan sebagainya) untuk memenuhi pengembangan diri lebih optimal."
        },
        {
          label: "Analisis",
          text: "Kebutuhan mahasiswa yang beragam tidak bisa dipenuhi secara optimal dengan hanya satu bidang yang bekerja sepenuhnya, diperlukannya sikap saling bekerja sama dalam kepengurusan untuk mengakomodasi kebutuhan mahasiswa Teknik Komputer."
        },
        {
          label: "Implikasi",
          text: "HIMASKOM perlu mengembangkan sikap kolaborasi dalam rangka memenuhi berbagai kebutuhan mahasiswa Teknik Komputer."
        }
      ]
    },
    {
      number: "02",
      title: "ADAPTIF",
      details: [
        {
          label: "Konteks",
          text: "Staff muda yang terus berkembang, belajar dari kesalahan, dan berusaha untuk menyesuaikan kondisi lingkungan yang dihadapi."
        },
        {
          label: "Analisis",
          text: "Kondisi performa staff muda yang terus belajar dari kesalahannya serta bergerak cepat menemukan solusi praktis dan efektif untuk menghadapi permasalahan dikedepannya."
        },
        {
          label: "Implikasi",
          text: "HIMASKOM perlu memiliki sikap gerak cepat dan efektif terhadap suatu perubahan."
        }
      ]
    },
    {
      number: "03",
      title: "BERKELANJUTAN",
      details: [
        {
          label: "Konteks",
          text: "Mayoritas program kerja yang sudah terlaksana dengan baik, namun tetap harus dipertahankan dan dikembangkan demi terciptanya tujuan yang ideal."
        },
        {
          label: "Analisis",
          text: "Program kerja yang memiliki tujuan ideal sulit untuk dijalankan dalam satu tahun kepengurusan kabinet sehingga dipastikan harus tetap dikembangkan, dioptimalkan, dan dilanjutkan."
        },
        {
          label: "Implikasi",
          text: "HIMASKOM harus memiliki program kerja yang berkelanjutan dengan orientasi jangka panjang dan mekanisme evaluasi."
        }
      ]
    }
  ];

  return (
    <section className={styles.nilaiSection}>
      <div className={styles.nilaiHeaderBlock}>
        <h2 className={styles.nilaiBadge}>NILAI NILAI KABINET :</h2>
        <h1 className={styles.nilaiTitle}>Eskalasi Karya</h1>
      </div>

      <div className={styles.nilaiList}>
        {/* The vertical timeline line connecting bullet 1 to bullet 3 */}
        <div className={styles.timelineLine} />

        {nilaiData.map((item, index) => (
          <div key={index} className={styles.nilaiItemBlock}>
            {/* Left side: Timeline Bullet */}
            <div className={styles.bulletCol}>
              <div className={styles.numberBox}>
                <span className={styles.numberText}>{item.number}</span>
              </div>
            </div>

            {/* Right side: Title and details grid stacked vertically */}
            <div className={styles.contentCol}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              
              <div className={styles.itemDetailsGrid}>
                {item.details.map((detail, dIndex) => (
                  <div key={dIndex} className={styles.detailRow}>
                    <span className={styles.detailLabel}>{detail.label}   :</span>
                    <p className={styles.detailText}>{detail.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
