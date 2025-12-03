import { useState } from "react";
import MainHeader from "../components/main/MainHeader.jsx";

function AboutPage({ isSidebarOpen }) {
  const [showVisiMisi, setShowVisiMisi] = useState(false);

  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <div className="about-page">
        <div className="about-header">
          <h1 className="about-title">Babagan Kita</h1>
          <p className="about-subtitle">
            Nguri-uri kabudayan Jawa kanthi cara modern lan nyenengake.
          </p>
        </div>

        <div className="about-card">
          <div className="about-card-header">
            <h2 className="about-card-title">
              {showVisiMisi ? "Visi & Misi" : "Babagan Kita"}
            </h2>
          </div>
          <div className="about-card-content">
            <div className="about-card-image">
              <img src="/assets/wayang.png" alt="Wayang Kulit" />
            </div>

            <div className="about-card-text">
              {!showVisiMisi ? (
                <>
                  <p>
                    Sistem Jawa Learning (SIJAWIR) minangka platform pembelajaran
                    interaktif sing dirancang kanggo ngenalake lan nguri-uri warisan
                    budaya Jawa liwat teknologi modern. Platform iki nyedhiyakake sarana
                    kanggo sinau basa Jawa, aksara Jawa, sastra, lan budaya Jawa kanthi
                    cara sing gampang, praktis, lan interaktif.
                  </p>
                  <p>
                    Budaya Jawa ora mung kudu dipelajari, nanging uga kudu dirasakake.
                    Kabeh materi lan latihan ing SIJAWIR dirancang kanthi unsur budaya,
                    ilustrasi, lan makna sing jero kanggo mbantu pangguna ngerti lan
                    ngerasakake semangat budaya Jawa kanthi sejati.
                  </p>
                </>
              ) : (
                <div className="about-visi-misi">
                  <div className="visi-misi-section">
                    <h3 className="visi-misi-subtitle">Subbagian: Visi & Misi</h3>
                  </div>
                  <div className="visi-misi-section">
                    <h3 className="visi-misi-subtitle">Visi</h3>
                    <p className="visi-misi-content">
                      Nggawe generasi enom sing tresna lan bangga marang basa lan kabudayan
                      Jawa, kanthi pendekatan digital sing inovatif.
                    </p>
                  </div>
                  <div className="visi-misi-section">
                    <h3 className="visi-misi-subtitle">Misi</h3>
                    <ul className="visi-misi-list">
                      <li>Nglestarèkaké basa lan budaya Jawa kanthi platform digital.</li>
                      <li>Nyedhiyakake materi lan latihan interaktif sing nyenengake.</li>
                      <li>
                        Nggabungaké teknologi lan unsur seni Jawa supaya sinau dadi luwih makna.
                      </li>
                      <li>Ngraketaké komunitas sinau Jawa saka macem-macem latar.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="about-card-footer">
            {!showVisiMisi ? (
              <button className="about-continue-btn" onClick={() => setShowVisiMisi(true)}>
                Lanjutan
              </button>
            ) : (
              <button className="about-continue-btn" onClick={() => setShowVisiMisi(false)}>
                Kembali
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default AboutPage;


