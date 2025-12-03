import { useAuth } from "../../contexts/AuthContext.jsx";

function SidebarHeader({ onToggle }) {
  const { user } = useAuth();

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="sidebar-header">
      <div className="avatar avatar-gradient" style={{ width: 52, height: 52 }}>
        {user ? getInitials(user.name) : "U"}
      </div>
      <div className="user-info">
        <span>Hi,</span>
        <strong>{user ? user.name : "User"}</strong>
      </div>
      <button className="sidebar-toggle-btn" type="button" onClick={onToggle} title="Sembunyikan Sidebar">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}

export default SidebarHeader;


