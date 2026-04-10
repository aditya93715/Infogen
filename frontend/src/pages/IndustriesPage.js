import React from 'react';
import { useParams } from 'react-router-dom';

const industries = {
  manufacturing: {
    title: 'Manufacturing / Automotive',
    emoji: '⚙️',
    description: 'IITPL has deep roots in the manufacturing and automotive sector. With founders having 60+ man-years of industry experience, IITPL solutions are crafted specifically for the pulse of Indian manufacturing.',
    solutions: ['Integral-ERP for end-to-end production management', 'Integral-CRM for dealer & service network', 'Integral-DMS for dealer portal integration', 'Supply Chain Optimization', 'Quality Management & Engineering Change Notices']
  },
  education: {
    title: 'Education',
    emoji: '🎓',
    description: 'IITPL provides technology solutions tailored for educational institutions ranging from schools to universities, enabling better administration, student management, and financial control.',
    solutions: ['Student Information System', 'Fee Management & Receipts', 'Library Management', 'Attendance Tracking', 'Examination Management', 'HR & Payroll for staff']
  },
  trading: {
    title: 'Trading',
    emoji: '💹',
    description: 'For trading companies dealing in multi-location, multi-currency, multi-warehouse environments, IITPL offers integrated solutions to manage purchase, sales, inventory, and financials.',
    solutions: ['Multi-location inventory management', 'Purchase & Sales Order processing', 'Statutory VAT/GST compliance', 'Supplier & customer ledger management', 'Price list & discount management', 'Business Intelligence dashboards']
  },
  'project-based': {
    title: 'Project Based',
    emoji: '🏗️',
    description: 'IITPL\'s project-based industry solutions help companies manage complex project lifecycles — from estimation and budgeting to execution, billing, and closure.',
    solutions: ['Project costing & budgeting', 'Resource allocation & scheduling', 'Milestone billing & invoicing', 'Subcontractor management', 'Project P&L reporting', 'Integration with ERP financials']
  },
  pharmaceuticals: {
    title: 'Pharmaceuticals',
    emoji: '💊',
    description: 'Pharmaceutical companies require stringent quality controls and regulatory compliance. IITPL provides solutions that support batch traceability, quality management, and statutory reporting.',
    solutions: ['Batch & lot tracking', 'Quality Control & QA management', 'Regulatory compliance reporting', 'Expiry date management', 'Distribution & cold-chain tracking', 'Bill of Materials management']
  }
};

const IndustriesPage = () => {
  const { id } = useParams();
  const industry = industries[id] || industries['manufacturing'];

  return (
    <div>
      <div className="page-header">
        <h1>INDUSTRIES</h1>
        <div className="breadcrumb"><a href="/">Home</a> | Industries | {industry.title}</div>
      </div>
      <div style={{ padding: '40px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
          <span style={{ fontSize: '4rem' }}>{industry.emoji}</span>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--navy)' }}>{industry.title}</h2>
        </div>
        <p style={{ lineHeight: 1.8, color: 'var(--text-dark)', marginBottom: 24, maxWidth: 800 }}>{industry.description}</p>
        <h3 style={{ marginBottom: 12 }}>Solutions Offered</h3>
        <ul className="strength-list">
          {industry.solutions.map(s => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default IndustriesPage;