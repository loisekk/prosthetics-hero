import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Story from './pages/Story'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Help from './pages/Help'
import Support from './pages/Support'
import Fitting from './pages/Fitting'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f0f0ee] flex flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/story"
          element={
            <PageLayout>
              <Story />
            </PageLayout>
          }
        />
        <Route
          path="/products"
          element={
            <PageLayout>
              <Products />
            </PageLayout>
          }
        />
        <Route
          path="/products/:id"
          element={
            <PageLayout>
              <ProductDetail />
            </PageLayout>
          }
        />
        <Route
          path="/help"
          element={
            <PageLayout>
              <Help />
            </PageLayout>
          }
        />
        <Route
          path="/support"
          element={
            <PageLayout>
              <Support />
            </PageLayout>
          }
        />
        <Route
          path="/fitting"
          element={
            <PageLayout>
              <Fitting />
            </PageLayout>
          }
        />
        <Route
          path="*"
          element={
            <PageLayout>
              <NotFound />
            </PageLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
