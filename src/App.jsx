import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import DesignerPage from './pages/DesignerPage'
import ContactPage from './pages/ContactPage'
import './App.scss'

/* Start each new page at the top; links with a #section scroll there themselves. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/designers/:id" element={<DesignerPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/designers" element={<Navigate to="/#team" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
