import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { programs } from '../data/mockData';
import './pages.css';

export default function Technologies() {
  // Using programs data as technologies since they overlap significantly
  const technologies = programs;

  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">TECHNOLOGIES<br/>STUDENTS BUILD WITH.</h1>
            <p className="page-subtitle">
              An interactive library of the hardware and software our students master.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          <div className="grid grid-3">
            {technologies.map((tech, index) => (
              <ScrollReveal key={tech.id} delay={(index % 6) * 0.1}>
                <div className="card tech-card">
                  <div className="card-image">
                    <img src={tech.image} alt={tech.title} loading="lazy" />
                  </div>
                  <div className="card-content">
                    <h3>{tech.title}</h3>
                    <p>{tech.description}</p>
                    <div className="mt-4">
                      <Link to={`/programs/${tech.id}`} className="card-link">
                        EXPLORE TECHNOLOGY
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
