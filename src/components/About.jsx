import React, { useState } from 'react';

const About = () => {
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState({ name: '', level: '0%', projects: '' });

  const skillDetails = {
    "User Research": { level: "85%", projects: "AI-Powered Research Summarization, PlanIt Event Management" },
    "Concept Sketching": { level: "90%", projects: "Online Flashcard Learning Platform, AI-Powered Research Summarization" },
    "Storyboarding": { level: "85%", projects: "Online Flashcard Learning Platform, PlanIt Event Management" },
    "Interaction Prototyping": { level: "95%", projects: "PlanIt Event Management, AI-Powered Research Summarization" },
    "Figma": { level: "95%", projects: "All projects (Design System & Prototyping)" },
    "JavaScript": { level: "90%", projects: "AI-Powered Research Summarization, Online Flashcard Learning Platform, PlanIt" },
    "React.js": { level: "90%", projects: "Online Flashcard Learning Platform, PlanIt Event Management" },
    "HTML5": { level: "95%", projects: "All Web Projects" },
    "CSS3": { level: "90%", projects: "All Web Projects (Custom layouts and 3D transitions)" },
    "Node.js": { level: "85%", projects: "PlanIt Event Management, AI-Powered Research Summarization" },
    "MongoDB": { level: "80%", projects: "PlanIt Event Management, AI-Powered Research Summarization" },
    "GitHub": { level: "90%", projects: "All academic and collaborative project versioning" }
  };

  const handleSkillClick = (skillName) => {
    const details = skillDetails[skillName] || { level: "75%", projects: "Various academic tasks" };
    setActiveSkill({ name: skillName, level: details.level, projects: details.projects });
    setSkillModalOpen(true);
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">A multi-disciplinary student combining creative visual logic with solid software engineering principles.</p>
        </div>
        
        <div className="bento-grid-about">
          <div className="bento-card bento-col-8 reveal">
            <div className="bio-flex-container">
              <div className="bio-avatar-wrapper">
                <img src="/img/pixel_avatar.png" alt="Malavika Ganesh M V" className="bio-profile-img" />
                <div className="bio-social-links">
                  <a href="mailto:malavikamvmalu2004@gmail.com" className="btn-retro" aria-label="Email Address">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </a>
                  <a href="https://linkedin.com/in/malavika-ganesh-mv" target="_blank" rel="noreferrer" className="btn-retro" aria-label="LinkedIn Profile">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                  <a href="https://github.com/malavikamv04" target="_blank" rel="noreferrer" className="btn-retro" aria-label="GitHub Profile">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </a>
                </div>
              </div>
              
              <div className="bio-details">
                <h3 className="font-display" style={{fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.25rem', color: 'var(--accent-design)'}}>MALAVIKA GANESH M V</h3>
                <p style={{fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '1rem'}}>
                  I am a <strong>Bachelor of Engineering (B.E.) graduate in Computer Science and Design</strong> from Srinivas Institute of Technology (Batch 2022–2026), with a strong foundation in software development, problem-solving, and user-centered design.
                </p>
                <p style={{fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-secondary)'}}>
                  My academic path integrates structured software development with design frameworks. I specialize in conducting user research, wireframing in Figma, and developing clean front-end interfaces using React, Next.js, and CSS3 grids.
                </p>
              </div>
            </div>
          </div>

          <div className="bento-card bento-col-4 reveal">
            <div className="system-monitor-box h-full" style={{padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
              <div>
                <h4 className="font-pixel" style={{color: 'var(--accent-code)', marginBottom: '1.25rem', fontSize: '1.1rem', borderBottom: '2px dashed rgba(255,255,255,0.1)', paddingBottom: '0.5rem', textTransform: 'uppercase'}}>_SYS_STATUS // DATA</h4>
                <div className="system-monitor-row"><span className="system-monitor-label">BASE_LOC</span><span className="system-monitor-val">Puttur, India</span></div>
                <div className="system-monitor-row"><span className="system-monitor-label">ROLE_TYPE</span><span className="system-monitor-val">Full-Stack / Design</span></div>
                <div className="system-monitor-row"><span className="system-monitor-label">AVAILABILITY</span><span className="system-monitor-val" style={{color: 'var(--accent-design)'}}>Active</span></div>
                <div className="system-monitor-row"><span className="system-monitor-label">TIME_ZONE</span><span className="system-monitor-val">IST (UTC+5:30)</span></div>
              </div>
              <div style={{marginTop: '2rem'}}>
                <p className="font-pixel" style={{fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase'}}>System status OK</p>
                <div style={{height: '6px', background: 'rgba(16,185,129,0.1)', border: '1px solid var(--accent-code)', borderRadius: '3px', overflow: 'hidden', marginTop: '0.25rem'}}>
                  <div style={{height: '100%', background: 'var(--accent-code)', width: '100%'}}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-card bento-col-4 reveal">
            <div style={{padding: '2rem'}}>
              <h4 className="font-pixel" style={{color: 'var(--accent-design)', marginBottom: '1.25rem', fontSize: '1.1rem', borderBottom: '2px dashed rgba(255,255,255,0.1)', paddingBottom: '0.5rem', textTransform: 'uppercase'}}>ACADEMIC_MILESTONES</h4>
              <div className="edu-timeline" style={{gap: '1.25rem'}}>
                <div className="edu-item" style={{borderLeft: '2px solid rgba(255,255,255,0.08)', paddingLeft: '1rem', position: 'relative'}}>
                  <div style={{position: 'absolute', left: '-5px', top: '6px', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)'}}></div>
                  <div className="edu-school" style={{fontSize: '0.95rem', fontWeight: 700}}>Srinivas Inst of Tech</div>
                  <div className="edu-degree" style={{fontSize: '0.8rem', color: 'var(--accent-code)'}}>CS & Design BE</div>
                  <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>VTU | 2022 – 2026</div>
                </div>
                <div className="edu-item" style={{borderLeft: '2px solid rgba(255,255,255,0.08)', paddingLeft: '1rem', position: 'relative'}}>
                  <div style={{position: 'absolute', left: '-5px', top: '6px', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)'}}></div>
                  <div className="edu-school" style={{fontSize: '0.95rem', fontWeight: 700}}>St. Philomena PU College</div>
                  <div className="edu-degree" style={{fontSize: '0.8rem', color: 'var(--accent-code)'}}>PCMB Science</div>
                  <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>State Board | 2020 – 2022</div>
                </div>
                <div className="edu-item" style={{borderLeft: '2px solid rgba(255,255,255,0.08)', paddingLeft: '1rem', position: 'relative'}}>
                  <div style={{position: 'absolute', left: '-5px', top: '6px', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)'}}></div>
                  <div className="edu-school" style={{fontSize: '0.95rem', fontWeight: 700}}>St. Victors High School</div>
                  <div className="edu-degree" style={{fontSize: '0.8rem', color: 'var(--accent-code)'}}>High School</div>
                  <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Distinction | 2018 – 2020</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-card bento-col-8 reveal">
            <div style={{padding: '2rem'}}>
              <h4 className="font-pixel" style={{color: 'var(--accent-code)', marginBottom: '1.25rem', fontSize: '1.1rem', borderBottom: '2px dashed rgba(255,255,255,0.1)', paddingBottom: '0.5rem', textTransform: 'uppercase'}}>terminal Tech Stack // SELECT_ANY_TO_INSPECT</h4>
              
              <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                <div>
                  <div className="font-pixel" style={{fontSize: '0.85rem', color: 'var(--accent-design)', marginBottom: '0.5rem'}}>[01] DESIGN FOCUS //</div>
                  <div className="tag-list" style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                    {['User Research', 'Concept Sketching', 'Storyboarding', 'Interaction Prototyping', 'Figma'].map(skill => (
                      <div key={skill} className="skill-pill btn-retro" onClick={() => handleSkillClick(skill)} style={{padding: '0.4rem 0.8rem', fontSize: '0.85rem', boxShadow: '2px 2px 0px #000'}}>{skill}</div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-pixel" style={{fontSize: '0.85rem', color: 'var(--accent-blue)', marginBottom: '0.5rem'}}>[02] FRONTEND & DEVELOPMENT //</div>
                  <div className="tag-list" style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                    {['JavaScript', 'React.js', 'HTML5', 'CSS3'].map(skill => (
                      <div key={skill} className="skill-pill btn-retro" onClick={() => handleSkillClick(skill)} style={{padding: '0.4rem 0.8rem', fontSize: '0.85rem', boxShadow: '2px 2px 0px #000'}}>{skill}</div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-pixel" style={{fontSize: '0.85rem', color: 'var(--accent-code)', marginBottom: '0.5rem'}}>[03] BACKEND & ENGINEERING //</div>
                  <div className="tag-list" style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                    {['Node.js', 'MongoDB', 'GitHub'].map(skill => (
                      <div key={skill} className="skill-pill btn-retro" onClick={() => handleSkillClick(skill)} style={{padding: '0.4rem 0.8rem', fontSize: '0.85rem', boxShadow: '2px 2px 0px #000'}}>{skill}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Modal directly integrated */}
      {skillModalOpen && (
        <div className="skill-modal active" id="skill-inspector-modal">
          <div className="modal-overlay" onClick={() => setSkillModalOpen(false)}></div>
          <div className="skill-modal-content">
            <button className="modal-close" onClick={() => setSkillModalOpen(false)}>&times;</button>
            <div className="skill-header">
              <h3 className="font-pixel" style={{color: 'var(--accent-code)'}}>{activeSkill.name}</h3>
            </div>
            <div className="skill-body">
              <div className="skill-stat">
                <div className="stat-label">Proficiency Level</div>
                <div className="stat-value">{activeSkill.level}</div>
              </div>
              <div className="skill-bar-container">
                <div className="skill-bar-fill" style={{width: activeSkill.level}}></div>
              </div>
              <div className="skill-stat" style={{marginTop: '1.5rem'}}>
                <div className="stat-label">Applied Projects</div>
                <div className="stat-value" style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>{activeSkill.projects}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
