import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { I18nProvider, useI18n } from './i18n'
import { ui } from './i18n/ui'
import { Header } from './components/Header'
import { ConsentBanner, Footer, MobileBar, WaDialog, WaFab } from './components/Chrome'
import { Consultant } from './components/Consultant'
import { uiStore } from './lib/store'
import Home from './pages/Home'

// Code splitting: каждая страница — отдельный чанк, 3D — отдельно от всего остального
const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Explorer = lazy(() => import('./pages/Explorer'))
const Parts = lazy(() => import('./pages/Parts'))
const Calculator = lazy(() => import('./pages/Calculator'))
const Diagnostics = lazy(() => import('./pages/Diagnostics'))
const Booking = lazy(() => import('./pages/Booking'))
const Works = lazy(() => import('./pages/Works'))
const WorkDetail = lazy(() => import('./pages/WorkDetail'))
const About = lazy(() => import('./pages/About'))
const Team = lazy(() => import('./pages/Team'))
const Reviews = lazy(() => import('./pages/Reviews'))
const Offers = lazy(() => import('./pages/Offers'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Contacts = lazy(() => import('./pages/Contacts'))
const Faq = lazy(() => import('./pages/Faq'))
const Account = lazy(() => import('./pages/Account'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function PageFallback() {
  const { t } = useI18n()
  return (
    <div className="grid min-h-[70vh] place-items-center pt-[68px]" role="status">
      <span className="label">{t(ui.common.loading)}</span>
    </div>
  )
}

function Layout() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-md bg-signal px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        {t(ui.nav.skip)}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <MobileBar />
      <WaFab onChat={() => uiStore.set({ chatOpen: true })} />
      <Consultant />
      <ConsentBanner />
      <WaDialog />
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="explorer" element={<Explorer />} />
            <Route path="parts" element={<Parts />} />
            <Route path="calculator" element={<Calculator />} />
            <Route path="diagnostics" element={<Diagnostics />} />
            <Route path="booking" element={<Booking />} />
            <Route path="works" element={<Works />} />
            <Route path="works/:id" element={<WorkDetail />} />
            <Route path="about" element={<About />} />
            <Route path="team" element={<Team />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="offers" element={<Offers />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="faq" element={<Faq />} />
            <Route path="account" element={<Account />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}
