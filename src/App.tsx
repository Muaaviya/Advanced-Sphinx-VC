import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomCursor from "./components/CustomCursor";
import Motion from "./components/Motion";
import PageLoader from "./components/PageLoader";
import PageTransition from "./components/PageTransition";
import ScrollToHash from "./components/ScrollToHash";
import Index from "./pages/Index";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <PageLoader />
    <PageTransition />
    <Motion />
    <ScrollToHash />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/terms" element={<Terms />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
    <CustomCursor />
  </BrowserRouter>
);

export default App;
