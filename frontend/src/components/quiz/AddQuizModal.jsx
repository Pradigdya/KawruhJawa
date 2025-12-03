import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext.jsx";

const CATEGORY_OPTIONS = [
  { value: "kosakata", label: "Kosakata" },
  { value: "punokawan", label: "Punokawan" },
  { value: "tatabasa", label: "Tatabasa" },
  { value: "budaya", label: "Budaya" },
];

const defaultQuestion = () => ({
  question: "",
  options: ["", "", "", ""],
  correctIndex: 0,
});

const API_URL = "http://localhost:8000/api";

function AddQuizModal({ isOpen, onClose, onSave }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "kosakata",
    duration: 5,
  });
  const [questions, setQuestions] = useState([defaultQuestion()]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleModalClose = () => {
    if (loading) return;
    resetForm();
    onClose?.();
  };

  if (!isOpen) return null;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "duration" ? Number(value) : value,
    }));
  };

  const handleQuestionChange = (index, key, value) => {
    setQuestions((prev) =>
      prev.map((question, idx) =>
        idx === index
          ? {
              ...question,
              [key]: value,
            }
          : question
      )
    );
  };

  const handleOptionChange = (qIndex, optionIndex, value) => {
    setQuestions((prev) =>
      prev.map((question, idx) =>
        idx === qIndex
          ? {
              ...question,
              options: question.options.map((option, optIdx) =>
                optIdx === optionIndex ? value : option
              ),
            }
          : question
      )
    );
  };

  const addQuestion = () => {
    setQuestions((prev) => [...prev, defaultQuestion()]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) return;
    setQuestions((prev) => prev.filter((_, idx) => idx !== index));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "kosakata",
      duration: 5,
    });
    setQuestions([defaultQuestion()]);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Judul dan deskripsi harus diisi.");
      return;
    }

    for (const question of questions) {
      if (!question.question.trim()) {
        setError("Setiap pertanyaan harus memiliki teks.");
        return;
      }
      if (question.options.some((option) => !option.trim())) {
        setError("Setiap opsi jawaban harus diisi.");
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        duration: formData.duration || 5,
        questions: questions.map((question) => ({
          question: question.question.trim(),
          options: question.options.map((option, idx) => ({
            text: option.trim(),
            is_correct: idx === question.correctIndex,
          })),
        })),
      };

      const response = await fetch(`${API_URL}/quizzes`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        onSave?.(data.data);
        resetForm();
        onClose?.();
      } else {
        setError(data.message || "Terjadi kesalahan saat menyimpan kuis.");
      }
    } catch (err) {
      console.error("Failed to create quiz:", err);
      setError("Terjadi kesalahan saat menyimpan kuis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={handleModalClose}>
      <div className="modal-content modal-content-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Tambah Quiz</h2>
          <button className="modal-close-btn" onClick={handleModalClose}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="modal-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="quiz-title">Judul Quiz</label>
            <input
              id="quiz-title"
              name="title"
              type="text"
              placeholder="Masukkan judul quiz"
              value={formData.title}
              onChange={handleFormChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="quiz-description">Deskripsi</label>
            <textarea
              id="quiz-description"
              name="description"
              rows="3"
              placeholder="Tuliskan deskripsi singkat quiz"
              value={formData.description}
              onChange={handleFormChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="quiz-category">Kategori</label>
              <select
                id="quiz-category"
                name="category"
                value={formData.category}
                onChange={handleFormChange}
                disabled={loading}
              >
                {CATEGORY_OPTIONS.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="quiz-duration">Durasi (menit)</label>
              <input
                id="quiz-duration"
                name="duration"
                type="number"
                min="1"
                max="60"
                value={formData.duration}
                onChange={handleFormChange}
                disabled={loading}
              />
            </div>
          </div>

          <div className="quiz-question-editor">
            <div className="question-editor-header">
              <h3>Daftar Pertanyaan</h3>
              <button type="button" className="ghost-btn" onClick={addQuestion} disabled={loading}>
                + Tambah Pertanyaan
              </button>
            </div>

            {questions.map((question, index) => (
              <div key={`question-${index}`} className="question-editor-item">
                <div className="question-editor-header-row">
                  <span>Pertanyaan {index + 1}</span>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      className="ghost-btn danger"
                      onClick={() => removeQuestion(index)}
                      disabled={loading}
                    >
                      Hapus
                    </button>
                  )}
                </div>

                <textarea
                  rows="2"
                  placeholder="Tuliskan pertanyaan..."
                  value={question.question}
                  onChange={(e) => handleQuestionChange(index, "question", e.target.value)}
                  disabled={loading}
                  required
                />

                <div className="question-options-editor">
                  {question.options.map((option, optionIndex) => (
                    <div key={`option-${index}-${optionIndex}`} className="option-editor-row">
                      <label>
                        <input
                          type="radio"
                          name={`correct-${index}`}
                          value={optionIndex}
                          checked={question.correctIndex === optionIndex}
                          onChange={() => handleQuestionChange(index, "correctIndex", optionIndex)}
                          disabled={loading}
                        />
                        <span>Jawaban {String.fromCharCode(65 + optionIndex)}</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Isi jawaban"
                        value={option}
                        onChange={(e) => handleOptionChange(index, optionIndex, e.target.value)}
                        disabled={loading}
                        required
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="modal-footer">
            <button type="button" className="modal-cancel-btn" onClick={handleModalClose} disabled={loading}>
              Batal
            </button>
            <button type="submit" className="modal-submit-btn" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Quiz"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddQuizModal;

