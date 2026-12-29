import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <div className="section-padding" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <h1 style={{ fontSize: '6rem', fontWeight: 900, color: 'var(--accent-cyan)', marginBottom: '1rem', lineHeight: 1 }}>404</h1>
        <h2 className="section-title mb-6">LOOKS LIKE THIS<br/>PAGE GOT LOST.</h2>
        <p className="section-description mx-auto mb-8">The page you are looking for does not exist or has been moved.</p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link to="/" className="btn-secondary">BACK TO HOME</Link>
          <Link to="/programs" className="btn-primary">EXPLORE PROGRAMS</Link>
        </div>
      </div>
    </PageTransition>
  );
}
