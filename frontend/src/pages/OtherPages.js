import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// ═══════════════════════════════════════════════════
// SERVICES PAGE
// ═══════════════════════════════════════════════════

const services = {
  saas: {
    title: 'Integral-On Demand (SaaS)',
    tagline: 'Enterprise power without upfront infrastructure investment.',
    img: require('../Assets/img40.png'),
    description: `IITPL offers its flagship products — Integral-ERP, Integral-CRM, Integral-DMS and Integral-SCM — on a Software as a Service (SaaS) platform. Simply subscribe and go live within days, with no hardware investment required.`,
    features: ['No hardware or server investment required','Pay-per-use subscription model','Automatic updates and product upgrades','Data hosted on secure, compliant cloud servers','24/7 access from any device or location','Scalable as your business grows'],
  },
  'it-facilities': {
    title: 'IT Facilities Management',
    tagline: 'End-to-end IT infrastructure management so you can focus on business.',
    img: require('../Assets/img41.png'),
    description: `IITPL provides comprehensive IT Facilities Management services to help organizations maintain, manage and optimize their IT infrastructure — from networks and servers to desktops and help desks.`,
    features: ['Network Infrastructure Management','Server Administration & Monitoring','Desktop & Laptop Support','IT Asset Management & Tracking','Help Desk & Incident Management Services','Preventive Maintenance Scheduling'],
  },
  payroll: {
    title: 'Payroll Processing',
    tagline: 'Accurate, compliant and fully automated payroll management.',
    img: require('../Assets/img42.png'),
    description: `IITPL offers end-to-end payroll processing services including statutory compliance, payslip generation and full integration with HR and financial modules.`,
    features: ['Salary computation & bank disbursement','PF, ESI, PT statutory deductions','Income Tax calculations & Form 16 generation','Leave & attendance module integration','Digital payslip generation & distribution','Monthly statutory compliance reporting'],
  },
  'custom-dev': {
    title: 'Customized Software Development',
    tagline: 'Bespoke solutions built on proven enterprise technology platforms.',
    img: require('../Assets/img43.png'),
    description: `IITPL specializes in custom software development on Oracle, VB, .NET, and ASP technologies, providing tailored solutions for manufacturing, project-based and trading companies.`,
    features: ['Requirements analysis & business consulting','On-shore & off-shore development models','Oracle, VB, .NET, ASP Technologies','Web application & portal development','Legacy system migration & data porting','Post-deployment support & maintenance'],
  },
  oracle: {
    title: 'Oracle E-business Suite',
    tagline: 'Implementation, customization and support from a certified Oracle Gold Partner.',
    img: require('../Assets/img44.png'),
    description: `As an Oracle Gold Partner, IITPL offers implementation, customization and ongoing support services for the Oracle E-business Suite across manufacturing, trading and project-based industries.`,
    features: ['Oracle EBS Implementation & Configuration','Module customization & extension development','Data migration from legacy systems','User training & change management programs','Post go-live support & optimization','Performance tuning & troubleshooting'],
  }
};

