import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ─── Hero Slides ───────────────────────────────────────────
const heroSlides = [
  {
    title: 'Enterprise Resource Planning',
    desc: 'Complete manufacturing, distribution and financial integration with elaborate workflow controls.',
    img: require('../Assets/img1.jpg'),
    link: '/products/erp',
    subtitle: 'ERP',
  },
  {
    title: 'Customer Relationship Management',
    desc: 'End-to-end pre-sales and after-sales management, from prospect identification to service closure.',
    img: require('../Assets/img2.jpg'),
    link: '/products/crm',
    subtitle: 'CRM',
  },
  {
    title: 'Dealer Management System',
    desc: 'Unified platform connecting Principal Company and Dealers for real-time visibility and control.',
    img: require('../Assets/img3.jpg'),
    link: '/products/dms',
    subtitle: 'DMS',
  },
  {
    title: 'Supply Chain Management',
    desc: 'Streamline procurement, manage suppliers, and optimize inventory across the entire supply chain.',
    img: require('../Assets/img4.jpg'),
    link: '/products/scm',
    subtitle: 'SCM',
  },
  {
    title: 'Executive Dashboard',
    desc: 'Real-time KPIs and analytics on any device, giving leadership instant business insight.',
    img: require('../Assets/img5.jpg'),
    link: '/products/dashboard',
    subtitle: 'Dashboard',
  },
];

// ─── Products ──────────────────────────────────────────────
const productsRow1 = [
  { id: 'erp',  name: 'INTEGRAL-ERP',  tag: 'Enterprise',   desc: 'Complete manufacturing, distribution and financial ERP with end-to-end workflow controls.', img: require('../Assets/img27.png') },
  { id: 'crm',  name: 'INTEGRAL-CRM',  tag: 'Sales',        desc: 'Covering pre-sales to after-sales. Lead tracking, service management and analytics in one place.', img: require('../Assets/img4.jpg') },
  { id: 'dms',  name: 'INTEGRAL-DMS',  tag: 'Distribution', desc: 'Principal and dealer network unified under one digital domain for seamless operations.', img: require('../Assets/img10.jpg') },
];
const productsRow2 = [
  { id: 'scm',       name: 'INTEGRAL-SCM',       tag: 'Supply Chain', desc: 'Procurement, supplier management and inventory optimization from a single platform.', img: require('../Assets/img8.jpg') },
  { id: 'dashboard', name: 'Executive Dashboard', tag: 'Analytics',    desc: 'Real-time business intelligence — KPIs, sales trends and performance metrics on any device.', img: require('../Assets/img9.jpg') },
];

// ─── 6 Industries ──────────────────────────────────────────
const industries = [
  { id: 'manufacturing',   name: 'Manufacturing',   sub: 'Automotive & Industrial',      img: require('../Assets/img27.png') },
  { id: 'pharmaceuticals', name: 'Pharmaceuticals', sub: 'Healthcare & Life Sciences',   img: require('../Assets/img1.jpg') },
  { id: 'trading',         name: 'Trading',         sub: 'Multi-location Commerce',      img: require('../Assets/img17.jpg') },
  { id: 'education',       name: 'Education',       sub: 'Institutions & Universities',  img: require('../Assets/img14.jpg') },
  { id: 'project-based',   name: 'Project Based',   sub: 'Engineering & Construction',   img: require('../Assets/img16.jpg') },
  { id: 'bfsi',            name: 'BFSI & Finance',  sub: 'Banking & Financial Services', img: require('../Assets/img20.jpg') },
];

// ─── Clients with logos ───────────────────────────────────────────────
const clients = [
  { logo: require('../Assets/logo1.png') },
  { logo: require('../Assets/logo2.png') },
  { logo: require('../Assets/logo3.png') },
  { logo: require('../Assets/logo4.png') },
  { logo: require('../Assets/logo5.png') },
  { logo: require('../Assets/logo6.png') },
  { logo: require('../Assets/logo7.png') },
  { logo: require('../Assets/logo8.png') },
  { logo: require('../Assets/logo9.png') },
  { logo: require('../Assets/logo10.png') },
  { logo: require('../Assets/logo11.png') },
  { logo: require('../Assets/logo12.png') },
];

