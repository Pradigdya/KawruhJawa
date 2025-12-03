import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";

function ProfileDropdown({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div className={`profile-dropdown ${isOpen ? "show" : ""}`} ref={dropdownRef}>
      <div className="profile-dropdown-header">
        <div className="profile-info">
          <div className="profile-name">{user.name}</div>
          <div className="profile-email">{user.email}</div>
        </div>
      </div>
      <div className="profile-dropdown-menu">
        <a href="#" className="dropdown-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
          </svg>
          <span>Profil Saya</span>
        </a>
        <a href="#" className="dropdown-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
            <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
          </svg>
          <span>Dashboard</span>
        </a>
        <a href="#" className="dropdown-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M4.5 4.125A2.625 2.625 0 017.125 1.5h9.75a2.625 2.625 0 012.625 2.625v15.75A2.625 2.625 0 0116.875 22.5h-9.75a2.625 2.625 0 01-2.625-2.625V4.125zM7.5 6a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9zm-.75 4.5A.75.75 0 017.5 9.75h9a.75.75 0 010 1.5h-9a.75.75 0 01-.75-.75zm.75 2.25a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9z" clipRule="evenodd" />
          </svg>
          <span>Materi</span>
        </a>
        <a href="#" className="dropdown-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M12.47 2.22a.75.75 0 00-.94 0L8.03 5.22A.75.75 0 008.53 6.5H11.25v11.25a.75.75 0 001.5 0V6.5h2.72a.75.75 0 00.5-1.28l-3.5-3.01zM3.75 9A.75.75 0 014.5 8.25h1.5a.75.75 0 010 1.5H4.5A.75.75 0 013.75 9zm0 4.5a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zm0 4.5a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zm15 0a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM19.5 12a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5h-1.5zm.75-3.75a.75.75 0 010-1.5h1.5a.75.75 0 010 1.5h-1.5z" clipRule="evenodd" />
          </svg>
          <span>Quiz</span>
        </a>
        <div className="dropdown-divider"></div>
        <button
          type="button"
          className="dropdown-item"
          onClick={async () => {
            await logout();
            navigate("/login");
            onClose();
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 006 5.25v13.5a1.5 1.5 0 001.5 1.5h9a1.5 1.5 0 001.5-1.5V15a.75.75 0 011.5 0v3.75a3 3 0 01-3 3h-9a3 3 0 01-3-3V5.25a3 3 0 013-3h9a3 3 0 013 3V9a.75.75 0 01-1.5 0V5.25a1.5 1.5 0 00-1.5-1.5h-9zm5.03 4.72a.75.75 0 010 1.06l-1.72 1.72h10.94a.75.75 0 010 1.5H10.81l1.72 1.72a.75.75 0 11-1.06 1.06l-3-3a.75.75 0 010-1.06l3-3a.75.75 0 011.06 0z" clipRule="evenodd" />
          </svg>
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}

export default ProfileDropdown;

