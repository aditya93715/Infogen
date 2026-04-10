import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductPage from './pages/ProductPage';
import ContactPage from './pages/ContactPage';
import { ServicesPage, IndustriesPage, NewsPage, CareersPage, DemoPage } from './pages/OtherPages';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                   element={<HomePage />} />
          <Route path="/about"              element={<AboutPage />} />
          <Route path="/products/:id"       element={<ProductPage />} />
          <Route path="/services/:id"       element={<ServicesPage />} />
          <Route path="/industries/:id"     element={<IndustriesPage />} />
          <Route path="/contact"            element={<ContactPage />} />
          <Route path="/news"               element={<NewsPage />} />
          <Route path="/careers"            element={<CareersPage />} />
          <Route path="/demo"               element={<DemoPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;