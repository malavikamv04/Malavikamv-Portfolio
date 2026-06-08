import React, { useState } from 'react';

const Experience = () => {
  const [filter, setFilter] = useState('all');
  const [expandedItems, setExpandedItems] = useState({});

  const toggleExpand = (id) => {
    setExpandedItems(prev => ({
      // Only keep one expanded at a time like accordion
      [id]: !prev[id]
    }));
  };

  const experiences = [
    {
      id: 0,
      type: 'internship',
      meta: '[Present] :: PROCESS_ID_2000',
      title: 'MERN Full Stack Developer Intern',
      company: 'Dheecoding Lab',
      bullets: [
        "Maintained Standard Operating Procedures (SOPs) and comprehensive process documentation to ensure engineering clarity.",
        "Collaborated closely with cross-functional stakeholders on software requirements, client deliverables, and testing procedures.",
        "Ensured visual hierarchy and frontend code standards align with UI mocks during MERN application deployments.",
        "Facilitated issues resolution, bug reporting, and regular project status reporting."
      ]
    },
    {
      id: 1,
      type: 'internship',
      meta: '[Oct – Dec 2025] :: PROCESS_ID_1001',
      title: 'Zero Trust Cloud Security Intern',
      company: 'Zscaler',
      bullets: [
        "Produced detailed cloud security assessment reports and evaluated secure access systems.",
        "Communicated security audits and risk-assessment findings clearly to project managers and stakeholders.",
        "Applied critical thinking to test access controls, identifying loopholes and designing workflows for cloud-based policy configurations."
      ]
    },
    {
      id: 2,
      type: 'internship',
      meta: '[Jan – Mar 2025] :: PROCESS_ID_1002',
      title: 'Android Developer Virtual Internship',
      company: 'Google',
      bullets: [
        "Contributed actively to structured team discussions focused on mobile application flow design and code architecture reviews.",
        "Enhanced problem-solving and technical documentation, writing structured code summaries and outcomes for engineering stakeholders.",
        "Mapped mobile UI design patterns to Android Jetpack elements for optimal user flow."
      ]
    },
    {
      id: 3,
      type: 'leadership',
      meta: '[2025 – 2026] :: PROCESS_ID_1003',
      title: 'Cultural Secretary',
      company: 'Srinivas Institute of Technology (SIT)',
      bullets: [
        "Coordinated college-wide cultural events and managed multi-faceted logistics involving hundreds of participants.",
        "Led cross-functional communication teams, managing marketing assets, public announcements, and volunteer distribution.",
        "Ensured tight timelines and budgetary frameworks were adhered to through agile team coordination."
      ]
    },
    {
      id: 4,
      type: 'leadership',
      meta: '[2024 – 2025] :: PROCESS_ID_1004',
      title: 'President',
      company: 'ACODE Departmental Committee',
      bullets: [
        "Managed full logistics, technical scheduling, and team communications for 10+ departmental technical and cultural events.",
        "Chaired committee meetings, aligned team objectives with faculty constraints, and spearheaded design guidelines for promotional materials.",
        "Acted as the central point of contact for students, external judges, and department sponsors."
      ]
    },
    {
      id: 5,
      type: 'leadership',
      meta: '[2023 – 2024] :: PROCESS_ID_1005',
      title: 'Envision Coordinator',
      company: 'ACODE Departmental Committee',
      bullets: [
        "Organized departmental events and workshops targeting UI/UX and full-stack development methodologies.",
        "Coordinated project schedules with technical design teams, preparing reports and reviews for evaluation committees.",
        "Designed graphics and digital handouts using Adobe Photoshop and Figma for ACODE events."
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Experience & Leadership</h2>
          <p className="section-subtitle">A timeline of internship experience and organizational leadership responsibilities.</p>
        </div>

        <div className="boot-log-container reveal">
          <div className="boot-log-header">
            <span>_OS // SYSTEM_BOOT_LOG: CAREER_HISTORY</span>
            <span>v2.0.26 [STABLE]</span>
          </div>

          <div className="exp-filters" style={{ marginBottom: '2rem' }}>
            <button className={`filter-btn btn-retro ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', boxShadow: '2px 2px 0px #000' }}>All logs</button>
            <button className={`filter-btn btn-retro ${filter === 'internship' ? 'active' : ''}`} onClick={() => setFilter('internship')} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', boxShadow: '2px 2px 0px #000', marginLeft: '0.5rem' }}>Internships</button>
            <button className={`filter-btn btn-retro ${filter === 'leadership' ? 'active' : ''}`} onClick={() => setFilter('leadership')} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', boxShadow: '2px 2px 0px #000', marginLeft: '0.5rem' }}>Leadership</button>
          </div>

          <div className="timeline">
            {experiences.filter(exp => filter === 'all' || exp.type === filter).map(exp => (
              <div key={exp.id} className={`boot-log-item timeline-item ${exp.type} ${expandedItems[exp.id] ? 'expanded' : ''}`} onClick={() => toggleExpand(exp.id)}>
                <div className="boot-log-meta">{exp.meta}</div>
                <h3 className="boot-log-title">{exp.title} <span className="boot-log-company">{exp.company}</span></h3>
                <div className="boot-log-toggle-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  <span>Read Responsibilities</span>
                </div>
                <ul className="boot-log-bullets">
                  {exp.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="font-pixel" style={{ color: 'var(--accent-code)', marginTop: '1.5rem', fontSize: '1.1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', borderTop: '2px dashed rgba(255, 255, 255, 0.1)', paddingTop: '1rem' }}>
            <span>&gt; AWAITING NEXT SELECTION...</span>
            <span className="animate-pulse" style={{ width: '8px', height: '16px', background: 'var(--accent-code)', display: 'inline-block' }}></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
