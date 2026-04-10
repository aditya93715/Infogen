import React from 'react';
import { useParams, Link } from 'react-router-dom';

const productLabels = {
  erp: 'Integral-ERP', crm: 'Integral-CRM',
  dms: 'Integral-DMS', scm: 'Integral-SCM', dashboard: 'Executive Dashboard'
};

const productHeroImages = {
  erp:       require('../Assets/img26.png'),
  crm:       require('../Assets/img19.jpg'),
  dms:       require('../Assets/img3.jpg'),
  scm:       require('../Assets/img8.jpg'),
  dashboard: require('../Assets/img18.jpg'),
};

const productDescriptions = {
  erp:       'Complete ERP integrating manufacturing, distribution and financials with elaborate workflow controls.',
  crm:       'End-to-end pre and after-sales customer relationship management in one unified platform.',
  dms:       'Unified platform connecting your Principal Company and Dealer network for real-time visibility.',
  scm:       'Streamline procurement, supplier management and inventory optimization across the supply chain.',
  dashboard: 'Real-time KPIs and business intelligence on any device, anytime.',
};

/* Single-line page titles for hero */
const productHeroTitles = {
  erp:       'Integral-ERP',
  crm:       'Customer Relationship Management',
  dms:       'Dealer Management System',
  scm:       'Integral-SCM',
  dashboard: 'Executive Dashboard',
};


const products = {
  erp: {
    title: 'INTEGRAL – Enterprise Resource Planning',
    intro: `INTEGRAL-ERP is IITPL's flagship product — a complete ERP solution integrating Manufacturing, Distribution and Financial functions with elaborate checks and controls at every stage of the workflow cycle. A continuous improvement program based on Customer feedback has made the package meet the best satisfaction standards set by customers.`,
    subtitle: 'Best suited for Small to Medium sized Manufacturing Companies',
    subtitleText: `In a competitive marketplace, every company must strive for higher efficiency, lower operational costs, better planning and quicker customer response. INTEGRAL-ERP has been designed specifically for this segment.`,
    orbitItems: ['Production Planning','Engineering & Quality','Financials','Fixed Assets','Plant Maintenance','Projects','Servicing','HR Management','Sales Order Processing','Materials Management'],
    sidebarLinks: ['Materials Management','Sales Order Processing','Production Planning & Monitoring','Engineering & Quality','Financial Management','Fixed Assets','Plant Maintenance','Projects','Servicing','HR Management / Payroll'],
    otherProducts: ['crm','dms','scm','dashboard'],
    isSidebar: true,
  },
  crm: {
    title: 'INTEGRAL – Customer Relationship Management',
    intro: `Integral-CRM is a complete package covering both Pre and After-Sales interactions with your customers. On the Pre-Sales side, it covers activities starting from the identification of a prospect through to the Order Placement stage.`,
    presalesFeatures: ['Customer Data Management','Dealer / Channel Partner Management','Customer Enquiries & Tender Management','Enquiry tracking and reminders to Sales persons','Sales Offers & Revised Offers','Offer follow-ups','Tracking of interactions with the customer','Receipt of Orders, logging and confirmation','Sales force Automation — Daily visits, expenses, interactions','Sales Representative Commission Management'],
    aftersalesFeatures: ['Installations and Warranty coverage','Service call logging','Engineer Deployment','Post-Service closure reports','Service costing and analysis','Annual Maintenance Contract management'],
    otherProducts: ['erp','dms','scm','dashboard'],
  },
  dms: {
    title: 'INTEGRAL – Dealer Management System',
    intro: `An integrated solution that brings the Principal Company and its Distributors / Dealers under one domain, resulting in an efficient work environment. Dealers place orders on Company Portal and monitor dispatches in real time.`,
    features: ['Advance intimation of Warranty Returns to the Principal','Dispatch of Customer Rejections and fast replacement','Availability of Product / Spare Stock at Dealer end in real time','Statutory VAT reporting depending on Dealer State','Integrated Financial Accounting for Dealers with Bank Reconciliation','Promotional Schemes for Dealers','FSN Analysis of Products / Spares at Dealer end','Easy secondary sales monitoring by Principal Company'],
    hostAdvantages: ['Direct conversion of Dealer Purchase Orders into Sales Orders','Sales analysis city / state / zone wise','Stock position at Dealer end, individually and consolidated','Advance intimation of Warranty Returns'],
    dealerAdvantages: ['Direct Dealer login to Web Host through Internet','"Available to Promise" status for any Part','Direct placement of Orders','Online e-catalogue viewing'],
    otherProducts: ['erp','crm','scm','dashboard'],
  },
  scm: {
    title: 'INTEGRAL – Supply Chain Management',
    intro: `INTEGRAL-SCM provides comprehensive supply chain visibility and control, enabling companies to streamline procurement, manage supplier relationships, optimize inventory levels, and ensure timely delivery across the supply chain.`,
    features: ['Supplier Management & Evaluation','Purchase Order Management','Inventory Optimization','Demand Forecasting','Logistics & Transportation Management','Warehouse Management','Quality Control & Inspection','Supplier Portal Integration'],
    otherProducts: ['erp','crm','dms','dashboard'],
  },
  dashboard: {
    title: 'INTEGRAL – Executive Dashboard',
    intro: `The INTEGRAL Executive Dashboard provides real-time Business Intelligence to top management on any device including smartphones. Get instant insights into key business metrics, KPIs, sales trends, production status and financial performance — anytime, anywhere.`,
    features: ['Real-time KPI Monitoring','Sales Performance Analytics','Production Status Tracking','Financial Summary Reports','Mobile / Smartphone Compatible','Customizable Widgets','Drill-down Capability','Export to PDF / Excel'],
    otherProducts: ['erp','crm','dms','scm'],
  }
};

