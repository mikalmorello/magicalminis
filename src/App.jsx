import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import AboutPage from './pages/AboutPage'
import DesignTeamPage from './pages/DesignTeamPage'
import DesignerPage from './pages/DesignerPage'
import ContactPage from './pages/ContactPage'
import './App.scss'

/* Start each new page at the top; links with a #section scroll there themselves. */
function ScrollToTop() {
  // key changes on every click, so "home" also works while already on the home page.
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash, key])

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
        <Route path="/about" element={<AboutPage />} />
        <Route path="/designers" element={<DesignTeamPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
