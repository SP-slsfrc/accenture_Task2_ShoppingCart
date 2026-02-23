function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <div className="search-input">
        <span className="search-icon">🔍</span>
        <input
          type="search"
          placeholder="Search by title or category..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Search products by title"
        />
      </div>
      {value ? (
        <button type="button" className="clear-button" onClick={() => onChange('')}>
          Clear
        </button>
      ) : null}
    </div>
  )
}

export default SearchBar
