import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { programs } from '../data/mockData';
import { ProgramCard } from '../components/Cards';
import './pages.css';

export default function Schools() {
  const schoolPrograms = programs.slice(0, 6);

  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">BRING THE FUTURE<br/>INTO YOUR CLASSROOM.</h1>
            <p className="page-subtitle">
              We work with schools to establish robotics labs, conduct hands-on workshops, and implement comprehensive STEM curricula.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          
          <section className="mb-12">
            <ScrollReveal>
              <h2 className="section-title text-center mb-12">HOW WE WORK WITH SCHOOLS</h2>
              <div className="steps-container grid grid-4 mb-12">
                <div className="step">
                  <div className="step-number">01</div>
                  <h3>CONSULTATION</h3>
                  <p>We analyze your school's requirements and current infrastructure.</p>
                </div>
                <div className="step">
                  <div className="step-number">02</div>
                  <h3>PROGRAM DESIGN</h3>
                  <p>Customizing the curriculum for your specific grades and students.</p>
                </div>
                <div className="step">
                  <div className="step-number">03</div>
                  <h3>IMPLEMENTATION</h3>
                  <p>Setting up labs, providing kits, and training teachers.</p>
                </div>
                <div className="step">
                  <div className="step-number">04</div>
                  <h3>EVALUATION</h3>
                  <p>Measuring student project outcomes and continuous improvement.</p>
                </div>
              </div>
            </ScrollReveal>
          </section>

          <section>
            <ScrollReveal>
              <h2 className="section-title text-center mb-12">SCHOOL PROGRAMS</h2>
            </ScrollReveal>
            <div className="grid grid-3 mb-12">
              {schoolPrograms.map((program, index) => (
                <ScrollReveal key={program.id} delay={(index % 3) * 0.1}>
                  <ProgramCard program={program} />
                </ScrollReveal>
              ))}
            </div>
            
            <div className="text-center" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/book-a-demo" className="btn-primary">REQUEST SCHOOL DEMO</Link>
              <Link to="/contact" className="btn-secondary">CONTACT OUR TEAM</Link>
            </div>
          </section>

        </div>
      </div>
    </PageTransition>
  );
}
