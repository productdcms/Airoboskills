import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import HeroShowcase from '../components/HeroShowcase';
import ScrollReveal from '../components/ScrollReveal';
import AiroboLogo from '../components/AiroboLogo';
import { BlueprintRobotScene } from '../components/Industrial3DScenes';
import { projects } from '../data/mockData';
import './Home.css';

const partnerMarks = [
  'ROBOTICS',
  'AI LABS',
  'IOT CORE',
  'DRONE TECH',
  'EMBEDDED',
  'AUTOMATION',
];

const capabilities = [
  {
    id: 'automation',
    title: 'SMART AUTOMATION',
    desc: 'Structured publishing on autonomous logic, actuators, and reliable control loops.',
    image: '/projects/line-following-robot.jpg',
    offset: 'row1-a',
  },
  {
    id: 'publishing',
    title: 'SMART PUBLISHING',
    desc: 'High-precision technical books, schematics, and lab manuals built for real engineering.',
    image: '/projects/smart-home-automation.jpg',
    offset: 'row1-b',
  },
  {
    id: 'vision',
    title: 'AI AND MACHINE VISION',
    desc: 'Hands-on computer vision, neural networks, and camera-guided detection projects.',
    image: '/projects/ai-object-detection-robot.jpg',
    offset: 'row2-a',
  },
  {
    id: 'robotics',
    title: 'INDUSTRIAL ROBOTICS',
    desc: 'Complete guides covering kinematic arms, sensors, microcontrollers, and IoT systems.',
    image: '/programs/robotics.jpg',
    offset: 'row2-b',
  },
];

const testimonials = [
  {
    name: 'Daniel Morgan',
    role: 'CHIEF TECHNOLOGY OFFICER',
    quote: 'AIROBOSKILLS transformed how our teams reference and build intelligent automation and robotics systems.',
    image: '/projects/iot-monitoring-system.jpg',
  },
  {
    name: 'Priya Nair',
    role: 'HARDWARE PUBLISHING LEAD',
    quote: 'Clear schematics, accurate code, and real working projects make every title immediately actionable.',
    image: '/projects/voice-controlled-robot.jpg',
  },
  {
    name: 'Marcus Chen',
    role: 'ROBOTICS ENGINEER',
    quote: 'From Arduino to autonomous drones, their commercial catalog sets the benchmark for practical rigor.',
    image: '/projects/autonomous-drone.jpg',
  },
  {
    name: 'Elena Ross',
    role: 'TECHNICAL DIRECTOR',
    quote: 'The precision and clarity of their AI and machine vision publications accelerate every prototype.',
    image: '/projects/facial-recognition.jpg',
  },
];

