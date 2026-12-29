import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { EventCard } from '../components/Cards';
import { events } from '../data/mockData';
import './pages.css';

export default function Events() {
  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">LEARN. COMPETE.<br/>INNOVATE.</h1>
            <p className="page-subtitle">
              Join our hackathons, workshops, and robotics competitions designed to push the boundaries of student innovation.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          <div className="grid grid-3">
            {events.map((event, index) => (
              <ScrollReveal key={event.id} delay={(index % 6) * 0.1}>
                <EventCard event={event} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
