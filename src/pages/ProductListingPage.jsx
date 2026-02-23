import { useDeferredValue, useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import Pagination from '../components/Pagination'
import StatusState from '../components/StatusState'
import SkeletonGrid from '../components/SkeletonGrid'
import { useProductCatalog } from '../state/ProductCatalogContext'

const DEFAULT_ITEMS_PER_PAGE = 25
const ITEMS_PER_PAGE_OPTIONS = [10, 15, 20, 25, 30]

function ProductListingPage() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [query, setQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_ITEMS_PER_PAGE)
  const [filteredProducts, setFilteredProducts] = useState([])
  const deferredQuery = useDeferredValue(query)
  const { setProductCount, setCategoryCounts } = useProductCatalog()

  const loadProducts = async () => {
    try {
      setStatus('loading')
      setErrorMessage('')
      const response = await fetch('https://dummyjson.com/products?limit=194')
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      const data = await response.json()
      const nextProducts = Array.isArray(data?.products) ? data.products : []
      setProducts(nextProducts)
      setProductCount(typeof data?.total === 'number' ? data.total : nextProducts.length)
      const counts = nextProducts.reduce((acc, product) => {
        const key = product.category ?? 'Other'
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      }, {})
      setCategoryCounts(counts)
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to fetch products.',
      )
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [deferredQuery, itemsPerPage])

  useEffect(() => {
    if (!products.length) return
    const imagesToPreload = products.map(
      (product) => product.thumbnail ?? product.images?.[0],
    )
    imagesToPreload.forEach((src) => {
      if (!src) return
      const image = new Image()
      image.src = src
    })
  }, [products])

  useEffect(() => {
    if (!deferredQuery.trim()) {
      setFilteredProducts(products)
      return
    }
    const searchTerm = deferredQuery.trim().toLowerCase()
    setFilteredProducts(
      products.filter((product) => {
        const title = product.title?.toLowerCase() ?? ''
        const category = product.category?.toLowerCase() ?? ''
        return title.includes(searchTerm) || category.includes(searchTerm)
      }),
    )
  }, [products, deferredQuery])



  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  )

  return (
    <div className="page-container mx-auto">
      <header className="hero fade-up">
        <div>
          <p className="hero-eyebrow">Fresh finds for every vibe</p>
          <h1 className="hero-title">Shoppers Product Gallery</h1>
          <p className="hero-subtitle">
            Browse the DummyJSON catalog, search by title or category, and flip
            through pages without losing the color.
          </p>
        </div>
      </header>

      <section className="search-section fade-up lg:items-center">
        <SearchBar value={query} onChange={setQuery} />
      </section>

      {status === 'loading' && (
        <>
          <StatusState
            title="Loading products"
            description="Gathering the latest picks for you."
            variant="loading"
          />
          <SkeletonGrid count={itemsPerPage} />
        </>
      )}

      {status === 'error' && (
        <StatusState
          title="Something went wrong"
          description={errorMessage}
          variant="error"
          actionLabel="Try again"
          onAction={loadProducts}
        />
      )}

      {status === 'success' && filteredProducts.length === 0 && (
        <StatusState
          title="No matches found"
          description="Try searching with a different product name."
          variant="empty"
        />
      )}

      {status === 'success' && filteredProducts.length > 0 && (
        <>
          <section className="product-grid fade-up">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            itemsPerPageOptions={ITEMS_PER_PAGE_OPTIONS}
            onItemsPerPageChange={setItemsPerPage}
            onPrevious={() => setCurrentPage((page) => Math.max(1, page - 1))}
            onNext={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          />
        </>
      )}
    </div>
  )
}

export default ProductListingPage
