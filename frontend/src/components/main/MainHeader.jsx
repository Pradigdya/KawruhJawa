import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext.jsx";
import ProfileDropdown from "../ui/ProfileDropdown.jsx";

function MainHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user } = useAuth();
  const brandLogo = "/assets/wayang.png";

  const handleAvatarClick = () => {
    setIsDropdownOpen((prev) => !prev);
  };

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
    <header className="main-header">
      <div className="brand-identity">
        <img src={brandLogo} alt="KawruhJawa" width={64} height={64} />
        <h1>KawruhJawa</h1>
      </div>
      <div className="profile-container">
        <div
          className={`avatar avatar-gradient ${isDropdownOpen ? "active" : ""}`}
          style={{ width: 48, height: 48 }}
          onClick={handleAvatarClick}
        >
          {user ? getInitials(user.name) : "U"}
        </div>
        <ProfileDropdown isOpen={isDropdownOpen} onClose={() => setIsDropdownOpen(false)} />
      </div>
    </header>
  );
}

export default MainHeader;


