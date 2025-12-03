function MateriSearchBar({ value, onChange, placeholder = "Cari materi..." }) {
  return (
    <div className="materi-search">
      <div className="materi-search-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M11 3a8 8 0 105.293 14.293l3.354 3.354a1 1 0 101.414-1.414l-3.354-3.354A8 8 0 0011 3z" />
        </svg>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default MateriSearchBar;


