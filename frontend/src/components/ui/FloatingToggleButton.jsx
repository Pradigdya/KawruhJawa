function FloatingToggleButton({ isVisible, onToggle }) {
  return (
    <div className={`floating-toggle-btn ${isVisible ? "show" : ""}`}>
      <button type="button" onClick={onToggle}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M4.5 6.75A.75.75 0 015.25 6h13.5a.75.75 0 010 1.5H5.25A.75.75 0 014.5 6.75zm0 5.25a.75.75 0 01.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zm.75 4.5a.75.75 0 000 1.5h13.5a.75.75 0 000-1.5H5.25z"
            clipRule="evenodd"
          />
        </svg>
        Menu
      </button>
    </div>
  );
}

export default FloatingToggleButton;


