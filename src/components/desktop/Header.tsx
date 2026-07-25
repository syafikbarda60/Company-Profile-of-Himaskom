"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import styles from "../style/desktop/Header.module.css";

export default function DesktopHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeDropdown, setActiveDropdown] = useState<"profil" | "informasi" | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Close dropdown if clicked outside the entire header
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!headerRef.current || !contentRef.current) return;

    if (activeDropdown !== null) {
      // Animate header to expanded height
      gsap.to(headerRef.current, {
        height: 225,
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate dropdown contents in
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, display: "none" },
        { 
          opacity: 1, 
          display: "flex", 
          duration: 0.25, 
          delay: 0.05, 
          ease: "power2.out" 
        }
      );
    } else {
      // Animate header back to collapsed height
      gsap.to(headerRef.current, {
        height: 116,
        duration: 0.25,
        ease: "power2.out"
      });

      // Animate dropdown contents out
      gsap.to(contentRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          if (contentRef.current) {
            contentRef.current.style.display = "none";
          }
        }
      });
    }
  }, [activeDropdown]);

  return (
    <header ref={headerRef} className={styles.header}>
      {/* Wrapper to keep main content aligned at the top of the header */}
      <div className={styles.headerMainBar}>
        <Link href="/" className={styles.logoArea}>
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

        <div className={styles.navSection}>
          <span className={styles.navEst}>EST. 2008 / HIMASKOM / UNDIP</span>
          
          <nav className={styles.navLinksList}>
            <Link 
              href="/" 
              className={`${styles.navLink} ${pathname === "/" ? styles.activeNavLink : ""}`}
            >
              Beranda
            </Link>
            
            {/* PROFIL DROPDOWN */}
            <div className={styles.navItemWithDropdown}>
              <Link 
                href="/profil" 
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDropdown(activeDropdown === "profil" ? null : "profil");
                }}
                className={`${styles.navLink} ${styles.navLinkDropdownToggle} ${pathname.startsWith("/profil") ? styles.activeNavLink : ""}`}
              >
                Profil
                <svg 
                  className={`${styles.caretIcon} ${activeDropdown === "profil" ? styles.caretRotated : ""}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>

            {/* INFORMASI DROPDOWN */}
            <div className={styles.navItemWithDropdown}>
              <Link 
                href="/informasi" 
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDropdown(activeDropdown === "informasi" ? null : "informasi");
                }}
                className={`${styles.navLink} ${styles.navLinkDropdownToggle} ${pathname.startsWith("/informasi") ? styles.activeNavLink : ""}`}
              >
                Informasi
                <svg 
                  className={`${styles.caretIcon} ${activeDropdown === "informasi" ? styles.caretRotated : ""}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>
          </nav>

          <button className={styles.visitStoreBtn} onClick={() => router.push("/store")}>
            <img 
              className={styles.cartIcon} 
              src="https://api.builder.io/api/v1/image/assets/TEMP/37a7e2405871d34bc7564a04433ac1e151882472?width=86" 
              alt="Cart Icon" 
            />
            <span className={styles.visitStoreText}>Visit Store</span>
          </button>
        </div>
      </div>

      {/* DROPDOWN AREA (INTEGRATED AND COMPACT) */}
      <div ref={contentRef} className={styles.dropdownContainer} style={{ display: "none" }}>
        {activeDropdown === "profil" && (
          <div className={styles.dropdownHorizontalLinks}>
            <Link 
              href="/profil?tab=visi-misi" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Visi Misi</h4>
              </div>
              <p className={styles.linkDescription}>Arah gerak dan tujuan strategis organisasi.</p>
            </Link>
            
            <div className={styles.navSeparatorLine} />
            
            <Link 
              href="/profil?tab=budaya" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Budaya Kabinet</h4>
              </div>
              <p className={styles.linkDescription}>Prinsip kerja kolaboratif dan adaptif pengurus.</p>
            </Link>

            <div className={styles.navSeparatorLine} />
            
            <Link 
              href="/profil?tab=nilai" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Nilai Kabinet</h4>
              </div>
              <p className={styles.linkDescription}>Esensi kerja kolaboratif, adaptif, & berkelanjutan.</p>
            </Link>

            <div className={styles.navSeparatorLine} />
            
            <Link 
              href="/profil/filosofi" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Filosofi Logo</h4>
              </div>
              <p className={styles.linkDescription}>Makna dan filosofi di balik lambang HIMASKOM.</p>
            </Link>

            <div className={styles.navSeparatorLine} />
            
            <Link 
              href="/profil/bidang" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Bidang & Unit</h4>
              </div>
              <p className={styles.linkDescription}>Tugas dan deskripsi bidang & unit HIMASKOM.</p>
            </Link>
          </div>
        )}

        {activeDropdown === "informasi" && (
          <div className={styles.dropdownHorizontalLinks}>
            <Link 
              href="/informasi/ristek" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Ristek</h4>
              </div>
              <p className={styles.linkDescription}>Info riset, lomba, dan workshop teknologi.</p>
            </Link>
            
            <div className={styles.navSeparatorLine} />
            
            <Link 
              href="/informasi/kesma" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Kesma</h4>
              </div>
              <p className={styles.linkDescription}>Kesejahteraan mahasiswa, advokasi, & beasiswa.</p>
            </Link>

            <div className={styles.navSeparatorLine} />
            
            <Link 
              href="/informasi/tekkom" 
              className={styles.plainLinkItem}
              onClick={() => setActiveDropdown(null)}
            >
              <div className={styles.linkHeaderRow}>
                <span className={styles.linkBullet} />
                <h4 className={styles.linkTitle}>Info Teknik Komputer</h4>
              </div>
              <p className={styles.linkDescription}>Pengumuman departemen & info akademik Tekkom.</p>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