export const ServicesPage = () => {
  const { id } = useParams();
  const service = services[id] || services['saas'];

  return (
    <div>
      {/* GRADIENT PAGE HERO */}
      <div className="page-hero-gradient">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${service.img})` }} />
        <div className="page-hero-grad-overlay" />
        <div className="page-hero-content">
          <div className="page-hero-label">Services</div>
          <h1 className="page-hero-title">{service.title}</h1>
          <p className="page-hero-desc">{service.tagline}</p>
          <div className="page-hero-breadcrumb">
            <Link to="/">Home</Link><span>›</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>Services</span><span>›</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>{service.title}</span>
          </div>
        </div>
      </div>

      <div className="service-layout">
       

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginBottom: 40 }}>
          <div>
            <div className="section-label">Overview</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 16, color: 'var(--ink)' }}>{service.tagline}</h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: '0.9rem' }}>{service.description}</p>
            <div style={{ marginTop: 28 }}>
              <Link to="/contact"><button className="btn-primary">Discuss Your Requirements →</button></Link>
            </div>
          </div>
          <div>
            <div className="section-label">Key Features</div>
            <div className="service-features-grid" style={{ marginTop: 8 }}>
              {service.features.map(f => (
                <div key={f} className="service-feature-item">
                  <div className="service-feature-check">✓</div>
                  <div className="service-feature-text">{f}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-xl)', padding: '36px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20, border: '1px solid var(--border)' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: 4 }}>Explore Other Services</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--gray-400)' }}>Discover our full range of IT services and solutions.</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(services).filter(([k]) => k !== id).map(([k, s]) => (
              <Link key={k} to={`/services/${k}`}>
                <button style={{ padding: '8px 14px', border: '1px solid var(--border)', borderRadius: '3px', background: 'white', fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s', color: 'var(--gray-500)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ink)'; e.currentTarget.style.color = 'var(--ink)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--gray-500)'; }}>
                  {s.title}
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


// ═══════════════════════════════════════════════════
// INDUSTRIES PAGE
// ═══════════════════════════════════════════════════

const industries = {
  manufacturing: {
    title: 'Manufacturing / Automotive',
    img: require('../Assets/img30.png'),
    img1: require('../Assets/img28.png'),
    description: `IITPL has deep roots in the manufacturing and automotive sector. With founders having 60+ man-years of industry experience, our solutions are crafted specifically for the pulse of Indian manufacturing — from shop floor to boardroom.`,
    solutions: ['End-to-end production planning & monitoring','Dealer & service network management via Integral-CRM','Dealer portal integration with Integral-DMS','Supply chain optimization across vendor networks','Quality Management & Engineering Change Notices','Financial integration with production costing'],
  },
  education: {
    title: 'Education',
    img: require('../Assets/img32.png'),
    img1: require('../Assets/img33.png'),
    description: `IITPL provides technology solutions tailored for educational institutions ranging from schools to universities, enabling better administration, student lifecycle management, and financial control.`,
    solutions: ['Student Information System with full lifecycle tracking','Fee Management, invoicing & receipt generation','Library Management System','Biometric Attendance Tracking & reporting','Examination Management & result processing','HR & Payroll for teaching and administrative staff'],
  },
  trading: {
    title: 'Trading',
    img: require('../Assets/img34.png'),
    img1: require('../Assets/img35.png'),
    description: `For trading companies operating across multiple locations, currencies and warehouses, IITPL offers integrated solutions to manage purchase, sales, inventory, and financials seamlessly.`,
    solutions: ['Multi-location, multi-warehouse inventory management','Purchase & Sales Order processing workflows','Statutory GST / VAT compliance reporting','Supplier and customer ledger management','Price list & discount management engine','Business Intelligence dashboards for trading analytics'],
  },
  'project-based': {
    title: 'Project Based',
    img: require('../Assets/img36.png'),
    img1: require('../Assets/img37.png'),
    description: `IITPL's project-based industry solutions help companies manage complex project lifecycles — from estimation and budgeting to execution, billing, and closure — with complete financial visibility.`,
    solutions: ['Project costing, budgeting & variance analysis','Resource allocation & scheduling tools','Milestone-based billing & invoicing','Subcontractor & vendor management','Project P&L and performance reporting','Integration with ERP financial modules'],
  },
  pharmaceuticals: {
    title: 'Pharmaceuticals',
    img: require('../Assets/img38.png'),
    img1: require('../Assets/img39.png'),
    description: `Pharmaceutical companies require stringent quality controls and regulatory compliance. IITPL provides solutions that support batch traceability, quality management, and statutory reporting for pharma operations.`,
    solutions: ['Batch & lot tracking with full traceability','Quality Control & QA management workflows','Regulatory compliance & statutory reporting','Expiry date management & FIFO controls','Distribution & cold-chain inventory tracking','Bill of Materials and formulation management'],
  }
};

