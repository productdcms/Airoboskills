import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import './pages.css';

export default function About() {
  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">WE BELIEVE<br/>EVERY STUDENT<br/>CAN BUILD.</h1>
            <p className="page-subtitle">
              Empowering the next generation with the tools, knowledge, and confidence to innovate.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          
          <div className="content-section">
            <div className="grid grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <ScrollReveal direction="right">
                <h2>Our Mission</h2>
                <p>
                  Make emerging technologies accessible through practical, hands-on publications and learning resources. As a commercial publisher, we bridge the gap between theory and real-world application with clear, industry-ready content.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="left">
                <h2>Our Vision</h2>
                <p>
                  Create a generation of students who don't just consume technology — they understand it, build it and innovate with it. We envision a future where every student is a creator.
                </p>
              </ScrollReveal>
            </div>
          </div>

          <div className="content-section" style={{ marginTop: '6rem' }}>
            <ScrollReveal>
              <h2 className="text-center mb-12">Our Education Philosophy</h2>
            </ScrollReveal>
            <div className="grid grid-3">
              <ScrollReveal delay={0.1}>
                <div className="step">
                  <h3>LEARN BY DOING</h3>
                  <p>Theory is important, but practical application is where real understanding happens. Our programs are 80% practical.</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="step">
                  <h3>EMBRACE FAILURE</h3>
                  <p>In hardware and coding, things break. We teach students to debug, troubleshoot, and iterate resiliently.</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <div className="step">
                  <h3>SOLVE REAL PROBLEMS</h3>
                  <p>Projects aren't just toys. We encourage students to build systems that address real-world environmental and social issues.</p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="content-section text-center" style={{ marginTop: '6rem' }}>
            <ScrollReveal>
              <h2 className="mb-6">Partner with AIROBOSKILLS Publishing</h2>
              <Link to="/book-a-demo" className="btn-primary">WORK WITH AIROBOSKILLS</Link>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
