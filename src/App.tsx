import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteEffects from "@/components/RouteEffects";
import ScrollProgress from "@/components/ScrollProgress";
import { startSmoothScroll } from "@/lib/smooth-scroll";
import { startSpotlight } from "@/lib/spotlight";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Projects from "./pages/Projects.tsx";
import Internship from "./pages/Internship.tsx";
import Cybersecurity from "./pages/Cybersecurity.tsx";
import Certifications from "./pages/Certifications.tsx";
import AISystems from "./pages/AISystems.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

// three.js is heavy, so the scene loads after the page content is on screen.
const Scene3D = lazy(() => import("@/components/Scene3D"));

const Shell = () => {
  const location = useLocation();

  useEffect(() => {
    const stopScroll = startSmoothScroll();
    const stopSpotlight = startSpotlight();
    return () => {
      stopScroll();
      stopSpotlight();
    };
  }, []);

  return (
    <>
      <div className="bg-aurora" aria-hidden />
      <Suspense fallback={null}>
        <Scene3D home={location.pathname === "/"} />
      </Suspense>
      <RouteEffects />
      <ScrollProgress />
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/cybersecurity" element={<Cybersecurity />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/ai-systems" element={<AISystems />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
      <Footer />
    </>
  );
};

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Shell />
  </BrowserRouter>
);

export default App;