export const IndustriesPage = () => {
  const { id } = useParams();
  const industry = industries[id] || industries['manufacturing'];

  return (
    <div>
      {/* GRADIENT PAGE HERO */}
      <div className="page-hero-gradient">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${industry.img})` }} />
        <div className="page-hero-grad-overlay" />
        <div className="page-hero-content">
          <div className="page-hero-label">Industries</div>
          <h1 className="page-hero-title">{industry.title}</h1>
          <p className="page-hero-desc">{industry.description.slice(0, 120)}...</p>
          <div className="page-hero-breadcrumb">
            <Link to="/">Home</Link><span>›</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>Industries</span><span>›</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>{industry.title}</span>
          </div>
        </div>
      </div>

        <div className="industry-detail">
        <div className="industry-hero">
          <img src={industry.img1} alt={industry.title} loading="lazy" />
          <div className="industry-hero-overlay">
            <div className="industry-hero-content">
              <h2>{industry.title}</h2>
              <p>{industry.description}</p>
            </div>
          </div>
        </div>

        <div className="section-label">Solutions We Offer</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 28, color: 'var(--ink)' }}>
          How IITPL Serves the {industry.title} Sector
        </h2>

        <div className="industry-solutions-grid">
          {industry.solutions.map(s => (
            <div key={s} className="industry-solution-card">{s}</div>
          ))}
        </div>

        <div style={{ marginTop: 48, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <Link to="/contact"><button className="btn-primary">Talk to an Expert →</button></Link>
          <Link to="/demo"><button className="btn-outline">See a Demo</button></Link>
        </div>
      </div>
    </div>
  );
};


// ═══════════════════════════════════════════════════
// NEWS PAGE
// ═══════════════════════════════════════════════════

const newsItems = [
  {
    date: 'March 2024',
    title: 'IITPL recognized as Top ERP Company for Automotive Segment by CIO Review Magazine',
    desc: 'We are proud to be recognized for our excellence in delivering ERP solutions to the Automotive sector. This honor reflects the dedication of our entire team.',
    img: require('../Assets/img12.jpg'),
    img1: require('../Assets/img3.jpg'),
  },
  {
    date: 'January 2024',
    title: 'IITPL launches SaaS platform for Integral-CRM',
    desc: 'Our CRM product is now available on-demand via the cloud, making it significantly easier for SMEs to adopt enterprise-grade customer management capabilities.',
    img: require('../Assets/img12.jpg'),
    img1: require('../Assets/img21.jpg'),
  },
  {
    date: 'October 2023',
    title: 'Oracle Gold Partner Status Successfully Renewed',
    desc: 'IITPL has successfully renewed its Oracle Gold Partner certification, reaffirming our commitment to delivering world-class Oracle-based enterprise solutions.',
    img: require('../Assets/img12.jpg'),
    img1: require('../Assets/img24.jpg'),
  },
];

export const NewsPage = () => (
  <div>
    <div className="page-hero-gradient">
      <div className="page-hero-bg" style={{ backgroundImage: `url(${require('../Assets/img18.jpg')})` }} />
      <div className="page-hero-grad-overlay" />
      <div className="page-hero-content">
        <div className="page-hero-label">Latest Updates</div>
        <h1 className="page-hero-title">News &amp; Events</h1>
        <p className="page-hero-desc">Stay up to date with IITPL's latest milestones, product launches and industry recognition.</p>
        <div className="page-hero-breadcrumb">
          <Link to="/">Home</Link><span>›</span>
          <span style={{ color: 'rgba(255,255,255,0.55)' }}>News &amp; Events</span>
        </div>
      </div>
    </div>

    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '56px 32px' }}>
      {newsItems.map(n => (
        <div key={n.title} className="news-card">
          <div className="news-card-img">
            <img src={n.img1} alt={n.title} loading="lazy" />
          </div>
          <div className="news-card-content">
            <div className="news-date">{n.date}</div>
            <h3>{n.title}</h3>
            <p>{n.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);


// ═══════════════════════════════════════════════════
// CAREERS PAGE
// ═══════════════════════════════════════════════════

const jobs = [
  { role: 'ERP Consultant',   exp: '2–5 years', skills: 'Oracle, Manufacturing ERP, SQL Server', type: 'Full-time · New Delhi' },
  { role: '.NET Developer',   exp: '1–3 years', skills: 'C#, ASP.NET, SQL Server, REST APIs',    type: 'Full-time · New Delhi' },
  { role: 'Business Analyst', exp: '3–6 years', skills: 'Manufacturing domain, Process mapping, ERP', type: 'Full-time · New Delhi' },
];

export const CareersPage = () => (
  <div>
    <div className="page-hero-gradient">
      <div className="page-hero-bg" style={{ backgroundImage: `url(${require('../Assets/img22.jpg')})` }} />
      <div className="page-hero-grad-overlay" />
      <div className="page-hero-content">
        <div className="page-hero-label">Join Us</div>
        <h1 className="page-hero-title">Careers at IITPL</h1>
        <p className="page-hero-desc">Build your career at the intersection of industry expertise and cutting-edge enterprise technology.</p>
        <div className="page-hero-breadcrumb">
          <Link to="/">Home</Link><span>›</span>
          <span style={{ color: 'rgba(255,255,255,0.55)' }}>Careers</span>
        </div>
      </div>
    </div>

    <div style={{ maxWidth: 900, margin: '0 auto', padding: '56px 32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginBottom: 56, alignItems: 'center' }}>
        <div>
          <div className="section-label">Why Join IITPL</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 14 }}>Build Your Career at the Intersection of Industry and Technology</h2>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: '0.9rem' }}>IITPL offers a dynamic work environment, exposure to diverse industries, and meaningful opportunities to grow alongside a team of experienced professionals.</p>
        </div>
        <img
          src={require('../Assets/img17.jpg')}
          alt="Team" loading="lazy"
          style={{ borderRadius: '4px', width: '100%', height: 260, objectFit: 'cover', boxShadow: 'var(--shadow-lg)' }}
        />
      </div>

      <div className="section-label" style={{ marginBottom: 18 }}>Open Positions</div>
      {jobs.map(j => (
        <div key={j.role} className="job-card">
          <div>
            <div className="job-title">{j.role}</div>
            <div className="job-meta">
              <span className="job-meta-item">⏱ {j.exp}</span>
              <span className="job-meta-item">📍 {j.type}</span>
              <span className="job-meta-item" style={{ color: 'var(--gray-300)' }}>🛠 {j.skills}</span>
            </div>
          </div>
          <button className="btn-primary" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>Apply Now →</button>
        </div>
      ))}

      <div style={{ marginTop: 36, textAlign: 'center', padding: '36px 28px', background: 'var(--gray-50)', borderRadius: '3px', border: '1px solid var(--border)' }}>
        <p style={{ color: 'var(--gray-400)', marginBottom: 16, fontSize: '0.875rem' }}>Don't see a role that fits? Send us your CV and we'll keep you in mind for future openings.</p>
        <Link to="/contact"><button className="btn-outline">Send Your CV</button></Link>
      </div>
    </div>
  </div>
);


// ═══════════════════════════════════════════════════
// DEMO PAGE
// ═══════════════════════════════════════════════════

export const DemoPage = () => (
  <div>
    <div className="page-hero-gradient">
      <div className="page-hero-bg" style={{ backgroundImage: `url(${require('../Assets/img31.jpg')})` }} />
      <div className="page-hero-grad-overlay" />
      <div className="page-hero-content">
        <div className="page-hero-label">See It Live</div>
        <h1 className="page-hero-title">Request a Demo</h1>
        <p className="page-hero-desc">Experience IITPL's product suite with a personalized walkthrough tailored to your industry and needs.</p>
        <div className="page-hero-breadcrumb">
          <Link to="/">Home</Link><span>›</span>
          <span style={{ color: 'rgba(255,255,255,0.55)' }}>Online Demo</span>
        </div>
      </div>
    </div>

    <div style={{ maxWidth: 960, margin: '0 auto', padding: '56px 32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', marginBottom: 60 }}>
        <div>
          <div className="section-label">Personalized Walkthrough</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 16 }}>Experience IITPL Products First-Hand</h2>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: 24, fontSize: '0.9rem' }}>Our consultants will walk you through features relevant to your industry and business needs — no generic sales pitch, just a focused look at how IITPL solves your specific challenges.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['30–45 minute focused session','Tailored to your industry vertical','Live product walkthrough with Q&A','No commitment required'].map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
                <span style={{ color: 'var(--ink)', fontWeight: 700 }}>✓</span>{f}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link to="/contact">
              <button className="btn-primary" style={{ fontSize: '0.95rem', padding: '15px 32px' }}>Schedule Your Demo →</button>
            </Link>
          </div>
        </div>
        <img
          src={require('../Assets/img12.jpg')}
          alt="Demo session" loading="lazy"
          style={{ borderRadius: '4px', width: '100%', height: 380, objectFit: 'cover', boxShadow: 'var(--shadow-xl)' }}
        />
      </div>

      <div style={{ background: 'var(--gray-50)', borderRadius: '3px', padding: '40px', border: '1px solid var(--border)' }}>
        <div className="section-label" style={{ marginBottom: 16 }}>What You Can Demo</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          {[
            { name: 'Integral-ERP',    link: '/products/erp' },
            { name: 'Integral-CRM',    link: '/products/crm' },
            { name: 'Integral-DMS',    link: '/products/dms' },
            { name: 'Integral-SCM',    link: '/products/scm' },
          ].map(p => (
            <Link key={p.name} to={p.link}>
              <div style={{ padding: '16px', background: 'white', border: '1px solid var(--border)', borderRadius: '3px', textAlign: 'center', fontSize: '0.84rem', fontWeight: 600, color: 'var(--gray-500)', transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ink)'; e.currentTarget.style.color = 'var(--ink)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--gray-500)'; }}>
                {p.name}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </div>
);