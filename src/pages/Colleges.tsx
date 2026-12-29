import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { programs } from '../data/mockData';
import { ProgramCard } from '../components/Cards';
import './pages.css';

export default function Colleges() {
  // Select advanced programs for colleges
  const collegePrograms = programs.filter(p => 
    ['Artificial Intelligence', 'Machine Learning', 'Robotics', 'IoT', 'Automation', 'Computer Vision', 'Drone Technology', 'Embedded Systems'].includes(p.title)
  );

  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">PREPARE STUDENTS<br/>FOR THE TECHNOLOGIES OF TOMORROW.</h1>
            <p className="page-subtitle">
              Advanced technical programs and innovation labs for engineering and science colleges.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          
          <section>
            <ScrollReveal>
              <h2 className="section-title text-center mb-12">COLLEGE PROGRAMS</h2>
            </ScrollReveal>
            <div className="grid grid-3 mb-12">
              {collegePrograms.map((program, index) => (
                <ScrollReveal key={program.id} delay={(index % 3) * 0.1}>
                  <ProgramCard program={program} />
                </ScrollReveal>
              ))}
            </div>
            
            <div className="text-center" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/book-a-demo" className="btn-primary">DISCUSS A COLLEGE PROGRAM</Link>
            </div>
          </section>

        </div>
      </div>
    </PageTransition>
  );
}
