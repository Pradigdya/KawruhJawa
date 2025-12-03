import MainHeader from "../components/main/MainHeader.jsx";
import MateriCard from "../components/materi/MateriCard.jsx";

const MATERI_DATA = [
  {
    id: "kosakata",
    title: "Kosakata",
    description: "Daftar kata dalam bahasa jawa",
    icon: "📚",
  },
  {
    id: "punokawan",
    title: "Punokawan",
    description: "Pengenalan nama - nama wayang",
    icon: "🎭",
  },
  {
    id: "tatabasa",
    title: "Tatabasa",
    description: "Abdjab ajaran dalam bahasa jawa",
    icon: "📖",
  },
  {
    id: "budaya",
    title: "Budaya",
    description: "Pengenalan budaya dan sejarah jawa",
    icon: "🏛️",
  },
];

function MateriPage({ isSidebarOpen }) {
  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="materi-page">
        <div className="materi-header">
          <h1 className="materi-title">Materi</h1>
          <p className="materi-subtitle">Pelajari Kosakata, tata bahasa, dan budaya jawa</p>
        </div>
        <div className="materi-grid">
          {MATERI_DATA.map((materi) => (
            <MateriCard key={materi.id} {...materi} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default MateriPage;

