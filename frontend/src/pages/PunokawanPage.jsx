import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import MainHeader from "../components/main/MainHeader.jsx";
import TambahMateriModal from "../components/materi/TambahMateriModal.jsx";
import MateriCardItem from "../components/materi/MateriCardItem.jsx";
import MateriSearchBar from "../components/materi/MateriSearchBar.jsx";
import { useMateriPage } from "../utils/materiPageHelper.jsx";

function PunokawanPage({ isSidebarOpen }) {
  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  const { materiList, loading, isModalOpen, setIsModalOpen, isGuruOrAdmin, handleModalSuccess } = useMateriPage("punokawan");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMateri = useMemo(() => {
    if (!searchQuery) return materiList;
    const query = searchQuery.toLowerCase();
    return materiList.filter(
      (materi) =>
        materi.judul?.toLowerCase().includes(query) ||
        materi.konten?.toLowerCase().includes(query) ||
        materi.user?.name?.toLowerCase().includes(query)
    );
  }, [materiList, searchQuery]);

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="detail-page">
        <Link to="/materi" className="back-to-materi-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" />
          </svg>
          <span>Kembali ke Materi</span>
        </Link>
        <div className="detail-header">
          <div className="detail-header-content">
            <div>
          <div className="detail-icon">🎭</div>
          <h1 className="detail-title">Punokawan</h1>
          <p className="detail-subtitle">Pengenalan nama - nama wayang</p>
            </div>
            <div className="materi-header-actions">
              <MateriSearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Cari materi punokawan..." />
              {isGuruOrAdmin && (
                <button className="tambah-materi-btn" onClick={() => setIsModalOpen(true)}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.25 4.533a9 9 0 1013.5 10.82A9 9 0 0011.25 4.533zM9.75 12a2.25 2.25 0 114.5 0 2.25 2.25 0 01-4.5 0z" />
                    <path clipRule="evenodd" fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM6.166 5.106a.75.75 0 010 1.06L4.47 7.862a.75.75 0 01-1.06-1.06l1.696-1.696a.75.75 0 011.06 0zm13.668 0a.75.75 0 011.06 0l1.696 1.696a.75.75 0 01-1.06 1.06l-1.696-1.696a.75.75 0 010-1.06zM2.25 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zm18 0a.75.75 0 01.75-.75H21a.75.75 0 010 1.5h-2.25a.75.75 0 01-.75-.75zm-4.97-4.97a.75.75 0 011.06 0l1.696 1.696a.75.75 0 01-1.06 1.06l-1.696-1.696a.75.75 0 010-1.06zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18z" />
                  </svg>
                  <span>Tambah Materi</span>
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="detail-content">
          {loading ? (
            <div className="materi-loading">
              <div className="loading-spinner"></div>
              <p>Memuat materi...</p>
            </div>
          ) : filteredMateri.length === 0 ? (
            <div className="materi-empty">
              <div className="empty-icon">🎭</div>
              <h3>Belum ada materi</h3>
              <p>
                {isGuruOrAdmin 
                  ? "Klik tombol 'Tambah Materi' di atas untuk menambahkan materi pertama." 
                  : searchQuery
                    ? "Tidak ada materi yang sesuai dengan kata kunci pencarian."
                    : "Belum ada materi yang tersedia untuk kategori ini."}
              </p>
            </div>
          ) : (
            <div className="materi-list">
              {filteredMateri.map((materi) => (
                <MateriCardItem key={materi.id} materi={materi} />
              ))}
            </div>
          )}
        </div>
      </div>
      <TambahMateriModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        kategori="punokawan"
        onSuccess={handleModalSuccess}
      />
    </main>
  );
}

export default PunokawanPage;

