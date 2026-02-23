function SkeletonGrid({ count = 8 }) {
  const items = Array.from({ length: count }, (_, index) => index)

  return (
    <section className="product-grid fade-up">
      {items.map((item) => (
        <div key={item} className="product-card skeleton-card">
          <div className="skeleton-media" />
          <div className="skeleton-line short" />
          <div className="skeleton-line" />
          <div className="skeleton-line price" />
        </div>
      ))}
    </section>
  )
}

export default SkeletonGrid
