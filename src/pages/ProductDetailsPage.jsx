import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatusState from '../components/StatusState'

function ProductDetailsPage() {
  
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [details, setDetails] = useState([])

  const formatPrice = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value)

  const loadProduct = async () => {
    try {
      setStatus('loading')
      setErrorMessage('')
       
      const response = await fetch(`https://dummyjson.com/products/${productId}`)
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      const data = await response.json()
      setProduct(data)
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to fetch product.',
      )
    }
  }

  useEffect(() => {
    loadProduct()
  }, [productId])

  useEffect(() => {
    if (!product) return
    const imagesToPreload = product.images ?? []
    imagesToPreload.forEach((src) => {
      if (!src) return
      const image = new Image()
      image.src = src
    })
  }, [product])

  useEffect(() => {
    if (!product) {
      setDetails([])
      return
    }
    const dimensionText = product.dimensions
      ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}`
      : null

    const nextDetails = [
      ['Price', formatPrice(product.price)],
      ['Discount', product.discountPercentage ? `${product.discountPercentage}%` : null],
      ['Rating', product.rating],
      ['Stock', product.stock],
      ['Brand', product.brand],
      ['SKU', product.sku],
      ['Availability', product.availabilityStatus],
      ['Warranty', product.warrantyInformation],
      ['Shipping', product.shippingInformation],
      ['Return Policy', product.returnPolicy],
      ['Minimum Order', product.minimumOrderQuantity],
      ['Weight', product.weight ? `${product.weight} kg` : null],
      ['Dimensions', dimensionText],
      ['Tags', Array.isArray(product.tags) ? product.tags.join(', ') : null],
    ].filter(([, value]) => value !== null && value !== undefined && value !== '')
    setDetails(nextDetails)
  }, [product])

  if (status === 'loading') {
    return (
      <div className="page-container mx-auto">
        <StatusState
          title="Loading product"
          description="Getting the full details for you."
          variant="loading"
        />
        <div className="details-skeleton">
          <div className="details-media shimmer" />
          <div className="details-content">
            <div className="skeleton-line short" />
            <div className="skeleton-line" />
            <div className="skeleton-line" />
            <div className="skeleton-line price" />
          </div>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="page-container mx-auto">
        <StatusState
          title="Unable to load product"
          description={errorMessage}
          variant="error"
          actionLabel="Try again"
          onAction={loadProduct}
        />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="page-container mx-auto">
        <StatusState
          title="Product not found"
          description="Try returning to the catalog."
          variant="empty"
        />
      </div>
    )
  }


  return (
    <div className="page-container mx-auto">
      <section className="details-header fade-up">
        <Link to="/" className="back-link">
          ← Back to products
        </Link>
        <div className="details-hero">
          <div className="details-image">
            <img
              src={product.thumbnail ?? product.images?.[0]}
              alt={product.title}
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="details-content">
            <p className="details-category">{product.category}</p>
            <h1>{product.title}</h1>
            <p className="details-description">{product.description}</p>
            <div className="details-meta">
              <div>
                <span>Price</span>
                <strong>{formatPrice(product.price)}</strong>
              </div>
              <div>
                <span>Rating</span>
                <strong>{product.rating}</strong>
              </div>
              <div>
                <span>Stock</span>
                <strong>{product.stock}</strong>
              </div>
            </div>
            <div className="details-tags">
              {product.brand ? <span className="tag">Brand: {product.brand}</span> : null}
              {product.discountPercentage ? (
                <span className="tag">Discount: {product.discountPercentage}%</span>
              ) : null}
              {product.availabilityStatus ? (
                <span className="tag">Status: {product.availabilityStatus}</span>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {details.length ? (
        <section className="details-table fade-up">
          <h2>Product details</h2>
          <div className="details-grid">
            {details.map(([label, value]) => (
              <div key={label} className="details-item">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {product.images?.length ? (
        <section className="gallery fade-up">
          {product.images.map((image, index) => (
            <div key={`${image}-${index}`} className="gallery-item">
              <img src={image} alt={`${product.title} ${index + 1}`} />
            </div>
          ))}
        </section>
      ) : null}
    </div>
  )
}

export default ProductDetailsPage
