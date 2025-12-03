import { useNavigate } from "react-router-dom";

function MateriCardItem({ materi }) {
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleClick = () => {
    navigate(`/materi/detail/${materi.id}`);
  };

  return (
    <article className="materi-card-item" onClick={handleClick}>
      {materi.gambar_path && (
        <div className="materi-card-image">
          <img 
            src={`http://localhost:8000/storage/${materi.gambar_path}`} 
            alt={materi.judul}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="materi-card-body">
        <div className="materi-card-header">
          <h3 className="materi-card-title">{materi.judul}</h3>
          <div className="materi-card-badge">
            {materi.kategori === 'kosakata' && '📚'}
            {materi.kategori === 'punokawan' && '🎭'}
            {materi.kategori === 'tatabasa' && '📖'}
            {materi.kategori === 'budaya' && '🏛️'}
          </div>
        </div>
        <div 
          className="materi-card-text" 
          dangerouslySetInnerHTML={{ 
            __html: materi.konten.replace(/\n/g, '<br />')
          }} 
        />
        <div className="materi-card-footer">
          <div className="materi-card-author">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
            </svg>
            <span>{materi.user?.name || "Unknown"}</span>
          </div>
          <div className="materi-card-date">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z" clipRule="evenodd" />
            </svg>
            <span>{formatDate(materi.created_at)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default MateriCardItem;

