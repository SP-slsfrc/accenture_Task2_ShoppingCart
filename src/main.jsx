import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ProductCatalogProvider } from './state/ProductCatalogContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductCatalogProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ProductCatalogProvider>
  </StrictMode>,
)