// ─── Product Card ───────────────────────────────────────────
const ProductCard = ({ p }) => (
  <Link to={`/products/${p.id}`} className="product-card">
    <div className="product-card-img">
      <img src={p.img} alt={p.name} loading="lazy" />
      <span className="product-card-tag">{p.tag}</span>
    </div>
    <div className="product-card-body">
      <div className="product-card-name">{p.name}</div>
      <div className="product-card-desc">{p.desc}</div>
      <span className="product-card-link">Learn more →</span>
    </div>
  </Link>
);

// ─── Home Page ──────────────────────────────────────────────
const HomePage = () => {
  const [slide, setSlide] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      triggerSlide((s) => (s + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const triggerSlide = (fn) => {
    setFading(true);
    setTimeout(() => { setSlide(fn); setFading(false); }, 500);
  };

  const currentSlide = heroSlides[slide];

  return (
    <div>

      {/* ══════════════ HERO ══════════════ */}
      <section className="hero">

        {/* Background slides */}
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`hero-bg-slide ${i === slide ? 'hero-bg-slide--active' : ''}`}
            style={{ backgroundImage: `url(${s.img})` }}
          />
        ))}
        <div className="hero-overlay" />

        {/* ── CENTER: Title + Description + Buttons all together ── */}
        <div className="hero-center-content">
          <div className={fading ? 'hero-content--out' : 'hero-content--in'}>
            <h1 className="hero-title">{currentSlide.title}</h1>
            <p className="hero-desc">{currentSlide.desc}</p>
            <div className="hero-actions">
              <Link to={currentSlide.link}>
                <button className="btn-hero-primary">Explore {currentSlide.subtitle} →</button>
              </Link>
              <Link to="/demo">
                <button className="btn-hero-outline">Request Demo</button>
              </Link>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="hero-progress" key={`progress-${slide}`} />

      </section>

      {/* ══════════════ STATS ══════════════ */}
      <div className="stats-strip">
        <div className="container">
          <div className="stats-strip-inner">
            {[['28+','Years Experience'],['500+','Satisfied Clients'],['100+','Expert Team'],['50+','Core Modules']].map(([num, label]) => (
              <div key={label} className="stats-strip-item">
                <div className="stats-strip-num">{num}</div>
                <div className="stats-strip-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════ TICKER ══════════════ */}
      <div className="ticker-wrap">
        <div className="ticker-content">
          {['Top ERP Company for Automotive Segment · CIO Review','Oracle Gold Partner','ISO 9001:2015 Certified','500+ Enterprises Served Across India','28 Years of Manufacturing Domain Expertise',
            'Top ERP Company for Automotive Segment · CIO Review','Oracle Gold Partner','ISO 9001:2015 Certified','500+ Enterprises Served Across India','28 Years of Manufacturing Domain Expertise',
          ].map((t, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-bullet">◆</span>{t}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════ ABOUT SNIPPET ══════════════ */}
      <section className="section">
        <div className="container">
          <div className="about-section-heading">
            <div className="section-label">About INFOGEN</div>
            <h2 className="section-title about-main-title">
              Engineering-led Software, Built from the Factory Floor
            </h2>
          </div>

          <div className="about-section">
            <div className="about-img-stack">
              <div className="about-img-main">
                <img src={require('../Assets/img17.jpg')} alt="Office" loading="lazy" />
              </div>
            </div>
            <div className="about-text">
              <p>Formed in 1995, IITPL was promoted by engineers with deep roots in automotive and project-based industrial giants across India. With a combined industry experience of <strong>60 man-years</strong>, we don't just build software — we encode decades of operational wisdom into every module.</p>
              <p>Our dedicated team of software professionals continuously evolves the product suite based on real customer feedback, ensuring our solutions remain aligned with the best business processes in use today.</p>
              <div className="about-missions">
                {[
                  { icon: require('../Assets/icon5.png'), key: 'Loyalty', val: 'We are a part of you — deeply invested in your success' },
                  { icon: require('../Assets/icon6.png'), key: 'Reliability', val: 'Available whenever you need us, at every stage' },
                  { icon: require('../Assets/icon7.png'), key: 'Efficiency', val: 'We take your IT headaches so you focus on your core business' },
                ].map(m => (
                  <div key={m.key} className="mission-item">
                    <div className="mission-icon">
                      <img src={m.icon} alt={m.key} loading="lazy" />
                    </div>
                    <div>
                      <div className="mission-key">{m.key}</div>
                      <div className="mission-val">{m.val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 28 }}>
                <Link to="/about"><button className="btn-primary">Our Full Story →</button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ PRODUCTS ══════════════ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <div className="section-label">EXPLORE Product</div>
            <h2 className="section-title nowrap-title">One Platform Every Business Function.</h2>
            <p className="section-sub">From manufacturing floors to executive boardrooms — our integrated products cover every critical business process.</p>
          </div>

          <div className="products-grid">
            {productsRow1.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
          <div className="products-row2-wrapper">
            {productsRow2.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      {/* ══════════════ INDUSTRIES (6 cards, 3×2) ══════════════ */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <div className="section-label">Industries</div>
            <h2 className="section-title">Tailored for Your Vertical</h2>
            <p className="section-sub">Deep domain expertise across manufacturing, pharma, trading and more.</p>
          </div>
          <div className="industries-grid-6">
            {industries.map((ind, idx) => (
              <Link to={`/industries/${ind.id}`} className="industry-card" key={idx}>
                <div className="industry-card-img">
                  <img src={ind.img} alt={ind.name} loading="lazy" />
                </div>
                <div className="industry-card-overlay" />
                <div className="industry-card-content">
                  <h3>{ind.name}</h3>
                  <p>{ind.sub}</p>
                </div>
                <div className="industry-card-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ WHY US ══════════════ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <div className="section-label">Why INFOGEN</div>
            <h2 className="section-title nowrap-title">What Sets Us Apart from Generic ERP Vendors</h2>
            <p className="section-sub">Our founders came from the factory floor before writing a single line of code — and that changes everything.</p>
          </div>
          <div className="why-section">
            <div>
              <div className="why-features-grid">
                {[
                  { icon: require('../Assets/icon1.png'), title: 'Domain Depth', desc: '60+ man-years of manufacturing industry experience built into every workflow.' },
                  { icon: require('../Assets/icon2.png'), title: 'Continuous Improvement', desc: 'Products evolve based on real client feedback — not feature checklists.' },
                  { icon: require('../Assets/icon3.png'), title: 'Long-term Partnership', desc: 'Our clients stay because we stay invested in their outcomes, not just delivery.' },
                  { icon: require('../Assets/icon4.png'), title: 'Certified Excellence', desc: 'ISO 9001:2015 and Oracle Gold Partner certification back every engagement.' },
                ].map(f => (
                  <div key={f.title} className="why-feature-card">
                    <div className="why-feature-icon">
                      <img src={f.icon} alt={f.title} loading="lazy" />
                    </div>
                    <div className="why-feature-title">{f.title}</div>
                    <div className="why-feature-desc">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="why-visual">
              <div className="why-img-wrap">
                <img src={require('../Assets/img25.png')} alt="Team at work" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CLIENTS — Logo pill marquee ══════════════ */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <div className="section-label">OUR CLIENT</div>
            <h2 className="section-title nowrap-title">Trusted by India's Industry Leaders</h2>
            <p className="section-sub">500+ enterprises trust IITPL to power their operations.</p>
          </div>
        </div>

        <div className="clients-marquee-wrap">
          <div className="clients-marquee-inner">
            {[...clients, ...clients].map((c, i) => (
              <div key={i} className="client-logo-dot">
                <img src={c.logo} alt="" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section className="cta-section-gradient">
        <div className="cta-gradient-overlay" />
        <div className="container cta-content">
          <div className="section-label" style={{ color: 'rgba(255,255,255,0.55)' }}>Get Started</div>
          <h2 className="cta-title">Ready to Transform Your Operations?</h2>
          <p className="cta-sub">Schedule a free consultation with our experts and discover how IITPL can unlock efficiency across your enterprise.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact"><button className="btn-cta-primary">Schedule a Free Consultation →</button></Link>
            <Link to="/demo"><button className="btn-cta-outline">Request Demo</button></Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;