import React, { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    setTimeout(() => {
      if (formState.name && formState.email) {
        setStatus({
          type: 'success',
          message: `<strong>Thank you, ${formState.name}!</strong> Your message has been sent successfully. I'll get back to you shortly at ${formState.email}.`
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: "<strong>Error!</strong> Please fill in all required fields."
        });
      }
      setIsSubmitting(false);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.id.replace('form-', '')]: e.target.value
    });
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title font-pixel" style={{ background: 'none', WebkitTextFillColor: 'var(--text-primary)', textTransform: 'uppercase', fontSize: '2rem' }}>SMTP_MAIL_CLIENT // SEND_MESSAGE</h2>
          <p className="section-subtitle">If you're looking for a self-starter who excels at cross-functional communication and design prototyping, I'd love to hear from you.</p>
        </div>

        <div className="contact-grid reveal">
          <div className="bento-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 className="font-pixel" style={{ color: 'var(--accent-design)', marginBottom: '1.25rem', fontSize: '1.1rem', borderBottom: '2px dashed rgba(255,255,255,0.1)', paddingBottom: '0.5rem', textTransform: 'uppercase' }}>TRANSMISSION_PARAMETERS</h4>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                Have an exciting project, research concept, or role in mind? Feel free to execute a message transmission.
              </p>
              
              <div className="contact-quick" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="contact-item">
                  <div className="contact-icon" style={{ border: '2px solid var(--text-primary)', boxShadow: '2px 2px 0px #000', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-design)', background: 'rgba(255,255,255,0.03)' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div className="contact-details">
                    <h4>Email</h4>
                    <p><a href="mailto:malavikamvmalu2004@gmail.com">malavikamvmalu2004@gmail.com</a></p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" style={{ border: '2px solid var(--text-primary)', boxShadow: '2px 2px 0px #000', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-design)', background: 'rgba(255,255,255,0.03)' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </div>
                  <div className="contact-details">
                    <h4>LinkedIn</h4>
                    <p><a href="https://linkedin.com/in/malavika-ganesh-mv" target="_blank" rel="noreferrer">in/malavika-ganesh-mv</a></p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon" style={{ border: '2px solid var(--text-primary)', boxShadow: '2px 2px 0px #000', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-design)', background: 'rgba(255,255,255,0.03)' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </div>
                  <div className="contact-details">
                    <h4>GitHub</h4>
                    <p><a href="https://github.com/malavikamv04" target="_blank" rel="noreferrer">github.com/malavikamv04</a></p>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ borderTop: '2px dashed rgba(255,255,255,0.1)', paddingTop: '1rem', marginTop: '2rem' }}>
              <span className="font-pixel" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>HOST: SMTP_RELAY_ACTIVE</span>
            </div>
          </div>

          <div className="bento-card" style={{ padding: '2rem' }}>
            <form className="contact-form" id="portfolio-contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="form-name" className="form-label font-pixel" style={{ textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--accent-code)' }}>[01] Full Name</label>
                  <input type="text" id="form-name" className="form-control" placeholder="E.g., Jane Doe" required value={formState.name} onChange={handleChange} style={{ border: '2px solid var(--text-primary)', borderRadius: '4px', boxShadow: '2px 2px 0px #000', background: 'var(--bg-tertiary)' }} />
                </div>
                <div className="form-group">
                  <label htmlFor="form-email" className="form-label font-pixel" style={{ textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--accent-code)' }}>[02] Email Address</label>
                  <input type="email" id="form-email" className="form-control" placeholder="E.g., jane@example.com" required value={formState.email} onChange={handleChange} style={{ border: '2px solid var(--text-primary)', borderRadius: '4px', boxShadow: '2px 2px 0px #000', background: 'var(--bg-tertiary)' }} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="form-subject" className="form-label font-pixel" style={{ textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--accent-code)' }}>[03] Subject</label>
                <input type="text" id="form-subject" className="form-control" placeholder="Collaboration / Job Opportunity" required value={formState.subject} onChange={handleChange} style={{ border: '2px solid var(--text-primary)', borderRadius: '4px', boxShadow: '2px 2px 0px #000', background: 'var(--bg-tertiary)' }} />
              </div>

              <div className="form-group">
                <label htmlFor="form-message" className="form-label font-pixel" style={{ textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--accent-code)' }}>[04] Your Message</label>
                <textarea id="form-message" className="form-control" placeholder="Tell me about your project, team, or ideas..." required value={formState.message} onChange={handleChange} style={{ border: '2px solid var(--text-primary)', borderRadius: '4px', boxShadow: '2px 2px 0px #000', background: 'var(--bg-tertiary)', height: '120px' }}></textarea>
              </div>

              {status.message && (
                <div id="form-status" className={`form-status ${status.type}`} dangerouslySetInnerHTML={{ __html: status.message }}></div>
              )}

              <button type="submit" className="btn-retro btn-retro-primary" id="form-submit-btn" disabled={isSubmitting} style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                {isSubmitting ? (
                  <>Sending... <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="floating-icon"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></>
                ) : (
                  <>Execute Transmission / Save to Disk <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
