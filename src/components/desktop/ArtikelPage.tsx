"use client";

import Link from "next/link";
import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import DesktopLombaView from "./LombaView";
import styles from "../style/desktop/Artikel.module.css";
import { getArticleById } from "@/data/siteData";

interface ArtikelPageProps {
  id: string;
}

export default function DesktopArtikelPage({ id }: ArtikelPageProps) {
  const article = getArticleById(id);

  if (!article) {
    return (
      <div className={styles.artikelPage}>
        <DesktopHeader />
        <div className={styles.container}>
          <div className={styles.notFound}>
            <p>Artikel atau press release tidak ditemukan (ID: {id})</p>
            <Link href="/" className={styles.backLink}>
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
        <DesktopFooter />
      </div>
    );
  }

  if (article.isLomba) {
    return <DesktopLombaView article={article} />;
  }

  return (
    <div className={styles.artikelPage}>
      <DesktopHeader />
      
      <div className={styles.container}>
        {/* BACK BUTTON */}
        <Link href={article.backUrl} className={styles.backLink}>
          <svg className={styles.backIcon} width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.4168 10.9999H4.5835M11.0002 4.58325L4.5835 10.9999L11.0002 17.4166" stroke="currentColor" strokeWidth="1.925" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{article.backLabel}</span>
        </Link>

        {/* WHITE CARD CONTAINER */}
        <div className={styles.cardContainer}>
          {/* HERO IMAGE (DYNAMIC) */}
          <div className={styles.heroImageWrapper}>
            <img 
              src={article.image} 
              alt={article.title} 
              className={styles.heroImage} 
            />
          </div>

          {/* META ROW: BADGE & DATE */}
          <div className={styles.metaRow}>
            <span className={styles.badge}>{article.badge}</span>
            <span className={styles.date}>{article.date.toUpperCase()}</span>
          </div>

          {/* ARTICLE TITLE */}
          <h1 className={styles.title}>{article.title}</h1>

          {/* ARTICLE CONTENT BODY */}
          <div className={styles.contentBody}>
            {article.content.map((para, index) => (
              <p key={index} className={styles.paragraph}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      <DesktopFooter />
    </div>
  );
}
