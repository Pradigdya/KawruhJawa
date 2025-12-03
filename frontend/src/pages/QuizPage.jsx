import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MainHeader from "../components/main/MainHeader.jsx";
import MateriSearchBar from "../components/materi/MateriSearchBar.jsx";
import AddQuizModal from "../components/quiz/AddQuizModal.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

const API_URL = "http://localhost:8000/api";

const CATEGORY_META = {
  kosakata: { label: "Kosakata", icon: "📚" },
  punokawan: { label: "Punokawan", icon: "🎭" },
  tatabasa: { label: "Tatabasa", icon: "📖" },
  budaya: { label: "Budaya", icon: "🏛️" },
};

function QuizPage({ isSidebarOpen }) {
  const { user } = useAuth();
  const isGuruOrAdmin = user && (user.role === "guru" || user.role === "admin");
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/quizzes`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      if (response.ok) {
        const data = await response.json();
        setQuizzes(data.data || []);
      } else if (response.status === 401) {
        setError("Sesi berakhir. Silakan login kembali.");
      } else {
        setError("Gagal memuat daftar quiz.");
      }
    } catch (err) {
      console.error("Failed to fetch quizzes:", err);
      setError("Terjadi kesalahan jaringan saat memuat quiz.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuizSave = (newQuiz) => {
    setQuizzes((prev) => [newQuiz, ...prev]);
  };

  const filteredQuizzes = useMemo(() => {
    if (!searchQuery) return quizzes;
    const query = searchQuery.toLowerCase();
    return quizzes.filter(
      (quiz) =>
        quiz.title.toLowerCase().includes(query) ||
        quiz.description.toLowerCase().includes(query) ||
        CATEGORY_META[quiz.category]?.label.toLowerCase().includes(query)
    );
  }, [quizzes, searchQuery]);

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="quiz-page quiz-list-page">
        <div className="quiz-header">
          <div>
            <h1 className="quiz-title">Bank Quiz KawruhJawa</h1>
            <p className="quiz-subtitle">Pilih quiz favoritmu sesuai kategori dan mulai kerjakan dengan timer realtime.</p>
          </div>
          <div className="quiz-header-actions">
            <MateriSearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Cari quiz berdasarkan judul atau kategori..." />
            {isGuruOrAdmin && (
              <button className="tambah-materi-btn quiz-add-btn" onClick={() => setIsModalOpen(true)}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.398 1.083a.75.75 0 011.204 0l2.003 2.676a.75.75 0 00.564.312l3.356.174a.75.75 0 01.427 1.32l-2.545 2.12a.75.75 0 00-.243.71l.676 3.306a.75.75 0 01-1.11.807l-2.944-1.631a.75.75 0 00-.724 0l-2.944 1.63a.75.75 0 01-1.11-.806l.675-3.306a.75.75 0 00-.243-.71L5.048 5.565a.75.75 0 01.427-1.32l3.356-.174a.75.75 0 00.564-.312l2.003-2.676z" />
                  <path d="M6.25 13.5a.75.75 0 01.75.75v1h1a.75.75 0 010 1.5h-1v1a.75.75 0 01-1.5 0v-1h-1a.75.75 0 010-1.5h1v-1a.75.75 0 01.75-.75z" />
                </svg>
                <span>Tambah Quiz</span>
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="materi-loading">
            <div className="loading-spinner"></div>
            <p>Memuat quiz...</p>
          </div>
        ) : error ? (
          <div className="materi-empty">
            <div className="empty-icon">⚠️</div>
            <h3>Gagal memuat quiz</h3>
            <p>{error}</p>
            <button className="tambah-materi-btn" onClick={fetchQuizzes}>
              Coba Lagi
            </button>
          </div>
        ) : filteredQuizzes.length === 0 ? (
          <div className="materi-empty">
            <div className="empty-icon">🤔</div>
            <h3>Kuis tidak ditemukan</h3>
            <p>Coba gunakan kata kunci lain atau tambah kuis baru untuk kategori ini.</p>
          </div>
        ) : (
          <div className="quiz-grid">
            {filteredQuizzes.map((quiz) => (
              <article key={quiz.id} className="quiz-card-summary">
                <div className="quiz-card-cover">
                  <div className="quiz-icon">{CATEGORY_META[quiz.category]?.icon || "🎯"}</div>
                  <div className="quiz-category-chip">{CATEGORY_META[quiz.category]?.label || quiz.category}</div>
                </div>
                <div className="quiz-card-body">
                  <h3>{quiz.title}</h3>
                  <p>{quiz.description}</p>
                </div>
                <div className="quiz-card-footer">
                  <div className="quiz-meta">
                    <span>{quiz.questions.length} Soal</span>
                    <span>{quiz.duration} Menit</span>
                  </div>
                  <Link to={`/quiz/${quiz.id}`} className="quiz-start-btn">
                    Mulai Quiz
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <AddQuizModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleQuizSave}
      />
    </main>
  );
}

export default QuizPage;

