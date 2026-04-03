import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import PrivacySection from './components/PrivacySection'
import landingConfig from './config/landingConfig'
import Causas from './pages/Causas'
import Eventos from './pages/Eventos'
import Home from './pages/Home'
import QuemSou from './pages/QuemSou'
import Tema from './pages/Tema'
import { initializeTracking, trackPageView } from './utils/analytics'

function AppShell() {
  const [showPrivacy, setShowPrivacy] = useState(false)
  const location = useLocation()

  const pageStyle = useMemo(
    () => ({
      '--page-bg-image': `url(${landingConfig.assets.backgroundImage})`,
      '--color-primary': landingConfig.theme.primary,
      '--color-primary-strong': landingConfig.theme.primaryStrong,
      '--color-accent': landingConfig.theme.accent,
      '--color-success': landingConfig.theme.success,
      '--color-ink': landingConfig.theme.ink,
      '--color-surface': landingConfig.theme.surface,
      '--color-text-dark': landingConfig.theme.textOnLight,
      '--color-text-light': landingConfig.theme.textOnDark,
    }),
    [],
  )

  useEffect(() => {
    initializeTracking(landingConfig.tracking)
  }, [])

  useEffect(() => {
    trackPageView(location.pathname)
  }, [location.pathname])

  function scrollToCapture() {
    document.getElementById('captacao')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="page" style={pageStyle}>
      <Header
        navigation={landingConfig.navigation}
        ctaLabel={landingConfig.home.hero.primaryCta}
        onPrimaryCta={scrollToCapture}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home onOpenPrivacy={() => setShowPrivacy(true)} />} />
          <Route
            path="/quem-sou"
            element={<QuemSou onOpenPrivacy={() => setShowPrivacy(true)} />}
          />
          <Route
            path="/causas"
            element={<Causas onOpenPrivacy={() => setShowPrivacy(true)} />}
          />
          <Route
            path="/eventos"
            element={<Eventos onOpenPrivacy={() => setShowPrivacy(true)} />}
          />
          <Route
            path="/temas/:slug"
            element={<Tema onOpenPrivacy={() => setShowPrivacy(true)} />}
          />
        </Routes>
      </main>

      <Footer
        logo={landingConfig.assets.logo}
        text={landingConfig.footer.text}
        instagram={landingConfig.footer.instagram}
        instagramLabel={landingConfig.footer.instagramLabel}
        onOpenPrivacy={() => setShowPrivacy(true)}
      />

      <PrivacySection
        isOpen={showPrivacy}
        privacyPolicy={landingConfig.privacyPolicy}
        onClose={() => setShowPrivacy(false)}
      />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
