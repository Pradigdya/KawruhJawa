import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import MainHeader from "../components/main/MainHeader.jsx";
import TambahMateriModal from "../components/materi/TambahMateriModal.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

const API_URL = "http://localhost:8000/api";

function MateriDetailPage({ isSidebarOpen }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [materi, setMateri] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  useEffect(() => {
    fetchMateri();
  }, [id]);

  const fetchMateri = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/materi/${id}`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMateri(data.data);
      } else {
        setError("Materi tidak ditemukan");
      }
    } catch (err) {
      console.error("Error fetching materi:", err);
      setError("Terjadi kesalahan saat memuat materi");
    } finally {
      setLoading(false);
    }
  };

  const getKategoriPath = (kategori) => {
    const paths = {
      kosakata: "/materi/kosakata",
      punokawan: "/materi/punokawan",
      tatabasa: "/materi/tatabasa",
      budaya: "/materi/budaya",
    };
    return paths[kategori] || "/materi";
  };

  const getKategoriIcon = (kategori) => {
    const icons = {
      kosakata: "📚",
      punokawan: "🎭",
      tatabasa: "📖",
      budaya: "🏛️",
    };
    return icons[kategori] || "📄";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const canEditOrDelete = () => {
    if (!user || !materi) return false;
    return user.role === "admin" || materi.user_id === user.id;
  };

  const handleDelete = async () => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus materi ini? Tindakan ini tidak dapat dibatalkan.")) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch(`${API_URL}/materi/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (response.ok) {
        navigate(getKategoriPath(materi.kategori));
      } else {
        const data = await response.json();
        alert(data.message || "Gagal menghapus materi");
      }
    } catch (err) {
      console.error("Error deleting materi:", err);
      alert("Terjadi kesalahan saat menghapus materi");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditSuccess = () => {
    fetchMateri();
  };

  if (loading) {
    return (
      <main className={classes.join(" ")}>
        <MainHeader />
        <div className="detail-page">
          <div className="materi-loading">
            <div className="loading-spinner"></div>
            <p>Memuat materi...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !materi) {
    return (
      <main className={classes.join(" ")}>
        <MainHeader />
        <div className="detail-page">
          <div className="materi-empty">
            <div className="empty-icon">❌</div>
            <h3>{error || "Materi tidak ditemukan"}</h3>
            <p>Materi yang Anda cari tidak tersedia atau telah dihapus.</p>
            <Link to="/materi" className="back-to-materi-btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" />
              </svg>
              <span>Kembali ke Materi</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="detail-page">
        <Link to={getKategoriPath(materi.kategori)} className="back-to-materi-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" />
          </svg>
          <span>Kembali ke {materi.kategori.charAt(0).toUpperCase() + materi.kategori.slice(1)}</span>
        </Link>

        <article className="materi-detail">
          {materi.gambar_path && (
            <div className="materi-detail-image">
              <img 
                src={`http://localhost:8000/storage/${materi.gambar_path}`} 
                alt={materi.judul}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="materi-detail-header">
            <div className="materi-detail-header-top">
              <div className="materi-detail-badge">
                <span className="badge-icon">{getKategoriIcon(materi.kategori)}</span>
                <span className="badge-text">{materi.kategori.charAt(0).toUpperCase() + materi.kategori.slice(1)}</span>
              </div>
              {canEditOrDelete() && (
                <div className="materi-detail-actions">
                  <button 
                    className="materi-edit-btn" 
                    onClick={() => setIsEditModalOpen(true)}
                    disabled={isDeleting}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M21.731 2.269a2.625 2.625 0 00-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 000-3.712zM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 00-1.32 2.214l-.8 2.685a.75.75 0 00.933.933l2.685-.8a5.25 5.25 0 002.214-1.32L19.513 8.2z" />
                    </svg>
                    <span>Edit</span>
                  </button>
                  <button 
                    className="materi-delete-btn" 
                    onClick={handleDelete}
                    disabled={isDeleting}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 10-1.5.058l.347 9a.75.75 0 101.499-.058l-.346-9zm5.48.058a.75.75 0 10-1.498-.058l-.347 9a.75.75 0 001.5.058l.345-9z" clipRule="evenodd" />
                    </svg>
                    <span>{isDeleting ? "Menghapus..." : "Hapus"}</span>
                  </button>
                </div>
              )}
            </div>
            <h1 className="materi-detail-title">{materi.judul}</h1>
            <div className="materi-detail-meta">
              <div className="materi-detail-author">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                </svg>
                <span>{materi.user?.name || "Unknown"}</span>
              </div>
              <div className="materi-detail-date">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z" clipRule="evenodd" />
                </svg>
                <span>{formatDate(materi.created_at)}</span>
              </div>
            </div>
          </div>

          <div className="materi-detail-content">
            <div 
              className="materi-detail-text" 
              dangerouslySetInnerHTML={{ 
                __html: materi.konten.replace(/\n/g, '<br />')
              }} 
            />
          </div>
        </article>
      </div>

      {materi && (
        <TambahMateriModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          kategori={materi.kategori}
          onSuccess={handleEditSuccess}
          materiData={materi}
          mode="edit"
        />
      )}
    </main>
  );
}

export default MateriDetailPage;

