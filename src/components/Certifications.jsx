import React from 'react';

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Formal credentials validating security expertise, design techniques, and programming skills.</p>
        </div>

        <div className="certs-grid reveal">
          <div className="cert-card">
            <div className="cert-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3 className="cert-title">Zero Trust Cyber Associate (ZTCA)</h3>
            <div className="cert-issuer">Zscaler</div>
          </div>

          <div className="cert-card">
            <div className="cert-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8l4 4-4 4M8 12h8"/></svg>
            </div>
            <h3 className="cert-title">Zero Trust Cloud Security</h3>
            <div className="cert-issuer">Zscaler Virtual Internship</div>
          </div>

          <div className="cert-card">
            <div className="cert-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            </div>
            <h3 className="cert-title">NoSQL – MongoDB</h3>
            <div className="cert-issuer">MongoDB by IBM</div>
          </div>

          <div className="cert-card">
            <div className="cert-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
            </div>
            <h3 className="cert-title">Android Developer</h3>
            <div className="cert-issuer">Google Virtual Internship</div>
          </div>

          <div className="cert-card">
            <div className="cert-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <h3 className="cert-title">Drawing Grade Examination</h3>
            <div className="cert-issuer">KSEAB (Lower & Higher Grade) – Distinction</div>
          </div>

          <div className="cert-card">
            <div className="cert-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <h3 className="cert-title">2-Week Patent Course</h3>
            <div className="cert-issuer">AICTE Evaluated</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
