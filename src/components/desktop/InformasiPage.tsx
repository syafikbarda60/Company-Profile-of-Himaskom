"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import DesktopHeader from "./Header";
import DesktopFooter from "./Footer";
import styles from "../style/desktop/Informasi.module.css";

import type { Article } from "@/data/siteData";
export type { Article };

interface InformasiPageProps {
  category: "ristek" | "kesma" | "tekkom";
  subtitle: string;
  articles: Article[];
}

export default function DesktopInformasiPage({ category, subtitle, articles }: InformasiPageProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | "Artikel" | "Info_Lomba" | "Prestasi">("All");
  const [sortBy, setSortBy] = useState<"A TO Z" | "Z TO A" | "NEWEST" | "OLDEST">("NEWEST");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Process sorting, searching, and filtering
  const processedArticles = useMemo(() => {
    let result = [...articles];

    // 1. Search filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (art) =>
          art.title.toLowerCase().includes(query) ||
          art.desc.toLowerCase().includes(query) ||
          art.badge.toLowerCase().includes(query)
      );
    }

    // 2. Category filter
    if (activeFilter !== "All") {
      result = result.filter((art) => art.type === activeFilter);
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortBy === "A TO Z") {
        return a.title.localeCompare(b.title);
      } else if (sortBy === "Z TO A") {
        return b.title.localeCompare(a.title);
      } else if (sortBy === "NEWEST") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
    });

    return result;
  }, [articles, searchQuery, activeFilter, sortBy]);

  // Paginated articles
  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedArticles.slice(startIndex, startIndex + itemsPerPage);
  }, [processedArticles, currentPage]);

  const totalPages = Math.ceil(processedArticles.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleReportClick = () => {
    window.open("https://forms.gle/placeholder", "_blank");
  };

  return (
    <div className={styles.informasiPage}>
      <DesktopHeader />

      <main className={styles.mainContent}>
        {/* Title Area */}
        <div className={styles.headerArea}>
          <h4 className={styles.infoLabel}>INFO</h4>
          <h1 className={styles.infoSubtitle}>{subtitle}</h1>
        </div>

        {/* Search and Sort row */}
        <div className={styles.searchSortRow}>
          <div className={styles.searchWrapper}>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Searching in database..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset page on search
              }}
            />
            {/* Search Icon SVG */}
            <svg 
              className={styles.searchIcon} 
              width="24" 
              height="24" 
              viewBox="0 0 30 30" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M26.25 26.25L20.8125 20.8125M23.75 13.75C23.75 19.2728 19.2728 23.75 13.75 23.75C8.22715 23.75 3.75 19.2728 3.75 13.75C3.75 8.22715 8.22715 3.75 13.75 3.75C19.2728 3.75 23.75 8.22715 23.75 13.75Z" 
                stroke="#646464" 
                strokeOpacity="0.5" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className={styles.sortWrapper}>
            <button 
              className={styles.sortButton}
              onClick={() => setIsSortOpen(!isSortOpen)}
            >
              <span>SORT: {sortBy}</span>
              {/* Chevron Down Icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="#1E1E1E" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {isSortOpen && (
              <div className={styles.sortDropdown}>
                <button 
                  className={styles.sortOption}
                  onClick={() => { setSortBy("NEWEST"); setIsSortOpen(false); setCurrentPage(1); }}
                >
                  NEWEST
                </button>
                <button 
                  className={styles.sortOption}
                  onClick={() => { setSortBy("OLDEST"); setIsSortOpen(false); setCurrentPage(1); }}
                >
                  OLDEST
                </button>
                <button 
                  className={styles.sortOption}
                  onClick={() => { setSortBy("A TO Z"); setIsSortOpen(false); setCurrentPage(1); }}
                >
                  A TO Z
                </button>
                <button 
                  className={styles.sortOption}
                  onClick={() => { setSortBy("Z TO A"); setIsSortOpen(false); setCurrentPage(1); }}
                >
                  Z TO A
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter Row Pills */}
        <div className={styles.filterRow}>
          {(["All", "Artikel", "Info_Lomba", "Prestasi"] as const).map((filter) => (
            <button
              key={filter}
              className={`${styles.filterPill} ${activeFilter === filter ? styles.pillActive : styles.pillInactive}`}
              onClick={() => {
                setActiveFilter(filter);
                setCurrentPage(1); // Reset page on filter
              }}
            >
              {filter === "Info_Lomba" ? "Info Lomba" : filter}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {paginatedArticles.length > 0 ? (
          <div className={styles.cardsGrid}>
            {paginatedArticles.map((art) => (
              <div 
                key={art.id} 
                className={styles.infoCard}
                onClick={() => router.push(`/artikel/${art.id}`)}
                style={{ cursor: "pointer" }}
              >
                {/* Top Left category badge */}
                <span className={styles.cardBadge}>{art.badge}</span>

                <div className={styles.cardImageWrapper}>
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    className={styles.cardImage} 
                  />
                </div>

                {/* Right overlay with details */}
                <div className={styles.cardOverlay}>
                  <div className={styles.cardTextContent}>
                    <h4 className={styles.cardTitle}>{art.title}</h4>
                    <p className={styles.cardDesc}>{art.desc}</p>
                  </div>
                  <span className={styles.cardDate}>{art.date.toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "4rem 0", fontSize: "1.2rem", fontFamily: "var(--font-sometype-mono)", color: "#666" }}>
            No information found matching your search.
          </div>
        )}

        {/* Pagination Row */}
        {totalPages > 1 && (
          <div className={styles.paginationRow}>
            <button 
              className={styles.pageNavButton}
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              {"<"}
            </button>
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                className={`${styles.pageButton} ${currentPage === page ? styles.pageActive : ""}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}
            <button 
              className={styles.pageNavButton}
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              {">"}
            </button>
          </div>
        )}

        {/* Report Section Banner */}
        <div className={styles.reportSection}>
          <h2 className={styles.reportTitle}>Laporkan prestasi kamu disini.</h2>
          <button className={styles.reportButton} onClick={handleReportClick}>
            <span>Laporkan Prestasimu!</span>
            <svg 
              className={styles.arrowIcon} 
              width="24" 
              height="24" 
              viewBox="0 0 48 48" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M14 34L34 14M34 34V14H14" 
                stroke="white" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </main>

      <DesktopFooter />
    </div>
  );
}
