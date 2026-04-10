import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitContactForm } from '../api';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', companyName: '', emailId: '', phoneNo: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await submitContactForm(formData);
      if (res.data.success) {
        setStatus({ type: 'success', message: res.data.message });
        setFormData({ name: '', companyName: '', emailId: '', phoneNo: '', message: '' });
      } else {
        setStatus({ type: 'error', message: res.data.message });
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      {/* ══════════════ PAGE HERO ══════════════ */}
      <div className="page-hero-gradient">
        <div
          className="page-hero-bg"
          style={{ backgroundImage: `url(${require('../Assets/img20.jpg')})` }}
        />
        <div className="page-hero-grad-overlay" />
        <div className="page-hero-content">
          <div className="page-hero-label">Get in Touch</div>
          <h1 className="page-hero-title">Contact Us</h1>
          <p className="page-hero-desc">Reach out to discuss your business requirements or schedule a product demonstration.</p>
          <div className="page-hero-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Contact Us</span>
          </div>
        </div>
      </div>

      {/* ══════════════ CONTACT SECTION ══════════════ */}
      <div className="contact-container">
        <div className="contact-layout">

          {/* ── Left Info Card ── */}
          <div className="contact-info-card">
            <div className="contact-info-lines" />
            <div className="contact-info-content">
              <h2>Integral Infogen Technologies</h2>
              <p>We'd love to hear from you. Reach out to discuss your business requirements or schedule a product demonstration.</p>

              <div className="contact-block">
                <div className="contact-block-title">Corporate Office</div>
                <div className="contact-detail">
                  308, 3rd Floor, Ansal Chamber-II,<br />
                  6, Bhikaji Cama Place,<br />
                  New Delhi – 110066, India
                </div>
              </div>

              <div className="contact-block">
                <div className="contact-block-title">Phone</div>
                <div className="contact-detail">
                  +91-11-26707268<br />+91-11-26707269
                </div>
              </div>

              <div className="contact-block">
                <div className="contact-block-title">Email</div>
                <div className="contact-detail">info@iitpl.com</div>
              </div>

              <div className="contact-block">
                <div className="contact-block-title">Website</div>
                <div className="contact-detail">www.iitpl.com</div>
              </div>
            </div>
          </div>

          {/* ── Right Form Card ── */}
          <div className="contact-form-card">
            <div className="contact-form-inner">
              <h2>Send us a Message</h2>
              <p>Fill in the form below and our team will respond within 1 business day.</p>

              {status.type === 'success' && <div className="form-success">✓ {status.message}</div>}
              {status.type === 'error' && <div className="form-error">✗ {status.message}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Smith" required />
                  </div>
                  <div className="form-group">
                    <label>Company Name</label>
                    <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Acme Industries Ltd." />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" name="emailId" value={formData.emailId} onChange={handleChange} placeholder="john@company.com" required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" name="phoneNo" value={formData.phoneNo} onChange={handleChange} placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your requirements, the product you're interested in, or any questions you have..." required />
                </div>

                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ContactPage;