const categories = ['ALL PROJECTS', 'AI', 'ROBOTICS', 'IOT', 'DRONES'];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('ALL PROJECTS');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const filteredProjects =
    activeCategory === 'ALL PROJECTS'
      ? projects.slice(0, 5)
      : projects.filter((p) => p.category.toUpperCase() === activeCategory).slice(0, 5);

  const currentTestimonial = testimonials[activeTestimonial];

  const handlePrev = () =>
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <PageTransition>
      <div className="home-page">
        {/* 1. INDUSTRIAL FULL-BLEED HERO WITH 3D GRIPPER ARM */}
        <HeroShowcase />

        {/* 2. POWERING INDUSTRIES LOGO STRIP */}
        <section className="ind-industries-strip">
          <div className="container">
            <div className="ind-industries-top">
              <h2>
                <span className="ind-slash">//</span>
                POWERING THE<br />
                WORLD&apos;S LEADING<br />
                <span className="ind-muted">INDUSTRIES</span>
              </h2>
              <p className="ind-side-copy">
                Connecting innovation, technology, and publishing to build smarter, real-world automation.
              </p>
            </div>
            <div className="ind-logo-row">
              {partnerMarks.map((mark) => (
                <div key={mark} className="ind-logo-cell">
                  <span>{mark}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ABOUT US SPLIT SECTION (ORANGE METRIC PANEL + MISSION) */}
        <section className="ind-about-section section-padding">
          <div className="container">
            <div className="ind-about-grid">
              {/* Left Signal-Orange Performance Panel */}
              <ScrollReveal>
                <div className="ind-orange-panel">
                  <div className="orange-panel-top">
                    <div className="op-stat">
                      <span className="op-eyebrow">SYSTEM PERFORMANCE</span>
                      <strong>88% <small>+12%</small></strong>
                      <span className="op-sub">PRACTICAL READINESS</span>
                    </div>
                    <div className="op-gauge">
                      <span>96%</span>
                    </div>
                  </div>

                  <div className="orange-panel-visual">
                    <img src="/robot-head.jpg" alt="Precision robotics assembly" />
                  </div>

                  <div className="orange-panel-bottom">
                    <strong>92% <small>+16%</small></strong>
                    <span>READER OUTPUT &amp; CLARITY</span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right Content */}
              <ScrollReveal delay={0.12}>
                <div className="ind-about-right">
                  <div className="ind-about-header-row">
                    <AiroboLogo size="sm" />
                    <span className="ind-mono-tag">ABOUT US</span>
                  </div>

                  <h2 className="ind-section-heading">
                    <span className="ind-slash">//</span>
                    REDEFINING<br />
                    <span className="ind-muted">PUBLISHING</span> PERFORMANCE<br />
                    <span className="ind-muted">FOR A SUSTAINABLE<br />FUTURE</span>
                  </h2>

                  <div className="ind-about-subgrid">
                    <div className="ind-about-thumb">
                      <img src="/programs/robotics.jpg" alt="Robotics kit" />
                    </div>
                    <div className="ind-about-copy-col">
                      <div className="ind-dot-cluster" aria-hidden="true">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <span key={i} />
                        ))}
                      </div>
                      <p>
                        We publish advanced AI, robotics, and automation resources designed to simplify engineering clarity and accelerate real-world builds.
                      </p>
                      <Link to="/about" className="btn-ind">
                        <span>Learn More</span>
                        <span className="btn-ind-sq">
                          <ArrowRight size={15} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 4. WHAT WE DO — STAGGERED 4-CARD PRECISION GRID */}
        <section className="ind-whatwedo-section section-padding">
          <div className="container">
            <div className="ind-whatwedo-header">
              <div className="ind-estd-col">
                <span className="ind-mono-tag">CATALOG</span>
                <small>150+ TITLES</small>
              </div>
              <div className="ind-whatwedo-title-col">
                <div className="ind-about-header-row">
                  <AiroboLogo size="sm" />
                  <span className="ind-mono-tag">WHAT WE DO</span>
                </div>
                <h2 className="ind-section-heading mt-4">
                  <span className="ind-slash">//</span>
                  ENGINEERED<br />
                  FOR UNMATCHED <span className="ind-muted">PRECISION</span><br />
                  <span className="ind-muted">AND RELIABILITY</span>
                </h2>
              </div>
              <p className="ind-side-copy">
                Explore the structured engineering rigor and practical power behind every published series.
              </p>
            </div>

            <div className="ind-cap-grid">
              {capabilities.map((cap, idx) => (
                <ScrollReveal key={cap.id} delay={idx * 0.08}>
                  <div className={`ind-cap-card ${cap.offset}`}>
                    <div className="ind-cap-top">
                      <h3>
                        <span className="ind-slash">//</span>
                        {cap.title}
                      </h3>
                      <div className="ind-cap-thumb">
                        <img src={cap.image} alt={cap.title} loading="lazy" />
                      </div>
                    </div>
                    <div className="ind-dot-cluster" aria-hidden="true">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span key={i} />
                      ))}
                    </div>
                    <p>{cap.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DARK SLATE TECHNICAL BLUEPRINT SECTION (REAL 3D WIREFRAME ARM) */}
        <section className="ind-blueprint-section">
          <div className="ind-blueprint-grid-bg" aria-hidden="true" />
          <div className="container ind-blueprint-inner">
            <div className="ind-blueprint-header">
              <h2>
                <span className="ind-slash">//</span>
                ENGINEERED FOR<br />
                UNMATCHED <span className="bp-muted">PRECISION</span><br />
                <span className="bp-muted">AND RELIABILITY</span>
              </h2>
              <div className="ind-blueprint-brand">
                <AiroboLogo size="sm" textColor="#FFFFFF" />
                <span>RELIABLE PERFORMANCE</span>
              </div>
            </div>

            <div className="ind-blueprint-stage">
              <div className="bp-callout callout-tl">
                <span className="bp-dot" />
                <div>
                  <strong>6-Axis</strong>
                  <small>Multi-joint kinematics</small>
                </div>
              </div>
              <div className="bp-callout callout-tr">
                <span className="bp-dot" />
                <div>
                  <strong>AI Vision</strong>
                  <small>Real-time guidance</small>
                </div>
              </div>
              <div className="bp-callout callout-br">
                <span className="bp-dot" />
                <div>
                  <strong>24/7</strong>
                  <small>Continuous precision</small>
                </div>
              </div>

              <BlueprintRobotScene />
            </div>

            <div className="ind-blueprint-bottom">
              <div className="ind-bp-copy-col">
                <p>
                  Enhancing modern engineering with synced motion, smart control, and clear technical publications.
                </p>
                <Link to="/programs" className="btn-ind">
                  <span>Learn More</span>
                  <span className="btn-ind-sq">
                    <ArrowRight size={15} />
                  </span>
                </Link>
              </div>

              {/* Crisp White Precision Performance Chart Card */}
              <div className="ind-perf-card">
                <div className="perf-card-left">
                  <span className="ind-mono-tag">ACCURACY</span>
                  <strong>98.5%</strong>
                  <small>PRECISION AT EVERY STEP</small>
                </div>
                <div className="perf-card-chart">
                  <svg viewBox="0 0 260 110" aria-hidden="true">
                    <line x1="0" y1="25" x2="260" y2="25" stroke="#ECECEC" />
                    <line x1="0" y1="55" x2="260" y2="55" stroke="#ECECEC" />
                    <line x1="0" y1="85" x2="260" y2="85" stroke="#ECECEC" />
                    <path
                      d="M4,90 C40,78 75,38 118,52 C158,64 198,28 256,16"
                      fill="none"
                      stroke="#FF5511"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M4,96 C46,84 82,66 130,60 C175,54 210,36 256,28"
                      fill="none"
                      stroke="#2D3236"
                      strokeWidth="1.8"
                      strokeDasharray="4 3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PROJECTS SHOWCASE */}
        <section className="ind-projects-section section-padding">
          <div className="container">
            <div className="ind-projects-layout">
              {/* Left Category Filter Rail */}
              <aside className="ind-proj-sidebar">
                <span className="ind-sidebar-eyebrow">CATEGORIES</span>
                <ul>
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        className={activeCategory === cat ? 'active' : ''}
                        onClick={() => setActiveCategory(cat)}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* Right Content Grid */}
              <div className="ind-proj-main">
                <div className="ind-about-header-row">
                  <AiroboLogo size="sm" />
                  <span className="ind-mono-tag">PROJECTS</span>
                </div>

                <h2 className="ind-section-heading mt-4 mb-8">
                  <span className="ind-slash">//</span>
                  <span className="ind-muted">TURNING ENGINEERING</span><br />
                  IDEAS INTO <span className="ind-muted">REAL STUFF</span>
                </h2>

                <div className="ind-proj-grid">
                  {filteredProjects.map((project, idx) => (
                    <ScrollReveal key={project.id} delay={idx * 0.06}>
                      <Link to={`/projects/${project.id}`} className="ind-proj-card">
                        <div className="ind-proj-img">
                          <img src={project.image} alt={project.title} loading="lazy" />
                        </div>
                        <div className="ind-proj-meta">
                          <div>
                            <h3>{project.title}</h3>
                            <span>{project.technology}</span>
                          </div>
                          <small className="ind-proj-idx">0{idx + 1}</small>
                        </div>
                      </Link>
                    </ScrollReveal>
                  ))}

                  <div className="ind-proj-cta-box">
                    <p>
                      Explore how our published AI and robotics blueprints translate into working, future-ready hardware.
                    </p>
                    <Link to="/projects" className="btn-ind">
                      <span>Explore All</span>
                      <span className="btn-ind-sq">
                        <ArrowRight size={15} />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. TESTIMONIALS */}
        <section className="ind-testimonials-section section-padding">
          <div className="container">
            <div className="ind-test-grid">
              <div className="ind-test-left">
                <div className="ind-about-header-row">
                  <AiroboLogo size="sm" />
                  <span className="ind-mono-tag">TESTIMONIAL</span>
                </div>

                <h2 className="ind-section-heading mt-4">
                  <span className="ind-slash">//</span>
                  TRUSTED BY THOSE <span className="ind-muted">WHO<br />BUILD THE FUTURE</span>
                </h2>

                <p className="ind-side-copy mt-4">
                  See how our commercial publications elevate precision, clarity, and real-world engineering output.
                </p>

                <div className="ind-avatar-strip">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.name}
                      type="button"
                      className={`ind-avatar-btn ${idx === activeTestimonial ? 'active' : ''}`}
                      onClick={() => setActiveTestimonial(idx)}
                      aria-label={`Select testimonial from ${t.name}`}
                    >
                      <span>{t.name.split(' ').map((n) => n[0]).join('')}</span>
                      <small>{t.name.split(' ')[0]}</small>
                    </button>
                  ))}
                </div>

                <div className="ind-test-nav">
                  <div className="ind-test-dots">
                    {testimonials.map((_, idx) => (
                      <span key={idx} className={idx === activeTestimonial ? 'active' : ''} />
                    ))}
                  </div>
                  <div className="ind-test-arrows">
                    <button type="button" onClick={handlePrev} aria-label="Previous testimonial">
                      <ArrowLeft size={15} />
                    </button>
                    <button type="button" className="orange" onClick={handleNext} aria-label="Next testimonial">
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="ind-test-right">
                <div className="ind-test-hw-preview">
                  <img src={currentTestimonial.image} alt={currentTestimonial.name} />
                </div>
                <div className="ind-test-quote-box">
                  <span className="quote-mark">“</span>
                  <blockquote>{currentTestimonial.quote}</blockquote>
                  <div className="quote-author">
                    <strong>{currentTestimonial.name}</strong>
                    <small>{currentTestimonial.role}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
