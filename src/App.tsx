import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ReactorConfigProvider } from "./hooks/useReactorConfig";
import { PulseProvider } from "./hooks/usePulseTrigger";
import { HomePage } from "./pages/HomePage";
import { DocsPage } from "./pages/DocsPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/docs" element={<DocsPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ReactorConfigProvider>
        <PulseProvider>
          <AnimatedRoutes />
        </PulseProvider>
      </ReactorConfigProvider>
    </BrowserRouter>
  );
}
