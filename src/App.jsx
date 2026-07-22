import { useEffect } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProofStrip from "./components/ProofStrip";
import Work from "./components/Work";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updatePointer = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", updatePointer, { passive: true });
      return () => window.removeEventListener("pointermove", updatePointer);
    }
  }, [reduceMotion]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <div className="site-shell">
        <div className="pointer-glow" aria-hidden="true" />
        <Header />
        <main id="main-content">
          <Hero />
          <ProofStrip />
          <Work />
          <About />
          <Capabilities />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