// ERP Orbit diagram
const ERPOrbit = ({ items }) => {
  const radius = 108;
  const cx = 140, cy = 140;
  return (
    <div style={{ position: 'relative', width: 280, height: 280, flexShrink: 0 }}>
      <div style={{
        position: 'absolute', top: cy - 38, left: cx - 38,
        width: 76, height: 76, borderRadius: '50%',
        background: 'var(--ink)', color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-display)', fontSize: '0.62rem', fontWeight: 700,
        textAlign: 'center', zIndex: 2, lineHeight: 1.3,
        boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
      }}>
        INTEGRAL<br />ERP
      </div>
      <svg style={{ position: 'absolute', inset: 0 }} width="280" height="280">
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="5 4" />
      </svg>
      {items.map((item, i) => {
        const angle = (i / items.length) * 2 * Math.PI - Math.PI / 2;
        const x = cx + radius * Math.cos(angle) - 30;
        const y = cy + radius * Math.sin(angle) - 28;
        return (
          <div key={item} style={{
            position: 'absolute', left: x, top: y,
            width: 60, height: 56, borderRadius: 3,
            background: 'var(--white)', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.48rem', fontWeight: 600, textAlign: 'center', padding: 4,
            color: 'var(--gray-500)', boxShadow: 'var(--shadow-sm)',
            lineHeight: 1.3,
          }}>
            {item}
          </div>
        );
      })}
    </div>
  );
};

