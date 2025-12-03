import MainHeader from "../components/main/MainHeader.jsx";

const buildConicGradient = (segments) => {
  let cumulative = 0;
  return `conic-gradient(${segments
    .map((segment) => {
      const start = cumulative;
      cumulative += segment.value;
      return `${segment.color} ${start}% ${cumulative}%`;
    })
    .join(", ")})`;
};

function AdminDashboardPage({ isSidebarOpen }) {
  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  const summaryCards = [
    {
      id: "murid",
      title: "Top 3 Murid",
      subtitle: "Aktif minggu ini",
      type: "pie",
      segments: [
        { label: "Aksara", value: 60, color: "#FF6B6B" },
        { label: "Tata Basa", value: 25, color: "#FFD166" },
        { label: "Budaya", value: 15, color: "#4ECDC4" },
      ],
    },
    {
      id: "guru",
      title: "Top 3 Guru",
      subtitle: "Rating tertinggi",
      type: "pie",
      segments: [
        { label: "Dewi", value: 48, color: "#7C3AED" },
        { label: "Rama", value: 32, color: "#F97316" },
        { label: "Sinta", value: 20, color: "#2DD4BF" },
      ],
    },
    {
      id: "total-user",
      title: "Total User",
      subtitle: "24 jam terakhir",
      type: "stat",
      value: "2.489",
      trend: "+6.2%",
      legend: [
        { label: "Murid", percent: 68, color: "#FB7185" },
        { label: "Guru", percent: 22, color: "#34D399" },
        { label: "Admin", percent: 10, color: "#60A5FA" },
      ],
    },
    {
      id: "kelas",
      title: "Kelas Aktif",
      subtitle: "Semester berjalan",
      type: "stat",
      value: "86",
      trend: "+12 kelas",
      legend: [
        { label: "Bahasa", percent: 45, color: "#F472B6" },
        { label: "Budaya", percent: 30, color: "#FBBF24" },
        { label: "Sastra", percent: 25, color: "#C084FC" },
      ],
    },
  ];

  const growthStats = [
    { label: "Jan", value: 42 },
    { label: "Feb", value: 48 },
    { label: "Mar", value: 54 },
    { label: "Apr", value: 57 },
    { label: "Mei", value: 63 },
    { label: "Jun", value: 71 },
  ];

  const activityTimeline = [
    { time: "09:24", title: "Guru baru mendaftar", desc: "Rahayu Puspa - Bahasa" },
    { time: "10:02", title: "Materi disetujui", desc: "Tradisi Nyadran" },
    { time: "11:17", title: "Kelas baru dibuat", desc: "Aksara Dasar batch 04" },
    { time: "13:45", title: "Laporan masuk", desc: "Konten tidak sesuai" },
  ];

  const pendingApprovals = [
    { name: "Galih Pradana", role: "Guru Budaya", status: "Verifikasi ijazah" },
    { name: "Nisa Alvira", role: "Guru Sastra", status: "Review portofolio" },
    { name: "Arif Hidayat", role: "Guru Aksara", status: "Dokumen tambahan" },
  ];

  const quickStats = [
    { label: "User aktif harian", value: "1.128", diff: "+14%" },
    { label: "Tiket bantuan", value: "23", diff: "5 prioritas" },
    { label: "Konten terjadwal", value: "42", diff: "2 menunggu" },
  ];

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <section className="admin-dashboard">
        <header className="admin-dashboard__header">
          <div>
            <p className="admin-dashboard__eyebrow">KawruhJawa Admin</p>
            <h1>Analytics</h1>
            <p>Monitor aktivitas murid, kinerja guru, dan kesehatan konten secara real-time.</p>
          </div>
          <div className="admin-dashboard__actions">
            <button type="button" className="ghost-btn">Export CSV</button>
            <select defaultValue="7d">
              <option value="24h">24 jam</option>
              <option value="7d">7 hari</option>
              <option value="30d">30 hari</option>
            </select>
          </div>
        </header>

        <div className="admin-summary-grid">
          {summaryCards.map((card) => (
            <article key={card.id} className="admin-card">
              <div className="admin-card__header">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
              {card.type === "pie" && (
                <div className="admin-card__pie">
                  <div className="pie-visual" style={{ background: buildConicGradient(card.segments) }} />
                  <div className="admin-card__legend">
                    {card.segments.map((segment) => (
                      <span key={segment.label}>
                        <i style={{ backgroundColor: segment.color }} />
                        {segment.label}&nbsp;{segment.value}%
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {card.type === "stat" && (
                <div className="admin-card__stat">
                  <div>
                    <strong>{card.value}</strong>
                    <span className="admin-chip">{card.trend}</span>
                  </div>
                  <div className="admin-card__legend">
                    {card.legend.map((item) => (
                      <span key={item.label}>
                        <i style={{ backgroundColor: item.color }} />
                        {item.label}&nbsp;{item.percent}%
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="admin-panel-row">
          <article className="admin-panel admin-panel--wide">
            <header>
              <div>
                <p>Pertumbuhan user</p>
                <h2>Total 6 bulan</h2>
              </div>
              <span className="admin-chip positive">+18% dibanding periode lalu</span>
            </header>
            <div className="admin-chart__bars">
              {growthStats.map((item) => (
                <div key={item.label} className="admin-bar">
                  <div className="admin-bar__value" style={{ height: `${item.value}%` }} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="admin-panel admin-panel--stacked">
            <header>
              <p>Status sistem</p>
              <h2>Kesehatan platform</h2>
            </header>
            <ul className="admin-status-list">
              {quickStats.map((stat) => (
                <li key={stat.label}>
                  <span>{stat.label}</span>
                  <div>
                    <strong>{stat.value}</strong>
                    <small>{stat.diff}</small>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="admin-grid">
          <article className="admin-panel">
            <header>
              <p>Aktivitas terbaru</p>
              <h2>Timeline hari ini</h2>
            </header>
            <ul className="admin-timeline">
              {activityTimeline.map((item, index) => (
                <li key={`${item.title}-${index}`}>
                  <span className="time">{item.time}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="admin-panel">
            <header>
              <p>Perlu tindakan</p>
              <h2>Menunggu persetujuan</h2>
            </header>
            <ul className="admin-approvals">
              {pendingApprovals.map((item) => (
                <li key={item.name}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.role}</p>
                  </div>
                  <span>{item.status}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="admin-panel admin-panel--wide">
            <header>
              <p>Distribusi konten</p>
              <h2>Modul populer</h2>
            </header>
            <div className="admin-modules">
              {["Aksara Dasar", "Wayang & Punokawan", "Tembang Tradisional", "Filosofi Jawa"].map((module, idx) => (
                <div key={module} className="module-card">
                  <h3>{module}</h3>
                  <p>{idx === 0 ? "1.420 murid aktif" : idx === 1 ? "1.126 murid aktif" : idx === 2 ? "958 murid aktif" : "802 murid aktif"}</p>
                  <span className="admin-chip ghost">{idx === 0 ? "+32%" : idx === 1 ? "+18%" : idx === 2 ? "+9%" : "+6%"}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboardPage;

