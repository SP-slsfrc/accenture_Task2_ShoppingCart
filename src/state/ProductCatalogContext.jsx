import { createContext, useContext, useState } from 'react'

const ProductCatalogContext = createContext({
  productCount: 0,
  setProductCount: () => {},
  categoryCounts: {},
  setCategoryCounts: () => {},
})

export function ProductCatalogProvider({ children }) {
  const [productCount, setProductCount] = useState(0)
  const [categoryCounts, setCategoryCounts] = useState({})

  return (
    <ProductCatalogContext.Provider
      value={{ productCount, setProductCount, categoryCounts, setCategoryCounts }}
    >
      {children}
    </ProductCatalogContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProductCatalog() {
  return useContext(ProductCatalogContext)
}
