"use client";

import Link from "next/link";
import styles from "../style/mobile/Footer.module.css";

export default function MobileFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerMain}>
        <div className={styles.footerLeft}>
          <div className={styles.footerHeader}>
            <div className={styles.footerLogoCircle}>                                                                                                                    
      <img                                                                                                                                                       
        src="/img/Asset 5 1 (1).png"                                                                                                                                 
        alt="Logo Himaskom"                                                                                                                                      
        style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }}                                                                          
      />                                                                                                                                                         
    </div>          
            <div>
              <span className={styles.footerBrandTitle}>HIMASKOM UNDIP</span>
              <span className={styles.footerBrandSubtitle}>Kabinet Eskalasi Karya</span>
            </div>
          </div>
          <p className={styles.footerDesc}>
            Himpunan Mahasiswa Teknik Komputer Universitas Diponegoro. Mewadahi aspirasi dan kreativitas mahasiswa untuk masa depan digital.
          </p>
          <div className={styles.footerSocials}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialCircle}>
              <svg className={styles.socialIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </a>
            <div className={styles.socialCircle}>
              <svg className={styles.socialIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
            </div>
            <div className={styles.socialCircle}>
              <svg className={styles.socialIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className={styles.socialCircle}>
              <svg className={styles.socialIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-.547.894L16 18.5M15 10l-4.553-2.276A1 1 0 009 8.618v6.764a1 1 0 00.547.894L14 18.5M15 10v8.5M14 18.5L9 15M9 15L4 18.5M9 15V8.5M4 18.5v-9.5" />
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.footerCol}>
          <h4 className={styles.footerColTitle}>About Us</h4>
          <p className={styles.footerColText}>
            Website ini dikelola oleh<br />
            Unit Informasi & Komunikasi<br />
            Universitas Diponegoro
          </p>
          <a href="mailto:himaskom@gmail.com" className={styles.footerMailLink}>
            himaskom@gmail.com
          </a>
          <Link href="/#about-mobile" className={styles.footerContactUs}>
            Contact Us
          </Link>
        </div>

        <div className={styles.footerCol}>
          <h4 className={styles.footerColTitle}>Alamat</h4>
          <p className={styles.footerColText}>
            Gedung Departemen Teknik Komputer<br />
            Universitas Diponegoro, Tembalang<br />
            Semarang, Jawa Tengah 50275
          </p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span className={styles.footerBottomText}>@ 2026 HIMASKOM UNDIP. ALL RIGHTS RESERVED</span>
        <span className={styles.footerBottomText}>COMPILE SUCCESS_NOL ERROR_RUNNING</span>
      </div>
    </footer>
  );
}
