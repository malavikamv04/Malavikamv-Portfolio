import React, { useState, useEffect, useRef } from 'react';

const CrtMonitor = () => {
  const [channel, setChannel] = useState(3);
  const [fineTuned, setFineTuned] = useState(true);
  const [channelAngle, setChannelAngle] = useState(0);
  const [tuneAngle, setTuneAngle] = useState(0);
  const [flash, setFlash] = useState(false);

  const canvasRef = useRef(null);

  const handleChannelChange = () => {
    setChannel(prev => (prev === 7 ? 3 : prev + 1));
    setChannelAngle(prev => prev + 45);
    setFlash(true);
    setTimeout(() => setFlash(false), 100);
  };

  const handleTune = () => {
    setFineTuned(prev => !prev);
    setTuneAngle(prev => prev + 30);
  };

  // Channel 4 Matrix Rain Effect
  useEffect(() => {
    if (channel !== 4) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth || 250;
    canvas.height = parent.clientHeight || 180;
    
    const cols = Math.floor(canvas.width / 12) + 1;
    const ypos = Array(cols).fill(0).map(() => Math.random() * -100);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#10b981';
      ctx.font = '9pt monospace';

      ypos.forEach((y, ind) => {
        const char = Math.random() > 0.5 ? '1' : '0';
        const x = ind * 12;
        ctx.fillText(char, x, y);
        if (y > canvas.height && Math.random() > 0.975) {
          ypos[ind] = 0;
        } else {
          ypos[ind] = y + 12;
        }
      });
    };
    
    const interval = setInterval(draw, 40);
    return () => clearInterval(interval);
  }, [channel]);

  // Channel 5 Boot Sequence
  const [bootText, setBootText] = useState("");
  useEffect(() => {
    if (channel !== 5) return;
    
    const lines = [
      "MALAVIKA_OS v1.0.26 Init...",
      "MOUNTING Core_Design_System...",
      "MOUNTING MERN_Engine...",
      "STATUS: [OK]",
      "-----------------------",
      ">> DESIGN + CODE <<",
      "-----------------------",
      "Figma Prototypes.. [LOADED]",
      "Next.js Frontend. [READY]",
      "MongoDB Storage... [STABLE]",
      "Awaiting command..."
    ];
    let index = 0;
    setBootText(lines[0]);
    
    const interval = setInterval(() => {
      index = (index + 1) % lines.length;
      setBootText(lines.slice(0, index + 1).join('\n'));
    }, 600);
    
    return () => clearInterval(interval);
  }, [channel]);

  return (
    <div className="crt-container reveal" id="hero-crt-monitor">
      <div className="crt-monitor">
        <div 
          className={`crt-screen channel-${channel}`} 
          id="crt-display-screen"
          style={{ opacity: flash ? '0.3' : '1' }}
        >
          <div className={`crt-static-overlay ${!fineTuned ? 'active' : ''}`}></div>
          
          {channel === 3 && (
            <pre className="crt-text" style={{ fontSize: '0.75rem', lineHeight: '1.1' }}>
{`+-----------------------------+
|    [ RETRO_VISION_03 ]      |
|                             |
|  +-----------------------+  |
|  |  * WIREFRAME DESIGN * |  |
|  |  +-----------------+  |  |
|  |  |                 |  |  |
|  |  |   [IMG_HERO]    |  |  |
|  |  |                 |  |  |
|  |  +-----------------+  |  |
|  +-----------------------+  |
|                             |
|  [VIEW_WORK]   [EJECT]      |
+-----------------------------+`}
            </pre>
          )}

          {channel === 4 && (
            <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
          )}

          {channel === 5 && (
            <pre className="crt-text" style={{ fontSize: '0.8rem' }}>
              {bootText}
            </pre>
          )}

          {channel === 6 && (
            <pre className="crt-text" style={{ fontSize: '0.85rem', textAlign: 'center', lineHeight: '1.2' }}>
{`   /\\_/\\
  ( o.o )
   > ^ <
  /     \\
 |       |
(___)___)

[ MALAVIKA_OS_PET ]
 "Meow! Welcome."`}
            </pre>
          )}

          {channel === 7 && (
            <pre className="crt-text" style={{ fontSize: '0.9rem', textAlign: 'center', lineHeight: '1.3', marginTop: '1.5rem' }}>
{`[ NO_SIGNAL ]

  _  _  ___  
 | \\| |/ _ \\ 
 | .\` | (_) |
 |_|\\_|\\___/ 
             
TUNE DIAL TO ENGAGE`}
            </pre>
          )}

        </div>
        <div className="crt-scanline"></div>
        <div className="crt-vignette"></div>
      </div>
      <div className="crt-controls">
        <div className="crt-system-tag">MALAVIKA_OS v1.0.26</div>
        <div className="crt-dials">
          <div className="crt-dial-group">
            <button className="crt-dial-btn" title="Change Channel" onClick={handleChannelChange} style={{ transform: `rotate(${channelAngle}deg)` }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
            </button>
            <span className="crt-dial-label">Channel</span>
          </div>
          <div className="crt-dial-group">
            <button className="crt-dial-btn" title="Fine Tune" onClick={handleTune} style={{ transform: `rotate(${tuneAngle}deg)` }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </button>
            <span className="crt-dial-label">Tune</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-bar-retro">Open for Full-Stack & UI/UX Roles</div>
          <div className="hero-tagline">CS & Design Student</div>
          <h1 className="hero-title">Designing Systems. <br/><span>Coding Interfaces.</span></h1>
          <p className="hero-desc">
            Hi, I'm Malavika. A Computer Science & Design student specializing in creative UI/UX wireframes, interactive prototypes, and robust MERN/Next.js full-stack implementations.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-retro btn-retro-primary" id="hero-btn-projects">View Projects</a>
            <a href="#contact" className="btn-retro btn-retro-secondary" id="hero-btn-contact">Let's Collaborate</a>
          </div>
        </div>
        
        <CrtMonitor />
      </div>
    </section>
  );
};

export default Hero;
