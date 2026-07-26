"use client";

import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import styles from "../style/desktop/Store.module.css";
import { productsData } from "@/data/siteData";

export default function DesktopStore() {
  const handleBuyClick = () => {
    window.open("https://wa.me/placeholder-ekobis", "_blank");
  };

  return (
    <div className={styles.storePage}>
      <DesktopHeader />

      <main className={styles.mainContent}>
        {/* Header Title Area */}
        <div className={styles.headerArea}>
          <div className={styles.titleBlock}>
            <h1 className={styles.mainTitle}>TEKNIK KOMPUTER</h1>
            <h2 className={styles.subtitleTitle}>Merchandise</h2>
          </div>

          <div className={styles.actionBlock}>
            <span className={styles.managedText}>Managed by Ekobis Himaskom</span>
            <button className={styles.buyBtn} onClick={handleBuyClick}>
              Buy now
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className={styles.productsGrid}>
          {productsData.map((prod) => (
            <div key={prod.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className={styles.productImg} 
                />
              </div>

              <div className={styles.infoRow}>
                <div className={styles.namePriceCol}>
                  <h4 className={styles.productName}>{prod.name}</h4>
                  <span className={styles.productPrice}>{prod.price}</span>
                </div>

                <div className={styles.badgeCol}>
                  <span className={styles.categoryBadge}>{prod.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className={styles.bottomBanner}>
          <h2 className={styles.bannerText}>Computer Engineer Must Have.</h2>
        </div>
      </main>

      <DesktopFooter />
    </div>
  );
}
