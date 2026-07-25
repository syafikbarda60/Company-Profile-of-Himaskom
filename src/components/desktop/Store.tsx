"use client";

import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import styles from "../style/desktop/Store.module.css";

interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
}

const productsData: Product[] = [
  {
    id: "p1",
    name: "Workshirt 02 Think Precise, Build Wise",
    price: "Rp 175.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/0e0ac503129592b8d366c03222d22bace328b917?width=1151"
  },
  {
    id: "p2",
    name: "Official Jacket Himaskom 2026",
    price: "Rp 210.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/58a69466dfb3b890ee9a4990c7490212df88eb44?width=1000"
  },
  {
    id: "p3",
    name: "CE T-Shirt V1 Black",
    price: "Rp 95.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a01baf973a249a8feff0a96cb429aaf0243d85b5?width=896"
  },
  {
    id: "p4",
    name: "Himaskom Official Lanyard",
    price: "Rp 25.000",
    category: "Accessories",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ee1a265691060938640ad7427218659d57a2cbcc?width=1000"
  },
  {
    id: "p5",
    name: "Sticker Pack Computer Engineer",
    price: "Rp 15.000",
    category: "Merchandise",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/9ec860170dd5b6f6207a39341d4088e13addf3e4?width=896"
  },
  {
    id: "p6",
    name: "Premium Keychain Himaskom",
    price: "Rp 10.000",
    category: "Accessories",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/77b8c66e2c34db314d33923c5e8ef81d6f22c672?width=1000"
  },
  {
    id: "p7",
    name: "Workshirt 02 Think Precise, Build Wise (Alt)",
    price: "Rp 175.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/0e0ac503129592b8d366c03222d22bace328b917?width=1151"
  },
  {
    id: "p8",
    name: "Official Jacket Himaskom 2026 (Alt)",
    price: "Rp 210.000",
    category: "Clothes",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/58a69466dfb3b890ee9a4990c7490212df88eb44?width=1000"
  }
];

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
