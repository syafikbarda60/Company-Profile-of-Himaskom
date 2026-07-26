"use client";

import Link from "next/link";
import MobileHeader from "./Header";
import MobileFooter from "./Footer";
import styles from "../style/mobile/Lomba.module.css";
import { ArticleDetail } from "@/data/siteData";

interface LombaViewProps {
  article: ArticleDetail;
}

export default function MobileLombaView({ article }: LombaViewProps) {
  const details = article.lombaDetails || {
    tema: "Inovasi Teknologi Digital & AI",
    biaya: "Gratis (Free)",
    deadline: article.date || "30 Agustus 2026",
    kategori: "Software & Hardware",
    sistem: "Online / Hybrid",
    tingkat: "Nasional",
    penyelenggara: "HIMASKOM UNDIP x Mitra",
    contactPerson: "+62 812 3456 7890 (Humas)",
    linkDaftar: "#",
    linkGuidebook: "#"
  };

  const specs = [
    {
      label: "TEMA",
      value: details.tema,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/2f747a1577ecd0bf8ede7da591f6a237194bef90?width=46"
    },
    {
      label: "BIAYA_PENDAFTARAN",
      value: details.biaya,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/1ebf680993c923ff50485066323b2a960264d3dc?width=92"
    },
    {
      label: "DEADLINE",
      value: details.deadline,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/15b709071972747d8fdd2086c9eee66760bec783?width=44"
    },
    {
      label: "KATEGORI",
      value: details.kategori,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/545b01e69e26968e68fac9987cbffcd192245815?width=44"
    },
    {
      label: "SISTEM_LOMBA",
      value: details.sistem,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/c2dc6f2d803ab864d2279037dbb40832dd0ff8b9?width=44"
    },
    {
      label: "TINGKAT_LOMBA",
      value: details.tingkat,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/2bef5d30c2e2562fadab654f7a9ba2bed216878e?width=72"
    },
    {
      label: "PENYELENGGARA",
      value: details.penyelenggara,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/0ea8f5f5b9b29bdd907d3cce2b798691cc3ebc49?width=44"
    },
    {
      label: "CONTACT_PERSON",
      value: details.contactPerson,
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/faea439e3598394e50545ee0765d582b7c5bc94a?width=56"
    }
  ];

  return (
    <div className={styles.lombaPage}>
      <MobileHeader />
      
      <div className={styles.container}>
        {/* BACK BUTTON */}
        <Link href={article.backUrl} className={styles.backLink}>
          <svg className={styles.backIcon} width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.4168 10.9999H4.5835M11.0002 4.58325L4.5835 10.9999L11.0002 17.4166" stroke="currentColor" strokeWidth="1.925" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{article.backLabel}</span>
        </Link>

        {/* 1-COLUMN STACK FOR MOBILE */}
        <div className={styles.gridContainer}>
          {/* TOP COL: POSTER IMAGE */}
          <div className={styles.posterWrapper}>
            <img 
              src={article.image} 
              alt={article.title} 
              className={styles.posterImage} 
            />
          </div>

          {/* BOTTOM COL: TITLE, ACTIONS & SPECS */}
          <div className={styles.rightCol}>
            {/* TOP CARD: TITLE & BUTTONS */}
            <div className={styles.headerCard}>
              <h1 className={styles.title}>{article.title}</h1>
              <div className={styles.actionRow}>
                <a 
                  href={details.linkDaftar || "#"} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.btnRegister}
                >
                  <img src="https://api.builder.io/api/v1/image/assets/TEMP/90d7d8e5ce09ff3747ca61c784b67115aee5a900?width=54" alt="pen icon" className={styles.btnIcon} />
                  <span>Daftar Sekarang</span>
                </a>
                <a 
                  href={details.linkGuidebook || "#"} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.btnGuidebook}
                >
                  <img src="https://api.builder.io/api/v1/image/assets/TEMP/ab275e302458e62e76b87084890581664927385d?width=54" alt="book icon" className={styles.btnIcon} />
                  <span>Guidebook</span>
                </a>
              </div>
            </div>

            {/* BOTTOM CARD: COMPETITION DETAILS */}
            <div className={styles.detailsCard}>
              <div className={styles.detailsHeader}>//COMPETITION_DETAILS</div>
              
              <div className={styles.specsGrid}>
                {specs.map((spec, idx) => (
                  <div key={idx} className={styles.specItem}>
                    <div className={styles.iconBox}>
                      <img src={spec.icon} alt={spec.label} className={styles.specIcon} />
                    </div>
                    <div className={styles.specText}>
                      <span className={styles.specLabel}>{spec.label}</span>
                      <span className={styles.specValue}>{spec.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <MobileFooter />
    </div>
  );
}
