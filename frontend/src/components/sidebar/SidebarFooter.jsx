function SidebarFooter({ theme, onThemeToggle }) {
  return (
    <div className="sidebar-footer">
      <button
        className={`theme-toggle-btn ${theme === "light" ? "active" : ""}`}
        onClick={onThemeToggle}
        type="button"
        aria-label="Toggle theme"
      >
        <span className={theme === "light" ? "active" : ""}>Light</span>
        <span className="separator">&bull;</span>
        <span className={theme === "dark" ? "active" : ""}>Dark</span>
      </button>
    </div>
  );
}

export default SidebarFooter;


