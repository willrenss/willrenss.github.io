import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { I18nProvider } from './i18n';
import { ThemeProvider } from './theme';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { NotFound } from './pages/NotFound';
import { useCleanHashLinks } from './scroll';
import { useReveal } from './reveal';
import './styles/tokens.css';
import './styles/global.css';

function Behaviours() {
  useCleanHashLinks();
  useReveal();
  return null;
}

// Each route fades in on its own.
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div className="route-fade" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <I18nProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Behaviours />
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Nav />
          <AnimatedRoutes />
          <Footer />
        </BrowserRouter>
      </I18nProvider>
    </ThemeProvider>
  </StrictMode>,
);
