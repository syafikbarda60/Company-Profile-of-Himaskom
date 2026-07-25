"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "../style/mobile/Header.module.css";

export default function MobileHeader() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfilExpanded, setIsProfilExpanded] = useState(false);
  const [isInfoExpanded, setIsInfoExpanded] = useState(false);

  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsProfilExpanded(false);
    setIsInfoExpanded(false);
  };

  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.logoArea} onClick={handleLinkClick}>
          <img 
            className={styles.logoImg} 
            src="https://api.builder.io/api/v1/image/assets/TEMP/5346bdd5ef7b0951ad55600b95ae0e3a7e906f47?width=118" 
            alt="Logo Himaskom" 
          />
          <div className={styles.logoTextContainer}>
            <span className={styles.logoTitle}>HIMASKOM</span>
            <span className={styles.logoSubtitle}>UNIVERSITAS DIPONEGORO</span>
          </div>
        </Link>

        <button 
          className={`${styles.menuBtn} ${isMenuOpen ? styles.menuOpen : ""}`} 
          onClick={handleToggleMenu}
          aria-label="Toggle Navigation Menu"
        >
          <span className={styles.menuBtnBar}></span>
          <span className={styles.menuBtnBar}></span>
          <span className={styles.menuBtnBar}></span>
        </button>
      </header>

      {/* MOBILE NAVIGATION OVERLAY */}
      <div className={`${styles.mobileMenuOverlay} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}>
        <Link href="/" className={styles.mobileNavLink} onClick={handleLinkClick}>
          Beranda
        </Link>
        
        {/* MOBILE PROFIL ACCORDION */}
        <div className={styles.mobileAccordion}>
          <button 
            className={styles.mobileAccordionHeader}
            onClick={() => setIsProfilExpanded(!isProfilExpanded)}
          >
            <span>Profil</span>
            <svg 
              className={`${styles.accordionCaret} ${isProfilExpanded ? styles.caretRotated : ""}`} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`${styles.mobileAccordionContent} ${isProfilExpanded ? styles.contentExpanded : ""}`}>
            <Link href="/profil?tab=visi-misi" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Visi Misi
            </Link>
            <Link href="/profil?tab=budaya" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Budaya Kabinet
            </Link>
            <Link href="/profil?tab=nilai" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Nilai Kabinet
            </Link>
            <Link href="/profil/filosofi" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Filosofi Logo
            </Link>
            <Link href="/profil/bidang" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Bidang & Unit
            </Link>
          </div>
        </div>

        {/* MOBILE INFORMASI ACCORDION */}
        <div className={styles.mobileAccordion}>
          <button 
            className={styles.mobileAccordionHeader}
            onClick={() => setIsInfoExpanded(!isInfoExpanded)}
          >
            <span>Informasi</span>
            <svg 
              className={`${styles.accordionCaret} ${isInfoExpanded ? styles.caretRotated : ""}`} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`${styles.mobileAccordionContent} ${isInfoExpanded ? styles.contentExpanded : ""}`}>
            <Link href="/informasi/ristek" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Ristek
            </Link>
            <Link href="/informasi/kesma" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Kesma
            </Link>
            <Link href="/informasi/tekkom" className={styles.mobileSubLink} onClick={handleLinkClick}>
              Info Teknik Komputer
            </Link>
          </div>
        </div>
        
        <button className={styles.mobileVisitStoreBtn} onClick={() => { setIsMenuOpen(false); router.push("/store"); }}>
          <span className={styles.mobileVisitStoreText}>Visit Store</span>
        </button>
      </div>
    </>
  );
}
