import { Link } from 'react-router-dom'

const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)

function ProductCard({ product }) {
  const imageSrc = product.thumbnail ?? product.images?.[0]

  return (
    <article className="product-card">
      <Link className="product-link" to={`/products/${product.id}`}>
        <div className="product-image">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={product.title}
              loading="eager"
              decoding="async"
            />
          ) : (
            <div className="image-placeholder">No image</div>
          )}
        </div>
        <div className="product-details">
          <div className="product-category">{product.category}</div>
          <h3 className="product-title">{product.title}</h3>
          <div className="product-price">{formatPrice(product.price)}</div>
        </div>
      </Link>
    </article>
  )
}

export default ProductCard
