import SidebarHeader from "./SidebarHeader.jsx";
import SidebarNav from "./SidebarNav.jsx";
import SidebarFooter from "./SidebarFooter.jsx";

function Sidebar({ isOpen, onToggle, theme, onThemeToggle }) {
  return (
    <aside className={`sidebar ${!isOpen ? "hide" : ""}`}>
      <SidebarHeader onToggle={onToggle} />
      <SidebarNav />
      <SidebarFooter theme={theme} onThemeToggle={onThemeToggle} />
    </aside>
  );
}

export default Sidebar;


