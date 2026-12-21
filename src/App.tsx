import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Serve from './pages/Serve';
import Apps from './pages/Apps';
import Business from './pages/Business';
import About from './pages/About';
import Pro from './pages/Pro';
import AI from './pages/AI';
import Apis from './pages/Apis';
import How from './pages/How';
import Contact from './pages/Contact';
import Work from './pages/Work';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/serve" element={<Serve />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/business" element={<Business />} />
            <Route path="/pro" element={<Pro />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/apis" element={<Apis />} />
            <Route path="/iot" element={<Navigate to="/apis" replace />} />
            <Route path="/how" element={<Navigate to="/how-it-works" replace />} />
            <Route path="/how-it-works" element={<How />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/work" element={<Work />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
