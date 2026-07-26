import DesktopArtikelPage from "@/components/desktop/ArtikelPage";
import MobileArtikelPage from "@/components/mobile/ArtikelPage";
import styles from "@/components/style/Layout.module.css";
import { getAllArticleIds, getArticleById } from "@/data/siteData";
import { Metadata } from "next";

export async function generateStaticParams() {
  const ids = getAllArticleIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan - HIMASKOM UNDIP",
    };
  }
  return {
    title: `${article.title} - HIMASKOM UNDIP`,
    description: article.desc,
  };
}

export default async function ArtikelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main>
      <div className={styles.desktopContainer}>
        <DesktopArtikelPage id={id} />
      </div>
      <div className={styles.mobileContainer}>
        <MobileArtikelPage id={id} />
      </div>
    </main>
  );
}
