import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { programs } from '../data/mockData';
import NotFound from './NotFound';
import './pages.css';

export default function ProgramDetail() {
  const { programId } = useParams();
  const program = programs.find(p => p.id === programId);

  if (!program) {
    return <NotFound />;
  }

  return (
    <PageTransition>
      <div className="detail-hero">
        <img src={program.image} alt={program.title} className="detail-hero-bg" />
        <div className="detail-overlay"></div>
        <div className="detail-hero-content container">
          <ScrollReveal>
            <div className="detail-category">{program.category}</div>
            <h1 className="detail-title">{program.title}</h1>
            <p className="page-subtitle text-center mx-auto" style={{ color: 'var(--text-primary)' }}>
              {program.description}
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div className="content-section">
            <ScrollReveal>
              <h2>Program Introduction</h2>
              <p>
                The {program.title} program is designed to provide students with a comprehensive understanding of {program.category.toLowerCase()} concepts through hands-on projects and theoretical foundations.
              </p>
              <p>
                Students will engage in practical activities, build real-world systems, and develop the critical thinking skills necessary for the future of technology.
              </p>
            </ScrollReveal>
          </div>

          <div className="content-section">
            <ScrollReveal delay={0.1}>
              <h2>What Students Learn</h2>
              <ul>
                <li>Fundamental principles and theories of {program.title}.</li>
                <li>Hands-on experience with industry-standard tools and platforms.</li>
                <li>Problem-solving through project-based learning.</li>
                <li>Collaboration and teamwork in a lab environment.</li>
              </ul>
            </ScrollReveal>
          </div>

          <div className="content-section text-center" style={{ marginTop: '5rem', padding: '3rem', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <ScrollReveal>
              <h2 style={{ marginBottom: '1rem' }}>Interested in this program?</h2>
              <p style={{ marginBottom: '2rem' }}>Bring the {program.title} program to your institution.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/book-a-demo" className="btn-primary">BOOK A DEMO</Link>
                <Link to="/contact" className="btn-secondary">CONTACT US</Link>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
