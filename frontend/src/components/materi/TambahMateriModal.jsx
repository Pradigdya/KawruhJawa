import { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext.jsx";

const API_URL = "http://localhost:8000/api";

function TambahMateriModal({ isOpen, onClose, kategori, onSuccess, materiData = null, mode = "create" }) {
  const { user } = useAuth();
  const isEditMode = mode === "edit" && materiData;
  
  const [formData, setFormData] = useState({
    judul: "",
    konten: "",
    kategori: kategori || "kosakata",
    gambar: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (isEditMode && materiData && isOpen) {
      setFormData({
        judul: materiData.judul || "",
        konten: materiData.konten || "",
        kategori: materiData.kategori || kategori || "kosakata",
        gambar: null,
      });
      if (materiData.gambar_path) {
        setPreview(`http://localhost:8000/storage/${materiData.gambar_path}`);
      } else {
        setPreview(null);
      }
    } else if (!isEditMode && isOpen) {
      setFormData({
        judul: "",
        konten: "",
        kategori: kategori || "kosakata",
        gambar: null,
      });
      setPreview(null);
    }
  }, [isEditMode, materiData, kategori, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        gambar: file,
      }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("judul", formData.judul);
      formDataToSend.append("konten", formData.konten);
      formDataToSend.append("kategori", formData.kategori);
      if (formData.gambar) {
        formDataToSend.append("gambar", formData.gambar);
      }

      const url = isEditMode 
        ? `${API_URL}/materi/${materiData.id}`
        : `${API_URL}/materi`;

      if (isEditMode) {
        formDataToSend.append("_method", "PUT");
      }

      const response = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        setFormData({
          judul: "",
          konten: "",
          kategori: kategori || "kosakata",
          gambar: null,
        });
        setPreview(null);
        setError("");
        onSuccess?.();
        onClose();
      } else {
        if (data.errors) {
          const errorMessages = Object.values(data.errors).flat();
          setError(errorMessages.join(", "));
        } else {
          setError(data.message || (isEditMode ? "Gagal memperbarui materi" : "Gagal membuat materi"));
        }
      }
    } catch (err) {
      console.error(`Error ${isEditMode ? 'updating' : 'creating'} materi:`, err);
      setError("Terjadi kesalahan. Pastikan backend server berjalan.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      judul: "",
      konten: "",
      kategori: kategori || "kosakata",
      gambar: null,
    });
    setPreview(null);
    setError("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEditMode ? "Edit Materi" : "Tambah Materi"}</h2>
          <button className="modal-close-btn" onClick={handleClose}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="modal-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="judul">Judul Materi</label>
            <input
              type="text"
              id="judul"
              name="judul"
              value={formData.judul}
              onChange={handleChange}
              required
              placeholder="Masukkan judul materi"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="konten">Konten Materi</label>
            <textarea
              id="konten"
              name="konten"
              value={formData.konten}
              onChange={handleChange}
              required
              rows="6"
              placeholder="Masukkan konten materi..."
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="kategori">Kategori</label>
            <select
              id="kategori"
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="kosakata">Kosakata</option>
              <option value="punokawan">Punokawan</option>
              <option value="tatabasa">Tatabasa</option>
              <option value="budaya">Budaya</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="gambar">Gambar (Opsional)</label>
            {isEditMode && materiData?.gambar_path && !formData.gambar && (
              <p className="current-image-note">Gambar saat ini akan tetap digunakan jika tidak diubah</p>
            )}
            <input
              type="file"
              id="gambar"
              name="gambar"
              accept="image/*"
              onChange={handleFileChange}
              disabled={loading}
            />
            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Preview" />
                {isEditMode && formData.gambar && (
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, gambar: null }));
                      if (materiData?.gambar_path) {
                        setPreview(`http://localhost:8000/storage/${materiData.gambar_path}`);
                      } else {
                        setPreview(null);
                      }
                    }}
                  >
                    Hapus Gambar Baru
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="modal-cancel-btn" onClick={handleClose} disabled={loading}>
              Batal
            </button>
            <button type="submit" className="modal-submit-btn" disabled={loading}>
              {loading ? (isEditMode ? "Memperbarui..." : "Menyimpan...") : (isEditMode ? "Perbarui" : "Simpan")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TambahMateriModal;

