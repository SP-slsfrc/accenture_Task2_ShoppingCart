import { useProductCatalog } from '../state/ProductCatalogContext'

function Sidebar() {
  const { productCount, categoryCounts } = useProductCatalog()
  const categoryEntries = Object.entries(categoryCounts).sort((a, b) => a[0].localeCompare(b[0]))

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-mark">*</span>
        <div>
          <p className="sidebar-title">PopMart</p>
          <p className="sidebar-subtitle">Product catalog</p>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">All products</p>
        <div className="sidebar-link sidebar-summary">
          <span>Total catalog</span>
          <span className="sidebar-count">{productCount}</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">Categories</p>
        <div className="sidebar-chips">
          {categoryEntries.length ? (
            categoryEntries.map(([category, count]) => (
              <span key={category} className="sidebar-pill">
                <span className="pill-icon">#</span>
                <span className="pill-name">{category}</span>
                <span className="pill-count">{count}</span>
              </span>
            ))
          ) : (
            <span className="sidebar-chip">Loading categories...</span>
          )}
        </div>
      </div>

    </aside>
  )
}

export default Sidebar
