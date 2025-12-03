import MainHeader from "../components/main/MainHeader.jsx";
import HeroSection from "../components/main/HeroSection.jsx";
import ServicesCard from "../components/main/ServicesCard.jsx";

function DashboardPage({ isSidebarOpen }) {
  const classes = ["main-content"];
  if (!isSidebarOpen) {
    classes.push("sidebar-hidden");
  }

  return (
    <main className={classes.join(" ")}>
      <MainHeader />
      <HeroSection />
      <ServicesCard />
    </main>
  );
}

export default DashboardPage;

