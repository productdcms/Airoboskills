import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { events } from '../data/mockData';
import NotFound from './NotFound';
import './pages.css';

export default function EventDetail() {
  const { eventId } = useParams();
  const event = events.find(p => p.id === eventId);

  if (!event) {
    return <NotFound />;
  }

  return (
    <PageTransition>
      <div className="detail-hero">
        <img src={event.image} alt={event.title} className="detail-hero-bg" />
        <div className="detail-overlay"></div>
        <div className="detail-hero-content container">
          <ScrollReveal>
            <div className="detail-category">EVENT</div>
            <h1 className="detail-title">{event.title}</h1>
            <p className="page-subtitle text-center mx-auto" style={{ color: 'var(--text-primary)' }}>
              {event.description}
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div className="content-section">
            <ScrollReveal>
              <h2>Event Overview</h2>
              <p>
                {event.title} is an exciting opportunity for students to showcase their technical skills and collaborate with peers on challenging technology problems.
              </p>
            </ScrollReveal>
          </div>

          <div className="content-section">
            <ScrollReveal delay={0.1}>
              <h2>What to Expect</h2>
              <ul>
                <li>Intensive hands-on challenges and problem solving</li>
                <li>Mentorship from industry professionals</li>
                <li>Networking with like-minded students and educators</li>
                <li>Demonstration of cutting edge technology</li>
              </ul>
            </ScrollReveal>
          </div>

          <div className="content-section text-center" style={{ marginTop: '5rem', padding: '3rem', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <ScrollReveal>
              <h2 style={{ marginBottom: '1rem' }}>Host this event</h2>
              <p style={{ marginBottom: '2rem' }}>We can help you organize a similar event at your institution.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/book-a-demo" className="btn-primary">ORGANIZE AN EVENT</Link>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
