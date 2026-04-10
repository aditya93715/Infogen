import React from 'react';
import { useParams } from 'react-router-dom';

const services = {
  saas: {
    title: 'Integral-On Demand (SaaS)',
    description: 'IITPL offers its flagship products — Integral-ERP, Integral-CRM, Integral-DMS and Integral-SCM — on a Software as a Service (SaaS) platform. This means no upfront infrastructure investment; simply subscribe and go live within days.',
    features: ['No hardware investment required', 'Pay-per-use subscription model', 'Automatic updates and upgrades', 'Data hosted on secure cloud servers', '24/7 access from anywhere', 'Scalable as your business grows']
  },
  'it-facilities': {
    title: 'IT Facilities Management',
    description: 'IITPL provides comprehensive IT Facilities Management services to help organizations maintain, manage and optimize their IT infrastructure.',
    features: ['Network Infrastructure Management', 'Server Administration & Monitoring', 'Desktop & Laptop Support', 'IT Asset Management', 'Help Desk Services', 'Preventive Maintenance']
  },
  payroll: {
    title: 'Payroll Processing',
    description: 'IITPL offers end-to-end payroll processing services including statutory compliance, payslip generation, and full integration with HR and financial modules.',
    features: ['Salary computation & disbursement', 'PF, ESI, PT statutory deductions', 'Income Tax calculations & Form 16', 'Leave & attendance integration', 'Payslip generation & distribution', 'Compliance reporting']
  },
  'custom-dev': {
    title: 'Customized Software Development',
    description: 'IITPL specializes in custom software development on Oracle, VB, .NET, and ASP technologies, providing tailored solutions for manufacturing, project-based and trading companies.',
    features: ['Requirements analysis & consulting', 'On-shore & off-shore development', 'Oracle, VB, .NET, ASP Technologies', 'Web & portal development', 'Legacy system migration', 'Post-deployment support']
  },
  oracle: {
    title: 'Oracle E-business Suite',
    description: 'As an Oracle Gold Partner, IITPL offers implementation, customization and support services for the Oracle E-business Suite, serving clients across manufacturing, trading and project-based industries.',
    features: ['Oracle EBS Implementation', 'Module configuration & customization', 'Data migration from legacy systems', 'User training & change management', 'Post go-live support', 'Performance tuning & optimization']
  }
};

const ServicesPage = () => {
  const { id } = useParams();
  const service = services[id] || services['saas'];

  return (
    <div>
      <div className="page-header">
        <h1>SERVICES</h1>
        <div className="breadcrumb"><a href="/">Home</a> | Services | {service.title}</div>
      </div>
      <div style={{ padding: '40px 30px' }}>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--navy)', marginBottom: 16 }}>{service.title}</h2>
        <p style={{ lineHeight: 1.8, color: 'var(--text-dark)', marginBottom: 24, maxWidth: 800 }}>{service.description}</p>
        <h3 style={{ marginBottom: 12 }}>Key Features</h3>
        <ul className="strength-list">
          {service.features.map(f => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default ServicesPage;