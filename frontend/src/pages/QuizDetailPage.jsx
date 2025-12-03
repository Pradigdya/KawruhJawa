import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import MainHeader from "../components/main/MainHeader.jsx";

const API_URL = "http://localhost:8000/api";

const FORMAT_TIME = (seconds) => {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
};

function QuizDetailPage({ isSidebarOpen }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [result, setResult] = useState(null);

  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_URL}/quizzes/${id}`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });
        if (response.ok) {
          const data = await response.json();
          setQuiz(data.data);
        } else if (response.status === 404) {
          setQuiz(null);
          setError("Quiz tidak ditemukan.");
        } else if (response.status === 401) {
          setError("Sesi berakhir. Silakan login kembali.");
        } else {
          setError("Gagal memuat quiz.");
        }
      } catch (err) {
        console.error("Failed to fetch quiz:", err);
        setError("Terjadi kesalahan jaringan saat memuat quiz.");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  useEffect(() => {
    if (!isStarted || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isStarted, timeLeft]);

  const handleStart = () => {
    if (!quiz) return;
    setIsStarted(true);
    setIsFinished(false);
    setResult(null);
    setAnswers({});
    setTimeLeft((quiz.duration || 5) * 60);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnswerSelect = (questionId, optionId) => {
    if (!isStarted || isFinished) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleFinish = (isAuto = false) => {
    if (!quiz) return;
    const totalQuestions = quiz.questions.length;
    const correctAnswers = quiz.questions.reduce((count, question) => {
      const correctOption = question.options.find((option) => option.is_correct);
      if (correctOption && answers[question.id] === correctOption.id) {
        return count + 1;
      }
      return count;
    }, 0);

    setIsFinished(true);
    setIsStarted(false);
    setResult({
      correct: correctAnswers,
      total: totalQuestions,
      percentage: Math.round((correctAnswers / totalQuestions) * 100),
      autoFinished: isAuto,
    });
  };

  const progress = useMemo(() => {
    if (!quiz) return 0;
    return Math.round((Object.keys(answers).length / quiz.questions.length) * 100);
  }, [answers, quiz]);

  if (loading) {
    return (
      <main className={classes.join(" ")}>
        <MainHeader />
        <div className="detail-page">
          <div className="materi-loading">
            <div className="loading-spinner"></div>
            <p>Memuat quiz...</p>
          </div>
        </div>
      </main>
    );
  }

  if (!quiz) {
    return (
      <main className={classes.join(" ")}>
        <MainHeader />
        <div className="detail-page">
          <div className="materi-empty">
            <div className="empty-icon">🤷‍♂️</div>
            <h3>Quiz tidak ditemukan</h3>
            <p>{error || "Kuis yang kamu buka tidak tersedia atau telah dihapus."}</p>
            <Link to="/quiz" className="back-to-materi-btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Kembali ke Daftar Quiz</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="quiz-detail-page">
        <Link to="/quiz" className="back-to-materi-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>Kembali ke Daftar Quiz</span>
        </Link>

        <section className="quiz-detail-card">
          <header className="quiz-detail-header">
            <h1>{quiz.title}</h1>
            <p>{quiz.description}</p>
            <div className="quiz-detail-meta">
              <div className="quiz-meta-item">
                <span>🕒</span>
                <div>
                  <strong>Durasi</strong>
                  <p>{quiz.duration} menit</p>
                </div>
              </div>
              <div className="quiz-meta-item">
                <span>❓</span>
                <div>
                  <strong>Total Soal</strong>
                  <p>{quiz.questions.length} pertanyaan</p>
                </div>
              </div>
              <div className="quiz-meta-item">
                <span>👨‍🏫</span>
                <div>
                  <strong>Pengajar</strong>
                  <p>{quiz.createdBy || "Guru KawruhJawa"}</p>
                </div>
              </div>
            </div>
          </header>

          {!isStarted && !isFinished && (
            <div className="quiz-start-area">
              <h3>Siap untuk mulai?</h3>
              <p>
                Setelah klik mulai, timer akan berjalan otomatis selama {quiz.duration} menit. Pastikan kamu
                menjawab semua soal sebelum waktu habis.
              </p>
              <button className="quiz-start-btn primary" onClick={handleStart}>
                Mulai Quiz Sekarang
              </button>
            </div>
          )}

          {isFinished && result && (
            <div className="quiz-result-card">
              <h3>Hasil Quiz</h3>
              <p>
                Kamu menjawab benar {result.correct} dari {result.total} soal ({result.percentage}%).
                {result.autoFinished && " Waktu telah habis."}
              </p>
              <div className="quiz-result-actions">
                <button className="quiz-start-btn ghost" onClick={() => navigate("/quiz")}>
                  Kembali ke Daftar Quiz
                </button>
                <button className="quiz-start-btn primary" onClick={handleStart}>
                  Ulangi Quiz
                </button>
              </div>
            </div>
          )}

          {isStarted && (
            <div className="quiz-session">
              <div className="quiz-session-header">
                <div className="quiz-timer">
                  <span>Timer</span>
                  <strong className={timeLeft <= 30 ? "warning" : ""}>{FORMAT_TIME(timeLeft)}</strong>
                </div>
                <div className="quiz-progress-meta">
                  <span>{Object.keys(answers).length} / {quiz.questions.length} soal dijawab</span>
                  <div className="quiz-progress-bar">
                    <div style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>

              <div className="quiz-questions">
                {quiz.questions.map((question, index) => (
                  <div key={question.id} className="quiz-question">
                    <div className="question-text">
                      {index + 1}. {question.question}
                    </div>
                    <div className="question-options">
                      {question.options.map((option, optionIndex) => {
                        const optionLabel = String.fromCharCode(65 + optionIndex);
                        const isSelected = answers[question.id] === option.id;
                        return (
                          <label
                            key={option.id}
                            className={`question-option ${isSelected ? "selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name={`question-${question.id}`}
                              value={option.id}
                              checked={isSelected}
                              onChange={() => handleAnswerSelect(question.id, option.id)}
                              disabled={!isStarted}
                            />
                            <span className="option-label">{optionLabel}.</span>
                            <span className="option-text">{option.text}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="quiz-card-footer">
                <div className="quiz-progress">
                  {Object.keys(answers).length} dari {quiz.questions.length} soal terjawab
                </div>
                <button className="quiz-continue-btn" onClick={() => handleFinish(false)}>
                  Selesaikan Quiz
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default QuizDetailPage;

