import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import AboutPage from './pages/AboutPage'
import DesignTeamPage from './pages/DesignTeamPage'
import DesignerPage from './pages/DesignerPage'
import ContactPage from './pages/ContactPage'
import './App.scss'

/*
  Shows the page for the address, fading from one page to the next where the
  browser supports view transitions. The page on screen only changes inside the
  transition, so the old one is still there to fade out.
*/
function Pages() {
  const location = useLocation()
  const [shown, setShown] = useState(location)

  useLayoutEffect(() => {
    // The key changes on every click, so "home" also works while on the home page.
    if (location.key === shown.key) return

    const isNewPage = location.pathname !== shown.pathname
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Links with a #section scroll there themselves, and changing a filter
    // (only the ?query differs) stays where it is.
    const staysPut = location.hash || (!isNewPage && location.search !== shown.search)
    const toTop = () => {
      if (!staysPut) window.scrollTo(0, 0)
    }

    if (!isNewPage || reduceMotion || !document.startViewTransition) {
      setShown(location)
      toTop()
      return
    }

    const show = () => {
      flushSync(() => setShown(location))
      toTop()
    }

    // A second click skips the running fade, which rejects `ready`.
    document.startViewTransition(show).ready.catch(() => {})
  }, [location, shown])

  return (
    <Routes location={shown}>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<ProductPage />} />
      <Route path="/designers/:id" element={<DesignerPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/designers" element={<DesignTeamPage />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Pages />
    </BrowserRouter>
  )
}

export default App
