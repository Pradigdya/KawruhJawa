import MainHeader from "./MainHeader.jsx";
import HeroSection from "./HeroSection.jsx";
import ServicesCard from "./ServicesCard.jsx";

function MainContent({ isSidebarOpen }) {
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

export default MainContent;


