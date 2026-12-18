import { Navigate, Route, Routes } from 'react-router-dom'

import { SnowArtDefs } from '@/components/snow-art'
import { Snowfall } from '@/components/snowfall'
import { HomePage } from '@/pages/HomePage'
import { GalleryPage } from './pages/GalleryPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'

function App() {
  return (
    <>
      <SnowArtDefs />
      <Snowfall />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
