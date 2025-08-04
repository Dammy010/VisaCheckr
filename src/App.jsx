import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import FAQ from './pages/FAQ';
import VisaChecker from './pages/VisaChecker';
import CountryPage from './pages/CountryPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';


export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/check" element={<VisaChecker />} />
          <Route path="/country/:code" element={<CountryPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}
