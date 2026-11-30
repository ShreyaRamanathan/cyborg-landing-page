import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { MotionConfig, AnimatePresence } from 'framer-motion'
import AmbientBackdrop from './components/AmbientBackdrop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AccessModal from './components/AccessModal'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import TechnologyPage from './pages/TechnologyPage'
import FeaturesPage from './pages/FeaturesPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [accessModalOpen, setAccessModalOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#03050A] text-slate-100">
        <AmbientBackdrop />
        <Navbar onOpenAccess={() => setAccessModalOpen(true)} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/technology"
                element={
                  <TechnologyPage onOpenAccess={() => setAccessModalOpen(true)} />
                }
              />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer onOpenAccess={() => setAccessModalOpen(true)} />
        <AccessModal
          isOpen={accessModalOpen}
          onClose={() => setAccessModalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
