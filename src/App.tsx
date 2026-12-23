import { useRef } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import BookingBlock from "./components/BookingBlock";
import MobileCTA from "./components/MobileCTA";
import ScrollToTop from "./components/ScrollToTop";
import PageLight from "./components/PageLight";
import PageTransition, { usePageTransition } from "./components/PageTransition";
import ScrollProgress from "./components/ScrollProgress";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/SelectedWorkPage";
import ProjectPage from "./pages/ProjectPage";
import StartProjectPage from "./pages/StartProjectPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import { pages } from "./data/routes";
import { useSectionEntrances } from "./hooks/useSectionEntrances";

export default function App() {
  const { shown, phase } = usePageTransition();
  const { pathname } = shown;
  const scrollArea = useRef<HTMLDivElement>(null);
  useSectionEntrances(scrollArea, pathname);
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2">Skip to content</a>
        <Navigation />
        <ScrollProgress />
        <div ref={scrollArea} className="site-scroll">
          <div id="site-top" tabIndex={-1} />
          <ScrollToTop scrollArea={scrollArea} location={shown} />
          {pathname !== "/" && <PageLight />}
          <main id="main" tabIndex={-1}>
            <Routes key={pathname} location={shown}>
              <Route path={pages.home.path} element={<HomePage />} />
              <Route path={pages.work.path} element={<WorkPage />} />
              <Route path="/work/:slug" element={<ProjectPage />} />
              <Route path="/selected-work" element={<Navigate to="/work" replace />} />
              <Route path={pages.start.path} element={<StartProjectPage />} />
              <Route path={pages.services.path} element={<ServicesPage />} />
              <Route path={pages.about.path} element={<AboutPage />} />
              <Route path={pages.contact.path} element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          {!["/start", "/contact"].includes(pathname.replace(/\/$/, "")) && <BookingBlock />}
          <Footer />
        </div>
        <MobileCTA />
        <PageTransition phase={phase} />
      </div>
    </MotionConfig>
  );
}
