function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-card">
        <div className="topbar-pill">
          <span className="topbar-icon">U</span>
          <span>Hi, Shopper</span>
        </div>
        <button className="topbar-pill topbar-action" type="button" aria-label="Open cart">
          <span className="topbar-icon">C</span>
          <span>Cart</span>
        </button>
      </div>
    </div>
  )
}

export default TopBar
