import React, { useState, useEffect } from 'react';

const projectsData = [
  {
    title: "AI-Powered Research Summarization & Visualization",
    badges: ["Design", "Code"],
    skillsDesign: ["Figma Prototyping", "User Research", "User Personas", "Concept Sketching", "Interface Layout"],
    skillsCode: ["Next.js", "Express.js", "TypeScript", "D3.js Graphing", "API Design", "Agile Management"],
    designResearch: "Conducted virtual user research sessions with 8 research assistants and PhD candidates. Created 3 distinct user personas (The Overwhelmed Academic, The Visual Synthesizer, The Cross-Disciplinary Scholar) to outline how they scan, annotate, and cluster key literature themes. Mapped out Figma user flows to visual layout frameworks.",
    designStoryboard: "Produced structured storyboards mapping out the cognitive load of a researcher reading long PDFs. Defined specific UI design patterns such as side-by-side split view, floating tool palettes, and card-based grouping to organize themes.",
    designPrototype: "Developed a Figma high-fidelity prototype simulating node-based visualization maps of literature networks. Tested micro-interactions for linking cards, scaling node circles, and zooming canvas states.",
    codeStack: "Built a modular full-stack application using Next.js (React), Express.js backend, and TypeScript. Implemented clean MVC architecture separation, isolating API routers from core semantic extraction service layers.",
    codeFeatures: [
      "Integrated automated text extraction using a Node-based Python bridge to process uploaded PDFs.",
      "Rendered dynamic SVG-based relation graphs utilizing D3.js and React state wrappers, enabling draggable nodes.",
      "Implemented local caching system for rapid rendering of previously summarized assets."
    ],
    codeHandoff: "Managed project milestones with agile practices. Created comprehensive software design documentation (SDD) outlining API schemas, and maintained a Figma-to-Code styling guide for pixel-perfect CSS variables."
  },
  {
    title: "Online Flashcard Learning Platform",
    badges: ["Design", "Code"],
    skillsDesign: ["Concept Sketching", "Storyboarding", "Spaced Repetition UX", "Figma Prototyping", "Cognitive Walkthrough"],
    skillsCode: ["React.js", "CSS3 3D Transitions", "Local Storage Caching", "Spaced Repetition Alg.", "Performance Tuning"],
    designResearch: "Analyzed study habits of undergraduate students, finding that visual memory cues increase recall speed by 40%. Sketched 12 concepts for flashcard flip styles, layout grids, and dashboard feedback charts.",
    designStoryboard: "Created storyboards mapping out the end-to-end flow of a student: importing study material, generating flashcards, studying with spaced repetition, and tracking metrics. Defined clear information hierarchy to keep flashcards readable on small screens.",
    designPrototype: "Built interactive Figma prototypes focusing on spatial transitions: cards flipping, sliding left/right, and expanding into progress graphs. Conducted cognitive walkthroughs with users to test speed.",
    codeStack: "Developed a lightweight single-page application using React.js and CSS3 grid/flexbox systems. Structured local storage caching to support offline study modes.",
    codeFeatures: [
      "Implemented interactive CSS 3D transitions for cards (backface-visibility).",
      "Built spaced-repetition logic (SuperMemo SM-2 variation) calculating card intervals.",
      "Styled a custom responsive dashboard with interactive SVG progress indicators."
    ],
    codeHandoff: "Ran performance audits using Lighthouse, optimization of image assets, and lazy loading. Documented test suites validating state updates and responsive layouts across viewport sizes."
  },
  {
    title: "PlanIt – Event Management Platform",
    badges: ["Design", "Code"],
    skillsDesign: ["Persona Mapping", "Role-Based UX", "Design Systems", "Figma Components", "User Flows"],
    skillsCode: ["Node.js", "Express.js", "MongoDB", "JWT Security", "Role-Based Auth", "Handoff Systems"],
    designResearch: "Mapped out event coordinator and guest pain points. Drafted role-specific UX workflows and storyboards for four distinct user personas: Admin, Host, User, and Volunteer. Highlighted permission matrix requirements in initial sketches.",
    designStoryboard: "Storyboarded user flows for volunteers checking in guests via QR code scanner and hosts viewing revenue dashboards in real-time. Established a consistent UI grid pattern and components across all dashboard roles.",
    designPrototype: "Created a comprehensive interactive design system in Figma. Developed prototype flows for event creation wizards, booking gates, ticket generation, and custom volunteer role assignments.",
    codeStack: "Built a secure, scalable platform using React.js on the frontend, Node.js/Express.js on the backend, and MongoDB database for flexible event schema mapping.",
    codeFeatures: [
      "Implemented JWT role-based authorization gates, preventing admin/volunteer panels from unauthorized requests.",
      "Built real-time ticket scanning, event dashboards showing guest metrics, and automated PDF ticket generators.",
      "Created dynamic data pipeline representing ticket sales analytics."
    ],
    codeHandoff: "Created a structured Figma-to-code handoff guideline, translating tokens to standard CSS variables. Formulated testing documentation mapping security constraints and role-based test cases."
  }
];

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeTab, setActiveTab] = useState('design');
  const [loading, setLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const openProject = (index) => {
    setModalOpen(true);
    setActiveProject(null); // Clear previous content
    setLoading(true);
    setLoadingProgress(0);
    setActiveTab('design'); // Reset tab

    // Simulate cartridge loading
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setLoadingProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setActiveProject(projectsData[index]);
        setLoading(false);
      }
    }, 120);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <>
      <section id="projects" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header reveal">
            <h2 className="section-title font-pixel" style={{ background: 'none', WebkitTextFillColor: 'var(--text-primary)', textTransform: 'uppercase', fontSize: '2rem' }}>C:\\USERS\\MALAVIKA\\PROJECTS</h2>
            <p className="section-subtitle">Select any project executable below to load its design blueprints and codebase details.</p>
          </div>

          <div className="project-grid-retro reveal">
            <div className="project-card-retro" onClick={() => openProject(0)}>
              <div className="project-card-header-retro">
                <div className="project-icon-folder">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                </div>
                <span className="project-exe-badge">summarizer.exe</span>
              </div>
              <h3 className="project-title-retro">AI-Powered Research Summarization</h3>
              <p className="project-desc-retro">An intelligence tool designed to help academics read and map out visual research flows across multiple personas.</p>
              <div className="project-tags-retro">
                <span className="project-tag-retro">Figma</span>
                <span className="project-tag-retro">Next.js</span>
                <span className="project-tag-retro">TypeScript</span>
              </div>
              <button className="btn-retro" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>Run Executable</button>
            </div>

            <div className="project-card-retro" onClick={() => openProject(1)}>
              <div className="project-card-header-retro">
                <div className="project-icon-folder">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                </div>
                <span className="project-exe-badge">flashcards.exe</span>
              </div>
              <h3 className="project-title-retro">Online Flashcard Learning Platform</h3>
              <p className="project-desc-retro">A highly visual platform featuring concept sketching, layout iterations, storyboarding, and responsive learning flows.</p>
              <div className="project-tags-retro">
                <span className="project-tag-retro">User Research</span>
                <span className="project-tag-retro">React.js</span>
                <span className="project-tag-retro">CSS3</span>
              </div>
              <button className="btn-retro" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>Run Executable</button>
            </div>

            <div className="project-card-retro" onClick={() => openProject(2)}>
              <div className="project-card-header-retro">
                <div className="project-icon-folder">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                </div>
                <span className="project-exe-badge">planit_event.exe</span>
              </div>
              <h3 className="project-title-retro">PlanIt – Event Management</h3>
              <p className="project-desc-retro">A role-based dashboard for Admins, Hosts, Users, and Volunteers, complete with wireframes and Figma-to-code handoffs.</p>
              <div className="project-tags-retro">
                <span className="project-tag-retro">Personas</span>
                <span className="project-tag-retro">Figma Prototypes</span>
                <span className="project-tag-retro">Node.js</span>
              </div>
              <button className="btn-retro" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>Run Executable</button>
            </div>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div className="project-modal active" id="project-detail-modal">
          <div className="modal-overlay" onClick={closeModal}></div>
          <div className={`modal-container ${loading ? 'loading-active' : ''}`}>
            <button className="modal-close" onClick={closeModal}>&times;</button>
            
            {loading ? (
              <div className="cartridge-loader" id="cartridge-loader">
                <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-code)', margin: '2rem auto', textAlign: 'center', maxWidth: '320px' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }} className="animate-pulse">LOADING CARTRIDGE...</div>
                  <div style={{ fontSize: '1.2rem', letterSpacing: '2px', marginBottom: '1rem' }}>
                    [ <span>{'■'.repeat(Math.floor(loadingProgress / 10)) + '□'.repeat(10 - Math.floor(loadingProgress / 10))}</span> ]
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>MOUNTING SLOT_A :: READY</div>
                </div>
              </div>
            ) : activeProject && (
              <div className="modal-body-content">
                <div className="modal-header-info">
                  <div className="modal-project-meta">
                    {activeProject.badges.map(b => (
                      <span key={b} className={`project-badge ${b.toLowerCase()}`}>{b}</span>
                    ))}
                  </div>
                  <h3 className="modal-project-title">CARTRIDGE_SLOT_A:// [{activeProject.title.toUpperCase()}]</h3>
                </div>
                
                <div className="modal-tabs">
                  <button className={`modal-tab-btn ${activeTab === 'design' ? 'active' : ''}`} onClick={() => setActiveTab('design')}>Design Perspective</button>
                  <button className={`modal-tab-btn ${activeTab === 'code' ? 'active' : ''}`} onClick={() => setActiveTab('code')}>Code & Implementation</button>
                </div>

                <div className="modal-tab-panes">
                  <div className={`modal-tab-pane ${activeTab === 'design' ? 'active' : ''}`}>
                    <div className="perspective-grid">
                      <div className="perspective-text">
                        <div className="perspective-block">
                          <h4>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                            User Research & Concept Development
                          </h4>
                          <p>{activeProject.designResearch}</p>
                        </div>
                        <div className="perspective-block">
                          <h4>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="21" y1="12" x2="9" y2="12"/><line x1="9" y1="21" x2="9" y2="3"/></svg>
                            Storyboarding & UI Layout Hierarchy
                          </h4>
                          <p>{activeProject.designStoryboard}</p>
                        </div>
                        <div className="perspective-block">
                          <h4>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                            Interaction Prototyping Details
                          </h4>
                          <p>{activeProject.designPrototype}</p>
                        </div>
                      </div>
                      <div className="perspective-sidebar">
                        <div className="sidebar-box">
                          <h4>Design Core Skills</h4>
                          <div className="tag-list">
                            {activeProject.skillsDesign.map(skill => <span key={skill}>{skill}</span>)}
                          </div>
                        </div>
                        <div className="sidebar-box">
                          <h4>Design Assets</h4>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                            Prototype files, wireframes, and concept maps built in Sketch/Figma.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`modal-tab-pane ${activeTab === 'code' ? 'active' : ''}`}>
                    <div className="perspective-grid">
                      <div className="perspective-text">
                        <div className="perspective-block">
                          <h4>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                            Development Stack & Architecture
                          </h4>
                          <p>{activeProject.codeStack}</p>
                        </div>
                        <div className="perspective-block">
                          <h4>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                            Key Interactive Implementations
                          </h4>
                          <ul>
                            {activeProject.codeFeatures.map((feat, i) => <li key={i}>{feat}</li>)}
                          </ul>
                        </div>
                        <div className="perspective-block">
                          <h4>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                            Testing & Handoff Optimization
                          </h4>
                          <p>{activeProject.codeHandoff}</p>
                        </div>
                      </div>
                      <div className="perspective-sidebar">
                        <div className="sidebar-box">
                          <h4>Technical Skills</h4>
                          <div className="tag-list">
                            {activeProject.skillsCode.map(skill => <span key={skill}>{skill}</span>)}
                          </div>
                        </div>
                        <div className="sidebar-box">
                          <h4>Codebase Output</h4>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                            Modular components, API endpoints, and test suites.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
