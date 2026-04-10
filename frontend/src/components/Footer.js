import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">

{/* Brand */}
<div className="footer-brand">
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
    <div className="logo-mark" style={{ width: 40, height: 40, fontSize: '0.72rem' }}>IITPL</div>
    <div>
      <div className="logo-text-main" style={{ fontSize: '0.98rem' }}>Integral Infogen</div>
      <div className="logo-text-sub">Technologies Pvt. Ltd.</div>
    </div>
  </div>
  <p>Since 1995, delivering enterprise software solutions built on 60+ man-years of industry expertise across manufacturing, pharma, trading and more.</p>
  <div className="footer-contact">
    <div className="footer-contact-item">
      <div className="footer-contact-icon">
        <img src={require('../Assets/icon10.png')} alt="Location" />
      </div>
      <span>308, 3rd Floor, Ansal Chamber-II,<br />6 Bhikaji Cama Place, New Delhi – 110066</span>
    </div>
    <div className="footer-contact-item">
      <div className="footer-contact-icon">
        <img src={require('../Assets/icon11.png')} alt="Phone" />
      </div>
      <span>+91-11-26707268, 26707269</span>
    </div>
    <div className="footer-contact-item">
      <div className="footer-contact-icon">
        <img src={require('../Assets/icon12.png')} alt="Email" />
      </div>
      <span>info@iitpl.com</span>
    </div>
  </div>
</div>

        {/* Quick Links */}
        <div>
          <div className="footer-col-title">Quick Links</div>
          <Link to="/"        className="footer-link">Home</Link>
          <Link to="/about"   className="footer-link">About Us</Link>
          <Link to="/news"    className="footer-link">News &amp; Events</Link>
          <Link to="/careers" className="footer-link">Careers</Link>
          <Link to="/contact" className="footer-link">Contact Us</Link>
          <Link to="/demo"    className="footer-link">Request Demo</Link>
        </div>

        {/* Products */}
        <div>
          <div className="footer-col-title">Products</div>
          <Link to="/products/erp"       className="footer-link">Integral-ERP</Link>
          <Link to="/products/crm"       className="footer-link">Integral-CRM</Link>
          <Link to="/products/dms"       className="footer-link">Integral-DMS</Link>
          <Link to="/products/scm"       className="footer-link">Integral-SCM</Link>
          <Link to="/products/dashboard" className="footer-link">Executive Dashboard</Link>
        </div>

        {/* Services */}
        <div>
          <div className="footer-col-title">Services</div>
          <Link to="/services/saas"           className="footer-link">SaaS / On Demand</Link>
          <Link to="/services/it-facilities"  className="footer-link">IT Facilities Mgmt</Link>
          <Link to="/services/payroll"        className="footer-link">Payroll Processing</Link>
          <Link to="/services/custom-dev"     className="footer-link">Custom Development</Link>
          <Link to="/services/oracle"         className="footer-link">Oracle E-business Suite</Link>
        </div>

      </div>
    </div>

    <div className="container">
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Integral Infogen Technologies Pvt. Ltd. All rights reserved.</span>
        <span>Crafted with precision · New Delhi, India</span>
      </div>
    </div>
  </footer>
);

export default Footer;