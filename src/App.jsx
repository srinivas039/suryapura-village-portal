import React, { useState, useEffect } from 'react';

function App() {
  // Get query param for isolated view captures
  const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const isolateView = params.get('isolate'); // 'hero', 'services', 'leader', 'stats', 'footer'

  // Mode selection: 'portal' or 'showcase'
  const [viewMode, setViewMode] = useState('portal');
  
  // Showcase Tab: 'banner', 'social', 'mobile'
  const [showcaseTab, setShowcaseTab] = useState('banner');

  // Mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll header effect
  const [isScrolled, setIsScrolled] = useState(false);

  // Form submission state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);

  // Stats counting states
  const [stats, setStats] = useState({
    farmers: 0,
    students: 0,
    roads: 0,
    services: 0
  });

  // Target statistics values
  const targetStats = {
    farmers: 3200,
    students: 1850,
    roads: 47,
    services: 12
  };

  // Run dynamic counting for statistics
  useEffect(() => {
    if (viewMode === 'portal') {
      const duration = isolateView ? 0 : 2000; // Immediate for screenshot captures
      const steps = 50;
      const stepTime = duration / steps;
      let step = 0;

      if (duration === 0) {
        setStats(targetStats);
        return;
      }

      const timer = setInterval(() => {
        step++;
        setStats({
          farmers: Math.floor((targetStats.farmers / steps) * step),
          students: Math.floor((targetStats.students / steps) * step),
          roads: Math.floor((targetStats.roads / steps) * step),
          services: Math.floor((targetStats.services / steps) * step)
        });

        if (step >= steps) {
          setStats(targetStats);
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [viewMode, isolateView]);

  // Handle header scroll shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Form submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please enter at least Name and Phone number.');
      return;
    }
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
    // Reset form
    setFormData({
      name: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  // ========================================================
  // RENDER ISOLATED VIEWS FOR SCREENSHOT CAPTURING
  // ========================================================
  if (isolateView) {
    if (isolateView === 'hero') {
      return (
        <div className="portal-mode-content">
          <section className="hero" id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 20px' }}>
            <div className="hero-bg-overlay"></div>
            <div className="hero-content" style={{ width: '100%' }}>
              <div className="hero-badge">
                <span className="pulse-dot"></span>
                <span>डिजिटल ग्राम सभा • Digital Gram Sabha 2025</span>
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>
                <span className="hero-title-line1" style={{ display: 'inline' }}>Suryapura </span>
                <span className="hero-title-line2" style={{ display: 'inline', fontSize: '0.85em', color: '#fff' }}>Village Dev </span>
                <span className="hero-title-line3" style={{ display: 'inline', fontSize: '0.65em' }}>Portal</span>
              </h1>
              <p className="hero-subtitle" style={{ fontSize: '0.95rem', marginTop: '15px' }}>
                Empowering <strong>12,000 citizens</strong> through smart farming, digital identity,
                quality education, and modern infrastructure.
              </p>
              <div className="hero-cta" style={{ marginTop: '20px' }}>
                <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>Explore Services</button>
              </div>
            </div>
          </section>
        </div>
      );
    }

    if (isolateView === 'stats') {
      return (
        <div className="portal-mode-content" style={{ background: '#0d1f0d', padding: '40px 10px', height: '100vh', display: 'flex', alignItems: 'center' }}>
          <section className="stats-bar" style={{ background: 'transparent', padding: '0', width: '100%' }}>
            <div className="container">
              <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="stat-item" style={{ padding: '1rem 0.5rem' }}>
                  <div className="stat-icon" style={{ fontSize: '1.5rem' }}>🌾</div>
                  <div className="stat-number" style={{ fontSize: '1.6rem' }}>3,200+</div>
                  <div className="stat-label" style={{ fontSize: '0.7rem' }}>Farmers Supported</div>
                </div>
                <div className="stat-item" style={{ padding: '1rem 0.5rem' }}>
                  <div className="stat-icon" style={{ fontSize: '1.5rem' }}>🎓</div>
                  <div className="stat-number" style={{ fontSize: '1.6rem' }}>1,850+</div>
                  <div className="stat-label" style={{ fontSize: '0.7rem' }}>Students Benefited</div>
                </div>
                <div className="stat-item" style={{ padding: '1rem 0.5rem' }}>
                  <div className="stat-icon" style={{ fontSize: '1.5rem' }}>🛣️</div>
                  <div className="stat-number" style={{ fontSize: '1.6rem' }}>47 km</div>
                  <div className="stat-label" style={{ fontSize: '0.7rem' }}>Roads Developed</div>
                </div>
                <div className="stat-item" style={{ padding: '1rem 0.5rem' }}>
                  <div className="stat-icon" style={{ fontSize: '1.5rem' }}>📱</div>
                  <div className="stat-number" style={{ fontSize: '1.6rem' }}>12 Active</div>
                  <div className="stat-label" style={{ fontSize: '0.7rem' }}>Digital Services</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      );
    }

    if (isolateView === 'services') {
      return (
        <div className="portal-mode-content" style={{ padding: '40px 10px', background: '#f8f6f0' }}>
          <section className="services" style={{ padding: '0' }}>
            <div className="container">
              <div className="section-header" style={{ marginBottom: '25px' }}>
                <div className="section-tag" style={{ padding: '4px 12px', fontSize: '0.65rem' }}>Panchayat Services</div>
                <h2 className="section-title" style={{ fontSize: '1.5rem' }}>Gram Panchayat Digital Services</h2>
              </div>
              <div className="services-grid" style={{ gridTemplateColumns: '1fr', gap: '15px' }}>
                <div className="service-card card-farmer" style={{ padding: '1.25rem' }}>
                  <div className="card-icon" style={{ fontSize: '1.8rem', marginBottom: '5px' }}>🌾</div>
                  <div className="card-tag" style={{ fontSize: '0.6rem', padding: '2px 8px' }}>Agriculture</div>
                  <h3 style={{ fontSize: '1rem' }}>Kisan Digital Hub</h3>
                  <p style={{ fontSize: '0.78rem', marginBottom: '8px' }}>Real-time crop prices, weather alerts, and mandi connection.</p>
                  <a href="#" className="card-cta" style={{ fontSize: '0.75rem' }}>Access Portal →</a>
                </div>
                <div className="service-card card-edu" style={{ padding: '1.25rem' }}>
                  <div className="card-icon" style={{ fontSize: '1.8rem', marginBottom: '5px' }}>🏫</div>
                  <div className="card-tag" style={{ fontSize: '0.6rem', padding: '2px 8px' }}>Education</div>
                  <h3 style={{ fontSize: '1rem' }}>Shiksha Connect</h3>
                  <p style={{ fontSize: '0.78rem', marginBottom: '8px' }}>Digital classrooms and scholarship tracking.</p>
                  <a href="#" className="card-cta" style={{ fontSize: '0.75rem' }}>Access Portal →</a>
                </div>
                <div className="service-card card-id" style={{ padding: '1.25rem' }}>
                  <div className="card-icon" style={{ fontSize: '1.8rem', marginBottom: '5px' }}>🪪</div>
                  <div className="card-tag" style={{ fontSize: '0.6rem', padding: '2px 8px' }}>Identity</div>
                  <h3 style={{ fontSize: '1rem' }}>Gram Digital ID</h3>
                  <p style={{ fontSize: '0.78rem', marginBottom: '8px' }}>Blockchain-anchored smart resident identity card.</p>
                  <a href="#" className="card-cta" style={{ fontSize: '0.75rem' }}>Apply Now →</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      );
    }

    if (isolateView === 'leader') {
      return (
        <div className="portal-mode-content" style={{ background: '#0a1a0a', padding: '40px 10px', height: '100vh', display: 'flex', alignItems: 'center' }}>
          <section className="leader-section" style={{ background: 'transparent', padding: '0', width: '100%' }}>
            <div className="container">
              <div className="leader-layout" style={{ gridTemplateColumns: '1fr', gap: '20px', textAlign: 'center' }}>
                <div className="leader-visual" style={{ gap: '10px' }}>
                  <div className="leader-avatar-ring" style={{ width: '120px', height: '120px', margin: '0 auto' }}>
                    <div className="leader-avatar">
                      <div className="avatar-inner" style={{ fontSize: '2.5rem' }}>👨‍💼</div>
                    </div>
                  </div>
                </div>
                <div className="leader-info" style={{ padding: '0 10px' }}>
                  <h2 className="leader-name" style={{ fontSize: '1.6rem' }}>Shri Arjun Patel</h2>
                  <p className="leader-title" style={{ fontSize: '0.8rem', color: '#fbbf24', marginBottom: '10px' }}>Gram Pradhan & Ambassador</p>
                  <blockquote className="leader-quote" style={{ fontSize: '0.82rem', padding: '10px', margin: '0 0 10px' }}>
                    "No child should miss school because of a broken road. That is why we built Suryapura Digital."
                  </blockquote>
                </div>
              </div>
            </div>
          </section>
        </div>
      );
    }
  }

  return (
    <div className="app-root">
      
      {/* ========== TOP HEADER / MODE SWITCHER ========== */}
      <header className="showcase-header">
        <div className="showcase-title">
          <span>🌄</span>
          <span>Suryapura Development Demo</span>
          <span className="showcase-badge">V2 (React)</span>
        </div>
        <div className="mode-selector">
          <button 
            className={`mode-btn ${viewMode === 'portal' ? 'active' : ''}`}
            onClick={() => setViewMode('portal')}
          >
            🌐 Live Portal
          </button>
          <button 
            className={`mode-btn ${viewMode === 'showcase' ? 'active' : ''}`}
            onClick={() => setViewMode('showcase')}
          >
            🎨 Asset Showcase & Design
          </button>
        </div>
      </header>

      {/* ========================================================
          MODE 1: LIVE VILLAGE PORTAL
          ======================================================== */}
      {viewMode === 'portal' && (
        <div className="portal-mode-content">
          
          {/* NAVBAR */}
          <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-inner">
              <div className="nav-brand">
                <div className="brand-icon">🌾</div>
                <div className="brand-text">
                  <span className="brand-title">Suryapura</span>
                  <span className="brand-sub">Village Portal</span>
                </div>
              </div>
              <ul className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
                <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
                <li><a href="#stats" onClick={() => setIsMobileMenuOpen(false)}>Statistics</a></li>
                <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Panchayat Services</a></li>
                <li><a href="#leader" onClick={() => setIsMobileMenuOpen(false)}>Our Leader</a></li>
                <li><a href="#projects" onClick={() => setIsMobileMenuOpen(false)}>Progress</a></li>
                <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
              </ul>
              <button 
                onClick={() => {
                  const contactSec = document.getElementById('contact');
                  if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="btn-nav"
              >
                जन सेवा
              </button>
              <button 
                className="hamburger" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>

          {/* HERO SECTION */}
          <section className="hero" id="home">
            <div className="hero-bg-overlay"></div>
            <div className="hero-content">
              <div className="hero-badge">
                <span className="pulse-dot"></span>
                <span>डिजिटल ग्राम सभा • Digital Gram Sabha 2025</span>
              </div>
              <h1 className="hero-title">
                <span className="hero-title-line1">Suryapura</span>
                <span className="hero-title-line2">Village Development</span>
                <span className="hero-title-line3">Portal</span>
              </h1>
              <p className="hero-subtitle">
                Empowering <strong>12,000 citizens</strong> through smart farming, digital identity,
                quality education, and modern infrastructure — one initiative at a time.
              </p>
              <div className="hero-cta">
                <a href="#services" className="btn-primary">Explore Services</a>
                <a href="#leader" className="btn-ghost">Meet Our Leader</a>
              </div>
              <div className="hero-chips">
                <div className="chip">🌾 Smart Farming</div>
                <div className="chip">🏫 Education</div>
                <div className="chip">🛣️ Roads</div>
                <div className="chip">🪪 Digital ID</div>
                <div className="chip">🏛️ Panchayat</div>
              </div>
            </div>
            <div className="hero-scroll-indicator">
              <div className="scroll-arrow"></div>
              <span>Scroll to explore</span>
            </div>
          </section>

          {/* MARQUEE UPDATES */}
          <div className="ticker-wrapper">
            <div className="ticker-label">📢 Latest Updates</div>
            <div className="ticker-track">
              <div className="ticker-content">
                🎓 New Digital Literacy Center inaugurated at Ward 4 &nbsp;•&nbsp;
                🌾 Kisan Samman e-KYC drive: Register by July 30 &nbsp;•&nbsp;
                🛣️ Phase 2 road construction begins next Monday &nbsp;•&nbsp;
                🪪 Panchayat Digital ID cards: 8,421 issued so far &nbsp;•&nbsp;
                💧 Solar-powered water pumps installed in Bhoomi Nagar &nbsp;•&nbsp;
                🏥 Mobile Health Camp: Every Saturday 9AM–1PM &nbsp;•&nbsp;
                📱 Download the Suryapura App — now on Android &nbsp;•&nbsp;
                🎓 New Digital Literacy Center inaugurated at Ward 4 &nbsp;•&nbsp;
                🌾 Kisan Samman e-KYC drive: Register by July 30 &nbsp;•&nbsp;
              </div>
            </div>
          </div>

          {/* STATS BAR */}
          <section className="stats-bar" id="stats">
            <div className="container">
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-icon">🌾</div>
                  <div className="stat-number">{stats.farmers.toLocaleString()}+</div>
                  <div className="stat-label">Farmers Supported</div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">🎓</div>
                  <div className="stat-number">{stats.students.toLocaleString()}+</div>
                  <div className="stat-label">Students Benefited</div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">🛣️</div>
                  <div className="stat-number">{stats.roads} km</div>
                  <div className="stat-label">Roads Developed</div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">📱</div>
                  <div className="stat-number">{stats.services} Active</div>
                  <div className="stat-label">Digital Services Available</div>
                </div>
              </div>
            </div>
          </section>

          {/* PANCHAYAT SERVICES SECTION */}
          <section className="services" id="services">
            <div className="container">
              <div className="section-header">
                <div className="section-tag">Panchayat Services</div>
                <h2 className="section-title">Gram Panchayat Digital Services</h2>
                <p className="section-desc">Empowering our residents with direct digital access to administrative services, agricultural intelligence, and academic support.</p>
              </div>
              <div className="services-grid">

                <div className="service-card card-farmer">
                  <div className="card-glow"></div>
                  <div className="card-icon">🌾</div>
                  <div className="card-tag">Agriculture</div>
                  <h3>Kisan Digital Hub</h3>
                  <p>Real-time crop prices, weather alerts, government scheme enrollment, and mandi connection.</p>
                  <ul className="card-features">
                    <li>✅ PM-KISAN e-KYC</li>
                    <li>✅ Soil health card</li>
                    <li>✅ Drone crop survey</li>
                  </ul>
                  <a href="#contact" className="card-cta">Access Portal →</a>
                </div>

                <div className="service-card card-edu">
                  <div className="card-glow"></div>
                  <div className="card-icon">🏫</div>
                  <div className="card-tag">Education</div>
                  <h3>Shiksha Connect</h3>
                  <p>Digital classrooms, scholarship tracking, attendance monitoring, and free digital literacy modules.</p>
                  <ul className="card-features">
                    <li>✅ 6 Smart Classrooms</li>
                    <li>✅ Scholarship tracker</li>
                    <li>✅ Free tablet scheme</li>
                  </ul>
                  <a href="#contact" className="card-cta">Access Portal →</a>
                </div>

                <div className="service-card card-road">
                  <div className="card-glow"></div>
                  <div className="card-icon">🛣️</div>
                  <div className="card-tag">Infrastructure</div>
                  <h3>Sadak Suraksha</h3>
                  <p>Track road construction projects, file pothole complaints with geo-tagging, and view project progress live.</p>
                  <ul className="card-features">
                    <li>✅ Project tracker map</li>
                    <li>✅ Complaint with photo</li>
                    <li>✅ 48hr resolution SLA</li>
                  </ul>
                  <a href="#contact" className="card-cta">Access Portal →</a>
                </div>

                <div className="service-card card-id">
                  <div className="card-glow"></div>
                  <div className="card-icon">🪪</div>
                  <div className="card-tag">Digital Identity</div>
                  <h3>Gram Digital ID</h3>
                  <p>A blockchain-anchored village identity card for every resident — enabling access to all benefits instantly.</p>
                  <ul className="card-features">
                    <li>✅ QR-coded smart card</li>
                    <li>✅ Linked with Aadhaar</li>
                    <li>✅ Benefit auto-credit</li>
                  </ul>
                  <a href="#contact" className="card-cta">Apply Now →</a>
                </div>

                <div className="service-card card-health">
                  <div className="card-glow"></div>
                  <div className="card-icon">🏥</div>
                  <div className="card-tag">Health</div>
                  <h3>Aarogya Gram</h3>
                  <p>Telemedicine appointments, vaccination records, mobile health camps schedule, and Ayushman Bharat enrollment.</p>
                  <ul className="card-features">
                    <li>✅ Tele-consultation</li>
                    <li>✅ Health card linkage</li>
                    <li>✅ Camp schedule</li>
                  </ul>
                  <a href="#contact" className="card-cta">Access Portal →</a>
                </div>

                <div className="service-card card-panchayat">
                  <div className="card-glow"></div>
                  <div className="card-icon">🏛️</div>
                  <div className="card-tag">Governance</div>
                  <h3>Panchayat e-Office</h3>
                  <p>Online certificates, meeting minutes, budget transparency dashboard, and RTI applications.</p>
                  <ul className="card-features">
                    <li>✅ Online certificates</li>
                    <li>✅ Live budget view</li>
                    <li>✅ Gram Sabha minutes</li>
                  </ul>
                  <a href="#contact" className="card-cta">Access Portal →</a>
                </div>

              </div>
            </div>
          </section>

          {/* VISIONARY LEADER SECTION */}
          <section className="leader-section" id="leader">
            <div className="leader-bg-pattern"></div>
            <div className="container">
              <div className="leader-layout">
                <div className="leader-visual">
                  <div className="leader-avatar-ring">
                    <div className="leader-avatar">
                      <div className="avatar-inner">
                        <span role="img" aria-label="leader">👨‍💼</span>
                      </div>
                      <div className="avatar-badge">
                        <span>🌟</span>
                        <span>Village Champion</span>
                      </div>
                    </div>
                  </div>
                  <div className="leader-card-floating">
                    <div className="floating-icon">🏆</div>
                    <div className="floating-text">
                      <strong>National Rural Excellence Award</strong>
                      <span>Ministry of Rural Development, 2024</span>
                    </div>
                  </div>
                </div>
                <div className="leader-info">
                  <div className="section-tag">Our Visionary Leader</div>
                  <h2 className="leader-name">Shri Arjun Patel</h2>
                  <p className="leader-title">Gram Pradhan & Digital Ambassador, Suryapura</p>
                  <blockquote className="leader-quote">
                    "No child should miss school because of a broken road. No farmer should lose his crop because he lacked information. No elder should travel 40km for a certificate. That is why we built Suryapura Digital."
                  </blockquote>
                  <div className="leader-achievements">
                    <div className="achievement">
                      <div className="ach-icon">🎓</div>
                      <div className="ach-text">
                        <strong>Education First</strong>
                        <span>Enrollment from 61% → 94% in 3 years</span>
                      </div>
                    </div>
                    <div className="achievement">
                      <div className="ach-icon">🌾</div>
                      <div className="ach-text">
                        <strong>Kisan Digital Drive</strong>
                        <span>3,200 farmers connected to mandi digitally</span>
                      </div>
                    </div>
                    <div className="achievement">
                      <div className="ach-icon">🛣️</div>
                      <div className="ach-text">
                        <strong>Road Revolution</strong>
                        <span>47 km of all-weather roads constructed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ONGOING PROJECTS PROGRESS BAR SECTION */}
          <section className="projects-section" id="projects">
            <div className="container">
              <div className="section-header">
                <div className="section-tag">Ongoing Projects</div>
                <h2 className="section-title">Building Tomorrow, Today</h2>
              </div>
              <div className="projects-list">
                
                <div className="project-item">
                  <div className="proj-left">
                    <div className="proj-icon">🛣️</div>
                    <div className="proj-info">
                      <h4>Phase 2 Road Network</h4>
                      <span>Ward 5 to Ward 12 — 18.5 km</span>
                    </div>
                  </div>
                  <div className="proj-right">
                    <div className="proj-progress-bar">
                      <div className="proj-fill" style={{ width: '72%' }}></div>
                    </div>
                    <span className="proj-percent">72%</span>
                  </div>
                </div>

                <div className="project-item">
                  <div className="proj-left">
                    <div className="proj-icon">☀️</div>
                    <div className="proj-info">
                      <h4>Solar Street Lighting</h4>
                      <span>240 LED solar lamps across village</span>
                    </div>
                  </div>
                  <div className="proj-right">
                    <div className="proj-progress-bar">
                      <div className="proj-fill" style={{ width: '88%' }}></div>
                    </div>
                    <span className="proj-percent">88%</span>
                  </div>
                </div>

                <div className="project-item">
                  <div className="proj-left">
                    <div className="proj-icon">🏫</div>
                    <div className="proj-info">
                      <h4>Smart School Block</h4>
                      <span>New 12-room block with digital labs</span>
                    </div>
                  </div>
                  <div className="proj-right">
                    <div className="proj-progress-bar">
                      <div className="proj-fill" style={{ width: '55%' }}></div>
                    </div>
                    <span className="proj-percent">55%</span>
                  </div>
                </div>

                <div className="project-item">
                  <div className="proj-left">
                    <div className="proj-icon">💧</div>
                    <div className="proj-info">
                      <h4>Jal Jeevan Mission</h4>
                      <span>Piped water to every household</span>
                    </div>
                  </div>
                  <div className="proj-right">
                    <div className="proj-progress-bar">
                      <div className="proj-fill" style={{ width: '93%' }}></div>
                    </div>
                    <span className="proj-percent">93%</span>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="testimonials-section">
            <div className="container">
              <div className="section-header">
                <div className="section-tag">Village Voices</div>
                <h2 className="section-title">Real Stories, Real Change</h2>
              </div>
              <div className="testimonials-grid">
                <div className="testi-card">
                  <div className="testi-quote-icon">"</div>
                  <p>"Pehle mandi ke bhav pata karne ke liye 20km jaana padta tha. Ab ek click mein sab milta hai. Mere bete ne online scholarship bhi li."</p>
                  <div className="testi-author">
                    <div className="testi-avatar">👨‍🌾</div>
                    <div>
                      <strong>Ramesh Yadav</strong>
                      <span>Farmer, Ward 3</span>
                    </div>
                  </div>
                </div>
                <div className="testi-card">
                  <div className="testi-quote-icon">"</div>
                  <p>"Meri beti ko government scholarship mili — digital portal se apply kiya, ek hafte mein approve. Ab woh college mein padhti hai. Yeh sapna tha!"</p>
                  <div className="testi-author">
                    <div className="testi-avatar">👩</div>
                    <div>
                      <strong>Savitri Devi</strong>
                      <span>Mother of 2, Ward 7</span>
                    </div>
                  </div>
                </div>
                <div className="testi-card">
                  <div className="testi-quote-icon">"</div>
                  <p>"Road banane ke baad mera cycle repair shop triple ho gaya. Ab gaon se bahar jaane ki zaroorat nahi. Suryapura hi sab kuch hai."</p>
                  <div className="testi-author">
                    <div className="testi-avatar">🧑‍🔧</div>
                    <div>
                      <strong>Dinesh Kumar</strong>
                      <span>Shopkeeper, Main Chowk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CONTACT & INTERACTIVE REQUEST FORM */}
          <section className="contact-section" id="contact">
            <div className="container">
              <div className="contact-layout">
                <div className="contact-info">
                  <div className="section-tag">Get In Touch</div>
                  <h2>Visit Suryapura Panchayat Office</h2>
                  <div className="contact-details">
                    <div className="contact-item">
                      <span className="contact-icon">📍</span>
                      <div>
                        <strong>Address</strong>
                        <span>Suryapura Gram Panchayat, Near Shiv Mandir, District Rampur, UP — 244715</span>
                      </div>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">📞</span>
                      <div>
                        <strong>Helpline</strong>
                        <span>1800-123-4567 (Toll Free, 9AM–6PM)</span>
                      </div>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">📧</span>
                      <div>
                        <strong>Email</strong>
                        <span>seva@suryapura.gov.in</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="contact-form-wrap">
                  <form className="contact-form" onSubmit={handleFormSubmit}>
                    <h3>Send a Service Request</h3>
                    <div className="form-group">
                      <label htmlFor="input-name">Full Name</label>
                      <input 
                        type="text" 
                        id="input-name" 
                        placeholder="Ramesh Kumar" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="input-phone">Mobile Number</label>
                      <input 
                        type="tel" 
                        id="input-phone" 
                        placeholder="9876543210" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="input-service">Service Required</label>
                      <select 
                        id="input-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option value="">Select a service...</option>
                        <option value="Farmer Digital ID">Farmer Digital ID</option>
                        <option value="Road Complaint">Road Complaint</option>
                        <option value="Scholarship Inquiry">Scholarship Inquiry</option>
                        <option value="Panchayat Certificate">Panchayat Certificate</option>
                        <option value="Health Camp Info">Health Camp Info</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="input-message">Your Message</label>
                      <textarea 
                        id="input-message" 
                        placeholder="Describe your query or request..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      ></textarea>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>Submit Request</button>
                  </form>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="footer">
            <div className="container">
              <div className="footer-top">
                <div className="footer-brand">
                  <div className="footer-logo">🌾 Suryapura Gram Panchayat</div>
                  <p style={{ marginTop: '10px' }}>
                    <strong>District Details:</strong> Block Rampur, District Rampur, Uttar Pradesh — Pin 244715.
                  </p>
                  <p style={{ marginTop: '6px' }}>
                    An ISO 9001:2015 Certified Smart Village Panchayat under the Ministry of Panchayati Raj, Government of India.
                  </p>
                  
                  {/* Social Links Section */}
                  <div style={{ marginTop: '20px' }}>
                    <strong style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', display: 'block', marginBottom: '8px' }}>CONNECT WITH US</strong>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <a href="#" className="badge" style={{ background: '#3b5998', color: '#fff', border: 'none' }}>📘 Facebook</a>
                      <a href="#" className="badge" style={{ background: '#1da1f2', color: '#fff', border: 'none' }}>🐦 Twitter/X</a>
                      <a href="#" className="badge" style={{ background: '#e1306c', color: '#fff', border: 'none' }}>📸 Instagram</a>
                      <a href="#" className="badge" style={{ background: '#ff0000', color: '#fff', border: 'none' }}>📺 YouTube</a>
                    </div>
                  </div>
                </div>

                <div className="footer-links-col">
                  <h4>Panchayat Contact</h4>
                  <ul style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>📍 Gram Panchayat Bhawan, Suryapura</li>
                    <li>📞 Helpline: 1800-123-4567</li>
                    <li>📧 Email: seva@suryapura.gov.in</li>
                    <li>🕒 Office Hours: Mon-Sat, 9AM–5PM</li>
                  </ul>
                </div>

                <div className="footer-links-col">
                  <h4>Administrative Desk</h4>
                  <ul style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Sarpanch:</strong> Arjun Patel</li>
                    <li><strong>Gram Sevak:</strong> R. K. Sharma</li>
                    <li><strong>Panchayat Inspector:</strong> S. Singh</li>
                    <li><strong>Digital Lead:</strong> Priya Verma</li>
                  </ul>
                </div>
              </div>
              
              <div className="footer-bottom">
                <p>© 2025 Suryapura Gram Panchayat. All rights reserved. | Designed for rural India under Digital India Mission.</p>
                <p className="footer-disclaimer">Fictional demonstration portal created for rural development design showcase.</p>
              </div>
            </div>
          </footer>

          {/* FLOATING ACTION TOOLTIP */}
          <div className="fab" onClick={() => alert('Suryapura Gram App download started! (Demo link only)')}>
            <span>📱</span>
            <div className="fab-tooltip">Download App</div>
          </div>

          {/* Success Toast */}
          <div className={`toast ${showToast ? 'show' : ''}`}>
            ✅ Service request registered successfully! Panchayat desk will contact you on your mobile within 24 hours.
          </div>

        </div>
      )}

      {/* ========================================================
          MODE 2: DEVELOPER PORTFOLIO & ASSETS SHOWCASE
          ======================================================== */}
      {viewMode === 'showcase' && (
        <div className="showcase-container">
          
          {/* INTRO BANNER */}
          <section className="showcase-intro">
            <h2>🎨 Suryapura Design & Creative Assets Showcase</h2>
            <p>
              Welcome to the development showcase. Here you can inspect, view, and interact with the professional media assets generated for the <strong>Suryapura Village Development Portal</strong>. Toggle through the tabs below to view the high-resolution mockups, social posts, and mobile layout.
            </p>
          </section>

          {/* TABS SELECTOR */}
          <div className="assets-tabs">
            <button 
              className={`tab-btn ${showcaseTab === 'banner' ? 'active' : ''}`}
              onClick={() => setShowcaseTab('banner')}
            >
              🖼️ 1. Hero Banner
            </button>
            <button 
              className={`tab-btn ${showcaseTab === 'social' ? 'active' : ''}`}
              onClick={() => setShowcaseTab('social')}
            >
              📱 2. Social Media Posts (x2)
            </button>
            <button 
              className={`tab-btn ${showcaseTab === 'mobile' ? 'active' : ''}`}
              onClick={() => setShowcaseTab('mobile')}
            >
              📲 3. Mobile View Mockup
            </button>
          </div>

          {/* TAB 1: HERO BANNER */}
          {showcaseTab === 'banner' && (
            <div className="asset-view-wrapper">
              <div className="asset-meta">
                <h3>Village Development Hero Banner</h3>
                <p>Wide cinematic concept showing a vibrant Indian village at golden hour. Represents the integration of agriculture, digital technology, education, and modern infrastructure driven by a visionary Panchayat leader.</p>
              </div>
              <div className="image-preview-container">
                <img 
                  src="/suryapura_hero_banner_1782194635486.png" 
                  alt="Suryapura Hero Banner" 
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80";
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="/suryapura_hero_banner_1782194635486.png" download className="btn-primary">Download High-Res Banner</a>
              </div>
            </div>
          )}

          {/* TAB 2: SOCIAL MEDIA POSTS */}
          {showcaseTab === 'social' && (
            <div className="asset-view-wrapper">
              <div className="asset-meta">
                <h3>Social Media Campaign Posts (x2)</h3>
                <p>A set of high-impact square post layouts customized for social media platforms like Instagram or Facebook to build awareness about key village development milestones.</p>
              </div>
              
              <div className="social-posts-grid">
                
                {/* POST 1 */}
                <div className="social-post-card">
                  <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Post A: Smart Farming</h4>
                  <img 
                    src="/social_post_farmer_1782194647814.png" 
                    alt="Social Media Post - Farmer" 
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="post-caption">
                    <strong>Caption Copy:</strong>
                    🌾 Empowering our roots with digital power! Real-time crop prices, direct mandi linkages, and drone farm surveys are now a reality in Suryapura village. Proud to be India's first fully digital Gram Sabha. #DigitalIndia #SmartFarming #SuryapuraGramSabha #RuralDevelopment
                  </div>
                  <a href="/social_post_farmer_1782194647814.png" download className="btn-ghost" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>Download Post A</a>
                </div>

                {/* POST 2 */}
                <div className="social-post-card">
                  <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Post B: Road Infrastructure</h4>
                  <img 
                    src="/social_post_roads_1782194657992.png" 
                    alt="Social Media Post - Roads" 
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1473842191133-0db174828239?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="post-caption">
                    <strong>Caption Copy:</strong>
                    🛣️ Connecting dreams, bridging futures! Every corner of Suryapura is now accessible with all-weather tarmac roads, LED street lights, and solar safety barriers. Together, we are building a safer and prosperous tomorrow. #Infrastructure #RuralConnectivity #PanchayatProgress #SmartSuryapura
                  </div>
                  <a href="/social_post_roads_1782194657992.png" download className="btn-ghost" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>Download Post B</a>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: MOBILE VIEW */}
          {showcaseTab === 'mobile' && (
            <div className="asset-view-wrapper">
              <div className="asset-meta">
                <h3>Mobile App Interface Concept</h3>
                <p>Premium mobile screenshot showing the live mobile-responsive view of the Suryapura Village Portal dashboard with its digital ID and Panchayat services grid.</p>
              </div>
              <div className="mockup-mobile-container">
                <img 
                  src="/mobile_view_mockup_1782194678317.png" 
                  alt="Mobile view screenshot"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80";
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'center' }}>
                <a href="/mobile_view_mockup_1782194678317.png" download className="btn-primary">Download Mobile Mockup</a>
              </div>
            </div>
          )}

          {/* DESIGN DECISIONS EXPLANATION */}
          <section className="showcase-intro" style={{ marginTop: '3rem' }}>
            <h2 style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>🧑‍💻 Design System & Theme Analysis</h2>
            
            <div className="choices-grid">
              
              <div className="choice-card">
                <h4>🌾 Harmony Palette</h4>
                <p>
                  We avoided generic flat colors and instead designed a custom palette inspired by rural India: <strong>Forest Green</strong> representing crop fertility & agriculture, <strong>Rich Amber</strong> symbolizing the morning sun (Suryapura) & hope, and **Warm Terracotta/Cream** tones suggesting local earthen houses.
                </p>
              </div>

              <div className="choice-card">
                <h4>🪪 Empathetic UX Architecture</h4>
                <p>
                  Rural audiences value clarity and digital trust. We implemented clear visual badges, dynamic counts, direct e-services cards, and multilingual touchpoints (such as the Hindi tag "जन सेवा" and "डिजिटल ग्राम सभा") to assure citizens of their local digital identity.
                </p>
              </div>

              <div className="choice-card">
                <h4>📱 Mobile-First Paradigm</h4>
                <p>
                  Most rural users access the web via mobile devices. The app template incorporates responsive grids, stackable tables, fluid navigation menus, and clean high-contrast dark themes to minimize screen glare and ensure readability in sunlight.
                </p>
              </div>

            </div>
          </section>

        </div>
      )}

    </div>
  );
}

export default App;
