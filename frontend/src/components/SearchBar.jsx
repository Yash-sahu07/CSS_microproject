import "../styles/SearchBar.css";

function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="search-bar-container">
      <input
        type="text"
        className="search-bar"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <span className="search-icon">🔍</span>
    </div>
  );
}

export default SearchBar;
