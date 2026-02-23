import { Route, Routes } from 'react-router-dom'
import ProductListingPage from './pages/ProductListingPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'

function App() {
  return (
    <div className="app-shell">
      <div className="app-layout">
        <Sidebar />
        <main className="app-main">
          <TopBar />
          <Routes>
            <Route path="/" element={<ProductListingPage />} />
            <Route path="/products/:productId" element={<ProductDetailsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