const ProductPage = () => {
  const { id } = useParams();
  const product = products[id];
  if (!product) return (
    <div style={{ padding: '80px 32px', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>Product not found</h2>
      <Link to="/"><button className="btn-primary">← Back to Home</button></Link>
    </div>
  );

  return (
    <div>

      {/* GRADIENT PAGE HERO */}
      <div className="page-hero-gradient">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${productHeroImages[id]})` }} />
        <div className="page-hero-grad-overlay" />
        <div className="page-hero-content">
          <div className="page-hero-label">Products</div>
          <h1 className="page-hero-title page-hero-title--nowrap">{productHeroTitles[id]}</h1>
          <p className="page-hero-desc">{productDescriptions[id]}</p>
          <div className="page-hero-breadcrumb">
            <Link to="/">Home</Link><span>›</span>
            <Link to="/products/erp">Products</Link><span>›</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>{productLabels[id]}</span>
          </div>
        </div>
      </div>

      <div className="products-layout">
        {/* Main content */}
        <div className="product-main">
          {id === 'erp' ? (
            <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap' }}>
              <ERPOrbit items={product.orbitItems} />
              <div style={{ flex: 1, minWidth: 240 }}>
                <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: 16 }}>{product.intro}</p>
                <div style={{ background: 'var(--gray-50)', border: '1px solid var(--border)', borderRadius: '3px', padding: '16px 20px' }}>
                  <p style={{ fontWeight: 600, color: 'var(--ink)', fontSize: '0.875rem', marginBottom: 6 }}>{product.subtitle}</p>
                  <p style={{ color: 'var(--gray-500)', fontSize: '0.84rem', lineHeight: 1.7 }}>{product.subtitleText}</p>
                </div>
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: 28 }}>{product.intro}</p>
          )}

          {id === 'crm' && (
            <>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 12, color: 'var(--ink)' }}>Pre-Sales Features</h3>
              <ul className="feature-list">{product.presalesFeatures.map(f => <li key={f}>{f}</li>)}</ul>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', margin: '24px 0 12px', color: 'var(--ink)' }}>After-Sales Features</h3>
              <ul className="feature-list">{product.aftersalesFeatures.map(f => <li key={f}>{f}</li>)}</ul>
            </>
          )}

          {(id === 'scm' || id === 'dashboard') && (
            <>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 12, color: 'var(--ink)' }}>Key Features</h3>
              <ul className="feature-list">{product.features.map(f => <li key={f}>{f}</li>)}</ul>
            </>
          )}

          {id === 'dms' && (
            <>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 12, color: 'var(--ink)' }}>Key Features</h3>
              <ul className="feature-list" style={{ marginBottom: 24 }}>{product.features.map(f => <li key={f}>{f}</li>)}</ul>
              <table className="adv-table">
                <thead>
                  <tr>
                    <th>Advantages: Host Company</th>
                    <th>Advantages: Dealers</th>
                  </tr>
                </thead>
                <tbody>
                  {product.hostAdvantages.map((h, i) => (
                    <tr key={i}>
                      <td>{h}</td>
                      <td>{product.dealerAdvantages[i] || ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          <div style={{ marginTop: 40, background: 'var(--gray-50)', borderRadius: '3px', padding: '28px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 18, border: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 4 }}>Interested in {productLabels[id]}?</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--gray-400)' }}>Schedule a personalized demo with our experts.</div>
            </div>
            <Link to="/demo"><button className="btn-primary">Request a Demo →</button></Link>
          </div>
        </div>

        {/* Sidebar */}
        <div className="product-sidebar">
          {id === 'erp' ? (
            <>
              <div className="sidebar-heading">ERP Modules</div>
              {product.sidebarLinks.map(l => (
                <div key={l} className="sidebar-link">{l}</div>
              ))}
            </>
          ) : (
            <>
              <div className="sidebar-heading">Other Products</div>
              {product.otherProducts.map(p => (
                <Link key={p} to={`/products/${p}`} className="sidebar-link">{productLabels[p]}</Link>
              ))}
            </>
          )}

          <div style={{ marginTop: 28, background: 'var(--ink)', borderRadius: '3px', padding: '24px 20px', color: 'white' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: 8 }}>Get a Quote</div>
            <p style={{ fontSize: '0.78rem', opacity: 0.6, lineHeight: 1.6, marginBottom: 16 }}>Talk to our consultants to get a tailored quote for your business needs.</p>
            <Link to="/contact">
              <button style={{ width: '100%', background: 'white', color: 'var(--ink)', border: 'none', padding: '10px', borderRadius: 3, fontWeight: 600, fontSize: '0.84rem', cursor: 'pointer' }}>
                Contact Us
              </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductPage;