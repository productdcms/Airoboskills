import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { projects } from '../data/mockData';
import NotFound from './NotFound';
import './pages.css';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return <NotFound />;
  }

  return (
    <PageTransition>
      <div className="detail-hero">
        <img src={project.image} alt={project.title} className="detail-hero-bg" />
        <div className="detail-overlay"></div>
        <div className="detail-hero-content container">
          <ScrollReveal>
            <div className="detail-category">{project.category}</div>
            <h1 className="detail-title">{project.title}</h1>
            <p className="page-subtitle text-center mx-auto" style={{ color: 'var(--text-primary)' }}>
              {project.description}
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div className="content-section">
            <ScrollReveal>
              <h2>Project Overview</h2>
              <p>
                The {project.title} is an innovative solution built by our students. It leverages {project.technology} to address real-world challenges in a hands-on learning environment.
              </p>
            </ScrollReveal>
          </div>

          <div className="content-section">
            <ScrollReveal delay={0.1}>
              <h2>Technologies Used</h2>
              <ul>
                <li>Hardware: Custom assembled sensors and processors</li>
                <li>Software: Embedded programming and logic control</li>
                <li>Core stack: {project.technology}</li>
              </ul>
            </ScrollReveal>
          </div>

          <div className="content-section text-center" style={{ marginTop: '5rem', padding: '3rem', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <ScrollReveal>
              <h2 style={{ marginBottom: '1rem' }}>Build projects like this</h2>
              <p style={{ marginBottom: '2rem' }}>Bring our project-based curriculum to your students.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/book-a-demo" className="btn-primary">BUILD A SIMILAR PROJECT</Link>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
