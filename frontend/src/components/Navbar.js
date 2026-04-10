import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* close menu + dropdown on route change */
  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleDropdownLinkClick = () => {
    closeMenu();
  };

  return (
    <div className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-top">
        {/* Logo */}
        <Link to="/" className="navbar-logo-wrap" onClick={closeMenu}>
          <div className="logo-mark">IITPL</div>
          <div>
            <div className="logo-text-main">Integral Infogen</div>
            <div className="logo-text-sub">Technologies Pvt. Ltd.</div>
          </div>
        </Link>

        {/* Contact button - Desktop only */}
        <Link to="/contact" className="navbar-contact-btn desktop-only">
          <button className="contact-btn">Contact Us</button>
        </Link>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      <nav className="nav-bar">
        <ul className={`nav-list ${menuOpen ? 'open' : ''}`}>

          <li className="nav-item" onClick={closeMenu}>
            <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          </li>

          <li className="nav-item" onClick={closeMenu}>
            <Link to="/about" className={`nav-link ${isActive('/about')}`}>About Us</Link>
          </li>

          {/* Products dropdown */}
          <li className={`nav-item dropdown-trigger ${activeDropdown === 'products' ? 'active' : ''}`}>
            <span
              className="nav-link dropdown-parent"
              onClick={() => toggleDropdown('products')}
            >
              Products
              <span className={`dropdown-arrow ${activeDropdown === 'products' ? 'open' : ''}`}>▾</span>
            </span>
            <div className={`dropdown ${activeDropdown === 'products' ? 'dropdown-open' : ''}`}>
              <Link to="/products/erp" className="dropdown-link" onClick={handleDropdownLinkClick}>Integral-ERP</Link>
              <Link to="/products/crm" className="dropdown-link" onClick={handleDropdownLinkClick}>Integral-CRM</Link>
              <Link to="/products/dms" className="dropdown-link" onClick={handleDropdownLinkClick}>Integral-DMS</Link>
              <Link to="/products/scm" className="dropdown-link" onClick={handleDropdownLinkClick}>Integral-SCM</Link>
              <Link to="/products/dashboard" className="dropdown-link" onClick={handleDropdownLinkClick}>Executive Dashboard</Link>
            </div>
          </li>

          {/* Services dropdown */}
          <li className={`nav-item dropdown-trigger ${activeDropdown === 'services' ? 'active' : ''}`}>
            <span
              className="nav-link dropdown-parent"
              onClick={() => toggleDropdown('services')}
            >
              Services
              <span className={`dropdown-arrow ${activeDropdown === 'services' ? 'open' : ''}`}>▾</span>
            </span>
            <div className={`dropdown ${activeDropdown === 'services' ? 'dropdown-open' : ''}`}>
              <Link to="/services/saas" className="dropdown-link" onClick={handleDropdownLinkClick}>Integral-On Demand (SaaS)</Link>
              <Link to="/services/it-facilities" className="dropdown-link" onClick={handleDropdownLinkClick}>IT Facilities Management</Link>
              <Link to="/services/payroll" className="dropdown-link" onClick={handleDropdownLinkClick}>Payroll Processing</Link>
              <Link to="/services/custom-dev" className="dropdown-link" onClick={handleDropdownLinkClick}>Customized Software Dev.</Link>
              <Link to="/services/oracle" className="dropdown-link" onClick={handleDropdownLinkClick}>Oracle E-business Suite</Link>
            </div>
          </li>

          {/* Industries dropdown */}
          <li className={`nav-item dropdown-trigger ${activeDropdown === 'industries' ? 'active' : ''}`}>
            <span
              className="nav-link dropdown-parent"
              onClick={() => toggleDropdown('industries')}
            >
              Industries
              <span className={`dropdown-arrow ${activeDropdown === 'industries' ? 'open' : ''}`}>▾</span>
            </span>
            <div className={`dropdown ${activeDropdown === 'industries' ? 'dropdown-open' : ''}`}>
              <Link to="/industries/manufacturing" className="dropdown-link" onClick={handleDropdownLinkClick}>Manufacturing / Automotive</Link>
              <Link to="/industries/education" className="dropdown-link" onClick={handleDropdownLinkClick}>Education</Link>
              <Link to="/industries/trading" className="dropdown-link" onClick={handleDropdownLinkClick}>Trading</Link>
              <Link to="/industries/project-based" className="dropdown-link" onClick={handleDropdownLinkClick}>Project Based</Link>
              <Link to="/industries/pharmaceuticals" className="dropdown-link" onClick={handleDropdownLinkClick}>Pharmaceuticals</Link>
            </div>
          </li>

          <li className="nav-item" onClick={closeMenu}>
            <Link to="/news" className={`nav-link ${isActive('/news')}`}>News &amp; Events</Link>
          </li>

          <li className="nav-item" onClick={closeMenu}>
            <Link to="/careers" className={`nav-link ${isActive('/careers')}`}>Careers</Link>
          </li>

          <li className="nav-item demo-link" onClick={closeMenu}>
            <Link to="/demo" className="nav-link" style={{ color: 'var(--ink)', fontWeight: 600 }}>Request Demo</Link>
          </li>

          {/* Contact Us - Mobile only (inside menu) */}
          <li className="nav-item mobile-only" onClick={closeMenu}>
            <Link to="/contact" className="nav-link contact-mobile-link">Contact Us</Link>
          </li>

        </ul>
      </nav>
    </div>
  );
};

export default Navbar;