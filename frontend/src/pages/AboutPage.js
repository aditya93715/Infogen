import React from 'react';
import { Link } from 'react-router-dom';

const clients = [
  { name: 'EEL', logo: require('../Assets/logo1.png') },
  { name: 'EVEREST', logo: require('../Assets/logo2.png') },
  { name: 'ESCORTS', logo: require('../Assets/logo3.png') },
  { name: 'FLSmidth', logo: require('../Assets/logo4.png') },
  { name: 'ISIT', logo: require('../Assets/logo5.png') },
  { name: 'INTERCRAFT', logo: require('../Assets/logo6.png') },
  { name: 'JB', logo: require('../Assets/logo7.png') },
  { name: 'JK TYRE', logo: require('../Assets/logo8.png') },
  { name: 'Leece-Neville', logo: require('../Assets/logo9.png') },
  { name: 'LLOYDS METALS', logo: require('../Assets/logo10.png') },
  { name: 'MAGNETI MARELLI', logo: require('../Assets/logo11.png') },
  { name: 'TATA Motors', logo: require('../Assets/logo12.png') },
];

const AboutPage = () => (
  <div>

    {/* GRADIENT PAGE HERO */}
    <div className="page-hero-gradient">
      <div
        className="page-hero-bg"
        style={{ backgroundImage: `url(${require('../Assets/img6.jpg')})` }}
      />
      <div className="page-hero-grad-overlay" />
      <div className="page-hero-content">
        <div className="page-hero-label">Our Story</div>
        <h1 className="page-hero-title">About IITPL</h1>
        <p className="page-hero-desc">Built by engineers with 60+ man-years of real industry experience — delivering enterprise software since 1995.</p>
        <div className="page-hero-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>About Us</span>
        </div>
      </div>
    </div>

    <div className="about-page-layout">

      {/* Intro Section */}
      <div className="about-intro">
        <div>
          <div className="section-label">The Company</div>
          <h2 className="section-title">Built by Engineers, for Industry</h2>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: 18, fontSize: '0.94rem' }}>
            Formed in <strong>1995</strong>, IITPL was promoted by engineers with vast experience in automotive and project-based industrial giants across India, with a combined industry experience of <strong>60 man-years</strong> outside of IT.
          </p>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: 18, fontSize: '0.94rem' }}>
            They understand the pulse of Manufacturing and Project-based industries, and have absolute clarity about best business processes in vogue today. The team engaged in development and enhancement of the software suite is a dedicated and motivated group of experienced professionals.
          </p>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: '0.94rem' }}>
            <strong>Total client satisfaction</strong> is the ultimate goal set by the IITPL team — a principle that has driven every product decision since day one.
          </p>
          <div style={{ marginTop: 28, display: 'flex', gap: 12 }}>
            <Link to="/contact"><button className="btn-primary">Get in Touch →</button></Link>
            <Link to="/demo"><button className="btn-outline">Request Demo</button></Link>
          </div>
        </div>
        <img
          src={require('../Assets/img4.jpg')}
          alt="IITPL Office"
          loading="lazy"
        />
      </div>

 {/* Mission + Strengths */}
<div className="about-cols">
  <div className="about-col-card">
    <div className="about-col-icon">
      <img src={require('../Assets/icon9.png')} alt="Mission" loading="lazy" />
    </div>
    <h3>Mission Statement</h3>
    <p>IITPL's mission is to be known as a Service Provider with top ranking across these key parameters:</p>
    <div className="param-list">
      {[
        { k: 'Loyalty',     v: 'We are a part of you' },
        { k: 'Reliability', v: 'We are there, whenever you need us, always' },
        { k: 'Efficiency',  v: 'We help you concentrate on your core business' },
        { k: 'Economy',     v: 'We ensure IT investment pays back in the shortest time' },
      ].map(m => (
        <div key={m.k} className="param-item">
          <span className="param-key">{m.k}</span>
          <span className="param-value">{m.v}</span>
        </div>
      ))}
    </div>
  </div>

  <div className="about-col-card">
    <div className="about-col-icon">
      <img src={require('../Assets/icon8.png')} alt="Strength" loading="lazy" />
    </div>
    <h3>Strength Areas</h3>
    <p>IITPL's technical and domain expertise spans a wide range of services and platforms:</p>
    <div className="strength-tags">
      {['Legacy System Porting','Data Migration','Software Consultancy','Oracle Development','VB & .NET Development','ASP Technologies','Web & Portal Development','IT Facilities Management','IT Project Planning','On-shore & Off-shore Dev'].map(s => (
        <span key={s} className="strength-tag">{s}</span>
      ))}
    </div>
  </div>
</div>
      {/* Stats Bar — gradient instead of solid black */}
      <div className="about-stats-bar">
        {[['1995','Year Founded'],['28+','Years Active'],['500+','Clients Served'],['60','Man-Years Exp.'],['100+','Team Members']].map(([n, l]) => (
          <div key={l} style={{ textAlign: 'center', color: 'white' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>{n}</div>
            <div style={{ fontSize: '0.72rem', opacity: 0.55, marginTop: 6, letterSpacing: '0.04em' }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Clients - 6 logos in one row */}
      <div style={{ marginBottom: 60 }}>
        <div className="section-label">Our Clients</div>
        <h2 className="section-title" style={{ marginBottom: 28 }}>Trusted by Industry Leaders</h2>
        
        {/* Row 1 - First 6 logos */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 20,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 30
        }}>
          {clients.slice(0, 6).map((c, index) => (
            <div key={index}
              style={{ 
                padding: '15px', 
                background: 'var(--white)', 
                border: '1px solid var(--border)', 
                borderRadius: '3px', 
                transition: 'all 0.2s', 
                cursor: 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.background = 'var(--ink)'; 
                e.currentTarget.style.borderColor = 'var(--ink)'; 
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.background = 'var(--white)'; 
                e.currentTarget.style.borderColor = 'var(--border)'; 
              }}
            >
              <img 
                src={c.logo} 
                alt={c.name} 
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain'
                }}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Row 2 - Next 6 logos */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 20,
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {clients.slice(6, 12).map((c, index) => (
            <div key={index}
              style={{ 
                padding: '15px', 
                background: 'var(--white)', 
                border: '1px solid var(--border)', 
                borderRadius: '3px', 
                transition: 'all 0.2s', 
                cursor: 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.background = 'var(--ink)'; 
                e.currentTarget.style.borderColor = 'var(--ink)'; 
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.background = 'var(--white)'; 
                e.currentTarget.style.borderColor = 'var(--border)'; 
              }}
            >
              <img 
                src={c.logo} 
                alt={c.name} 
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain'
                }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', background: 'var(--gray-50)', borderRadius: '3px', padding: '52px 32px', border: '1px solid var(--border)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 12 }}>Want to know more?</h2>
        <p style={{ color: 'var(--gray-400)', marginBottom: 28 }}>Talk to our team and see how IITPL can work for your business.</p>
        <Link to="/contact"><button className="btn-primary">Get in Touch →</button></Link>
      </div>

    </div>
  </div>
);

export default AboutPage;