"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import DesktopBudaya from "./Budaya";
import DesktopNilai from "./Nilai";
import styles from "../style/desktop/Profil.module.css";

function ProfilContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("visi-misi");

  useEffect(() => {
    const tab = searchParams.get("tab") || "visi-misi";
    if (tab === "budaya" || tab === "visi-misi" || tab === "nilai") {
      setActiveTab(tab);
    }
  }, [searchParams]);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Refresh ScrollTrigger to ensure correct heights
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    let activeAnimations: any[] = [];

    if (activeTab === "visi-misi") {
      // 1. Hero Image Parallax (shifts slower than scroll)
      const imgAnim = gsap.to(`.${styles.heroImage}`, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: `.${styles.heroVisual}`,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
      activeAnimations.push(imgAnim);

      // 2. Scroll Reveal for Visi Misi sections
      const revealTargets = [
        `.${styles.heroBlock}`,
        `.${styles.sectionBlock}`,
        `.${styles.misiItem}`
      ].join(", ");

      const reveals = gsap.utils.toArray(revealTargets).map((el: any) => {
        return gsap.fromTo(el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
      activeAnimations.push(...reveals);
    } else if (activeTab === "budaya") {
      // 3. Budaya tab reveal animations
      const budayaReveals = gsap.utils.toArray('[class*="budayaBlock"], [class*="cultureItem"], [class*="valRow"]').map((el: any) => {
        return gsap.fromTo(el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
      activeAnimations.push(...budayaReveals);
    } else if (activeTab === "nilai") {
      // 4. Nilai tab reveal animations
      const nilaiReveals = gsap.utils.toArray('[class*="nilaiItemBlock"]').map((el: any) => {
        return gsap.fromTo(el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
      activeAnimations.push(...nilaiReveals);
    }

    // Cleanup all animations and triggers on tab change or unmount
    return () => {
      activeAnimations.forEach(anim => anim.kill());
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [activeTab]); // re-run trigger registration when active tab changes!

  return (
    <div className={styles.profilePage}>
      {/* HEADER */}
      <DesktopHeader />

      {/* CONTENT BODY */}
      <main className={styles.contentContainer}>
        {activeTab === "visi-misi" && (
          <>
            {/* HERO SECTION */}
            <section className={styles.heroBlock}>
              <div className={styles.heroHeader}>
                <h1 className={styles.heroTitle}>VISI MISI KABINET :</h1>
                <h2 className={styles.heroSubtitle}>Eskalasi Karya</h2>
              </div>
              
              <div className={styles.heroVisual}>
                <img 
                  className={styles.heroImage} 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/284212bf84d63c3adc6c02321df360cd65004aab?width=814" 
                  alt="Kabinet Logo Asset" 
                />
              </div>

              <p className={styles.heroDesc}>
                Eskalasi Karya merupakan sebuah nama yang mengharapkan HIMASKOM kabinet di tahun ini dapat menjaga kualitas serta mengembangkan kualitas yang berlanjut. Dengan nilai kolaboratif, bahwa setiap pengurus diharapkan menjadikan HIMASKOM sebagai rumah untuk berkembang dan suportif terhadap satu sama lainnya serta dapat menanamkan nilai adaptif untuk menghadapi masa depan yang tidak ada kepastian. Dengan Eskalasi Karya, tidak hanya meneruskan HIMASKOM tanpa arah, melainkan melanjutkan perjuangan untuk menjaga nilai fungsi pelayanan dan pengembangan serta memastikan kualitas dampak yang dihasilkan. Eskalasi Karya diharapkan untuk membangun budaya sinergis dan progresif untuk menghasilkan dampak kebermanfaatan mahasiswa Teknik Komputer serta pengurusnya.
              </p>
            </section>

            {/* VISI SECTION */}
            <section className={styles.sectionBlock}>
              <span className={styles.sectionBadge}>// VISION</span>
              <h3 className={styles.sectionTitle}>VISI</h3>
              <p className={styles.visiText}>
                Mendorong terwujudnya HIMASKOM 2026 sebagai organisasi yang kolaboratif, adaptif, dan berkelanjutan dalam mewadahi pengembangan potensi mahasiswa Teknik Komputer baik Akademik maupun Non-Akademik.
              </p>
            </section>

            {/* MISI SECTION */}
            <section className={styles.sectionBlock}>
              <span className={styles.sectionBadge}>// MISSION</span>
              <h3 className={styles.sectionTitle}>MISI</h3>
              
              <div className={styles.misiList}>
                {/* Misi 1 */}
                <div className={styles.misiItem}>
                  <div className={styles.misiNumberBox}>
                    <span className={styles.misiNumber}>01</span>
                  </div>
                  <p className={styles.misiTextContent}>
                    Meningkatkan efektivitas kinerja organisasi melalui kolaborasi kerja yang terencana antar pelaksana program kerja, pengurus HIMASKOM, dan pihak eksternal.
                  </p>
                </div>

                {/* Misi 2 */}
                <div className={styles.misiItem}>
                  <div className={styles.misiNumberBox}>
                    <span className={styles.misiNumber}>02</span>
                  </div>
                  <p className={styles.misiTextContent}>
                    Mewujudkan perencanaan kerja organisasi yang terstruktur and adaptif melalui dokumen perencanaan, pembagian peran yang jelas, serta mekanisme evaluasi yang berkelanjutan.
                  </p>
                </div>

                {/* Misi 3 */}
                <div className={styles.misiItem}>
                  <div className={styles.misiNumberBox}>
                    <span className={styles.misiNumber}>03</span>
                  </div>
                  <p className={styles.misiTextContent}>
                    Menyediakan wadah dan fasilitas pengembangan akademik dan Non-akademik mahasiswa Teknik Komputer melalui penyediaan akses informasi, kegiatan penunjang minat dan bakat, serta kegiatan penunjang yang relevan.
                  </p>
                </div>

                {/* Misi 4 */}
                <div className={styles.misiItem}>
                  <div className={styles.misiNumberBox}>
                    <span className={styles.misiNumber}>04</span>
                  </div>
                  <p className={styles.misiTextContent}>
                    Menjaga keberlanjutan HIMASKOM melalui pengarsipan, pengelolaan data, serta proses regenerasi kepengurusan yang terencana dan berkesinambungan.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === "budaya" && <DesktopBudaya />}
        
        {activeTab === "nilai" && <DesktopNilai />}
      </main>

      {/* FOOTER */}
      <DesktopFooter />
    </div>
  );
}

export default function DesktopProfil() {
  return (
    <Suspense fallback={<div>Loading Profil...</div>}>
      <ProfilContent />
    </Suspense>
  );
}
