"use client";

import { useState } from "react";
import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import styles from "../style/desktop/Bidang.module.css";

import { divisionsData } from "@/data/siteData";
import type { Division } from "@/data/siteData";

export default function DesktopBidang() {
  const [selectedDiv, setSelectedDiv] = useState<Division>(divisionsData[0]);
  const [activeTab, setActiveTab] = useState<"deskripsi" | "anggota">("deskripsi");

  return (
    <div className={styles.bidangPage}>
      <DesktopHeader />

      {/* Watermark Background */}
      <div className={styles.watermarkContainer}>
        <div className={styles.watermarkE}>E</div>
        <div className={styles.watermarkSkalasi}>skalasi</div>
        <div className={styles.watermarkK}>K</div>
        <div className={styles.watermarkArya}>arya</div>
      </div>

      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>{selectedDiv.title}</h1>
        </div>

        {/* Division Selector Pills */}
        <div className={styles.divisionSelector}>
          {divisionsData.map((div) => (
            <button
              key={div.id}
              className={`${styles.selectorButton} ${selectedDiv.id === div.id ? styles.selectorActive : styles.selectorInactive}`}
              onClick={() => {
                setSelectedDiv(div);
                setActiveTab("deskripsi"); // Reset to description on switch
              }}
            >
              {div.name}
            </button>
          ))}
        </div>

        {/* Tab Switcher */}
        <div className={styles.tabSwitcher}>
          <button 
            className={`${styles.tabButton} ${activeTab === "deskripsi" ? styles.tabActive : styles.tabInactive}`}
            onClick={() => setActiveTab("deskripsi")}
          >
            Deskripsi
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === "anggota" ? styles.tabActive : styles.tabInactive}`}
            onClick={() => setActiveTab("anggota")}
          >
            Anggota
          </button>
        </div>

        {activeTab === "deskripsi" ? (
          <>
            {/* Image Section */}
            <div className={styles.imageSection}>
              <div className={styles.mainImageWrapper}>
                <img 
                  className={styles.mainImage}
                  src={selectedDiv.image}
                  alt={selectedDiv.title}
                />
              </div>
            </div>

            {/* Description Text Section */}
            <div className={styles.textContainer}>
              {selectedDiv.roles.map((role, idx) => (
                <div key={`${role.title}-${idx}`} className={styles.roleSection}>
                  <h3 className={styles.roleTitle}>{role.title}</h3>
                  <p className={styles.roleDesc}>{role.desc}</p>
                  {role.items && (
                    <ul className={styles.roleList}>
                      {role.items.map((item, index) => (
                        <li key={index} className={styles.roleListItem}>
                          <span className={styles.listBullet} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Members list - Figma Pop-out Card Layout */
          <div className={styles.membersGrid}>
            {selectedDiv.members.map((member, idx) => (
              <div key={`${member.name}-${idx}`} className={styles.cardContainer}>
                {/* Background card with gradient & watermark */}
                <div className={styles.memberCardBg}>
                  <div className={styles.cardWatermark}>
                    <span className={styles.cardWatermarkText}>Eskalasi Karya</span>
                  </div>
                  <div className={styles.cardFadeOverlay} />
                </div>

                {/* Profile Photo (Pop-out 3D Effect) or Fallback Initials Avatar */}
                {member.photo ? (
                  <div className={styles.memberPhotoWrapper}>
                    <img 
                      src={member.photo} 
                      alt={member.name} 
                      className={styles.memberPhoto} 
                    />
                  </div>
                ) : (
                  <div className={styles.memberAvatarFallback}>{member.avatar}</div>
                )}

                {/* Profile Info (Centered at bottom) */}
                <div className={styles.memberInfoBlock}>
                  <h4 className={styles.memberName}>{member.name}</h4>
                  <span className={styles.memberRole}>{member.role.replace(/ \/ /g, "_").replace(/ /g, "_").toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <DesktopFooter />
    </div>
  );
}
