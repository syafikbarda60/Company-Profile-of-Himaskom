"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MobileHeader from "./Header";
import MobileFooter from "./Footer";
import styles from "../style/mobile/Dashboard.module.css";

export default function MobileDashboard() {
  const handleLinkClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Mobile Hero Art Parallax
    gsap.to(`.${styles.heroArt}`, {
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero-mobile",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // 2. Mobile Reveal Animations
    const targets = [
      `.${styles.blockContainer}`,
      `.${styles.updateCard}`,
      `.${styles.galleryHeader}`,
      `.${styles.galleryGrid} img`,
      `.${styles.videoContainer}`,
      `.${styles.podcastHeader}`,
      `.${styles.podcastPlayer}`
    ].join(", ");

    const anims = gsap.utils.toArray(targets).map((el: any) => {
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

    return () => {
      anims.forEach(a => a.kill());
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className={styles.dashboard}>
      {/* MOBILE HEADER */}
      <MobileHeader />

      {/* HERO SECTION */}
      <section id="hero-mobile" className={styles.hero}>
        <div className={styles.heroContent}>
          <h2 className={styles.cabinetLabel}>KABINET :</h2>
          <h1 className={styles.cabinetName}>Eskalasi Karya</h1>
          <p className={styles.cabinetDesc}>
            Eskalasi Karya merupakan sebuah nama yang mengharapkan HIMASKOM kabinet di tahun ini dapat menjaga kualitas serta mengembangkan kualitas yang berlanjut. Dengan nilai kolaboratif, bahwa setiap pengurus diharapkan menjadikan HIMASKOM sebagai rumah untuk berkembang dan suportif terhadap satu sama lainnya serta dapat menanamkan nilai adaptif untuk menghadapi masa depan yang tidak ada kepastian.
          </p>
          <button className={styles.seeDetailsBtn} onClick={() => handleLinkClick("about-mobile")}>
            See Details
          </button>
          
          <img 
            className={styles.heroArt} 
            src="https://api.builder.io/api/v1/image/assets/TEMP/05be1009873803ee9c68cb8cc427ef72cc0ede45?width=1734" 
            alt="HIMASKOM Cabinet Graphic" 
          />
        </div>
      </section>

      {/* LATEST UPDATES & LOMBA SECTION */}
      <section id="updates-mobile" className={styles.updatesSection}>
        <div className={styles.updatesContainer}>
          {/* Updates Block */}
          <div className={styles.blockContainer}>
            <div className={styles.sectionHeaderBlock}>
              <h2 className={styles.blockTitle}>Latest Update</h2>
              <p className={styles.blockSubtitle}>
                Real-time synchronization of all HIMASKOM activities, development recaps, and updates.
              </p>
            </div>

            <div className={styles.cardsGrid}>
              <div className={styles.updateCard}>
                <img 
                  className={styles.cardImage} 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/4b10174df7fcbc750eb2099d9ba6d96b67de89fe?width=1128" 
                  alt="Workshop IoT" 
                />
                <div className={styles.cardOverlay}>
                  <div className={styles.cardBadge}>
                    <span className={styles.cardBadgeText}>ACADEMIC</span>
                  </div>
                  <h3 className={styles.cardTitle}>Workshop Internet of Things</h3>
                  <p className={styles.cardDesc}>
                    Mengenal lebih dalam tentang implementasi sensor dan kontrol jarak jauh menggunakan NodeMCU.
                  </p>
                  <span className={styles.cardDate}>12 MEI 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Lomba Block */}
          <div className={styles.blockContainer}>
            <div className={styles.sectionHeaderBlock}>
              <h2 className={styles.blockTitle}>Info Lomba</h2>
              <p className={styles.blockSubtitle}>
                Informasi kompetisi dan lomba teknologi terbaru.
              </p>
            </div>

            <div className={styles.cardsGrid}>
              <div className={styles.updateCard}>
                <img 
                  className={styles.cardImage} 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/ce1f1857c66e3a88562c2bb0889d75e745e77b93?width=1128" 
                  alt="Gemastik XVII" 
                />
                <div className={styles.cardOverlay}>
                  <div className={styles.cardBadge}>
                    <span className={styles.cardBadgeText}>ACADEMIC</span>
                  </div>
                  <h3 className={styles.cardTitle}>Gemastik XVII</h3>
                  <p className={styles.cardDesc}>
                    Pagelaran Mahasiswa Nasional Bidang Teknologi Informasi dan Komunikasi.
                  </p>
                  <span className={styles.cardDate}>12 MEI 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className={styles.gallerySection}>
        <div className={styles.galleryHeader}>
          <span className={styles.galleryTitleText}>Gallery of</span>
          <span className={styles.galleryTitleBrand}>Himaskom</span>
        </div>

        <div className={styles.galleryGrid}>
          <img 
            className={styles.galleryImg} 
            src="https://api.builder.io/api/v1/image/assets/TEMP/4cc5ea980c2d5691be941497b7afd164a06fd989?width=532" 
            alt="Gallery 1" 
          />
          <img 
            className={styles.galleryImg} 
            src="https://api.builder.io/api/v1/image/assets/TEMP/def4ddb710cad17e4d425add92ba4c36035f33a4?width=532" 
            alt="Gallery 2" 
          />
          <img 
            className={styles.galleryImg} 
            src="https://api.builder.io/api/v1/image/assets/TEMP/d75fba9a33be176813554cfccca0e0fa2224d69c?width=875" 
            alt="Gallery 3" 
          />
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section id="about-mobile" className={styles.videoSection}>
        <div className={styles.videoContainer}>
          <div>
            <h2 className={styles.videoTitle}>COMPANY PROFILE</h2>
            <span className={styles.videoSubtitle}>KABINET ESKALASI KARYA</span>
          </div>

          <div className={styles.videoWrapper} onClick={() => alert("Menampilkan video profil kabinet...")}>
            <img 
              className={styles.videoThumbnail} 
              src="https://api.builder.io/api/v1/image/assets/TEMP/049acb280b18e4414da08d88d56c71301f45e978?width=1957" 
              alt="Video Thumbnail" 
            />
            <svg 
              className={styles.playButton} 
              viewBox="0 0 129 129" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M112.5 54.9737C119.833 59.2076 119.833 69.7924 112.5 74.0263L48.75 110.832C41.4167 115.066 32.25 109.774 32.25 101.306V27.6939C32.25 19.2261 41.4167 13.9337 48.75 18.1676L112.5 54.9737Z" />
            </svg>
          </div>
        </div>
      </section>

      {/* PODCAST SECTION */}
      <section className={styles.podcastSection}>
        <div className={styles.podcastContainer}>
          <div className={styles.podcastHeader}>
            <svg className={styles.podcastIcon} viewBox="0 0 55 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M27.5 0C12.375 0 0 12.4002 0 27.5561C0 42.7119 12.375 55.1121 27.5 55.1121C42.625 55.1121 55 42.7119 55 27.5561C55 12.4002 42.7625 0 27.5 0ZM40.1523 39.8185C39.6023 40.6429 38.6398 40.9208 37.8125 40.3696C31.35 36.374 23.2375 35.545 13.6102 37.7495C12.6523 38.0297 11.825 37.3385 11.55 36.5118C11.275 35.545 11.9625 34.7206 12.7875 34.4451C23.2375 32.1005 32.3125 33.0673 39.4625 37.4763C40.425 37.8896 40.5602 38.9895 40.1523 39.8185ZM43.4523 32.2406C42.7625 33.2051 41.525 33.6184 40.5602 32.9295C33.1375 28.3828 21.8625 27.005 13.2 29.7606C12.1023 30.0361 10.8625 29.485 10.5875 28.3828C10.3125 27.2805 10.8625 26.0382 11.9625 25.7626C22 22.7338 34.375 24.2516 42.9 29.485C43.7273 29.9006 44.1375 31.2761 43.4523 32.2406ZM43.7273 24.5249C34.925 19.2892 20.2125 18.7381 11.825 21.3583C10.45 21.7693 9.075 20.9426 8.6625 19.7026C8.25 18.3225 9.075 16.947 10.3125 16.5313C20.075 13.638 36.1625 14.1891 46.3398 20.2537C47.575 20.9426 47.9875 22.596 47.3 23.836C46.6148 24.8028 44.9625 25.2115 43.7273 24.5249Z" />
            </svg>
            <div className={styles.podcastTitleBlock}>
              <h2 className={styles.podcastTitle}>COMPCAST</h2>
              <span className={styles.podcastSubtitle}>HIMASKOM PODCAST</span>
            </div>
          </div>

          <div className={styles.podcastPlayer}>
            <img 
              className={styles.podcastCover} 
              src="https://api.builder.io/api/v1/image/assets/TEMP/0198523cf679b61c923104bb61dcb5a3f40b677a?width=432" 
              alt="Podcast Cover" 
            />
            <div className={styles.podcastDetails}>
              <h3 className={styles.podcastEpisodeTitle}>PIMNAS BLABLABLA</h3>
              <span className={styles.podcastEpisodeDate}>Dec 31. COMPCAST</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <MobileFooter />
    </div>
  );
}
