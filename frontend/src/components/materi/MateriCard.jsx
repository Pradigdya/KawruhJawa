import { Link } from "react-router-dom";

function MateriCard({ id, title, description, icon }) {
  const getRoutePath = (materiId) => {
    const routes = {
      kosakata: "/materi/kosakata",
      punokawan: "/materi/punokawan",
      tatabasa: "/materi/tatabasa",
      budaya: "/materi/budaya",
    };
    return routes[materiId] || "/materi";
  };

  return (
    <div className="materi-card">
      <div className="materi-card-icon">{icon}</div>
      <h3 className="materi-card-title">{title}</h3>
      <p className="materi-card-description">{description}</p>
      <Link to={getRoutePath(id)} className="materi-card-button">
        Lihat selengkapnya
      </Link>
    </div>
  );
}

export default MateriCard;

