import MainHeader from "../components/main/MainHeader.jsx";

function GuruDashboardPage({ isSidebarOpen }) {
  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="detail-page">
        <div className="detail-header">
          <div className="detail-icon">👨‍🏫</div>
          <h1 className="detail-title">Dashboard Guru</h1>
          <p className="detail-subtitle">Halaman ini akan segera tersedia</p>
        </div>
        <div className="detail-content">
          <p>Fitur untuk guru sedang dalam pengembangan...</p>
        </div>
      </div>
    </main>
  );
}

export default GuruDashboardPage;

