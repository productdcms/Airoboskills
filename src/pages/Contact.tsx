import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import './pages.css';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">LET'S BUILD<br/>THE FUTURE TOGETHER.</h1>
            <p className="page-subtitle">
              Reach out to us to learn more about our programs or discuss a partnership.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          <ScrollReveal delay={0.2}>
            <div className="form-container">
              {status === 'success' ? (
                <div className="text-center" style={{ padding: '3rem 0' }}>
                  <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.5rem', marginBottom: '1rem' }}>Enquiry Submitted</h3>
                  <p>Thank you. Your enquiry has been submitted successfully.</p>
                  <button className="btn-primary mt-8" onClick={() => setStatus('idle')}>SEND ANOTHER</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                    <div className="form-group">
                      <label htmlFor="name">Name</label>
                      <input type="text" id="name" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input type="tel" id="phone" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="designation">Designation</label>
                      <input type="text" id="designation" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="institutionName">Institution Name</label>
                      <input type="text" id="institutionName" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="institutionType">Institution Type</label>
                      <select id="institutionType" className="form-control" required>
                        <option value="">Select Type</option>
                        <option value="School">School</option>
                        <option value="College">College</option>
                        <option value="University">University</option>
                        <option value="Training Institute">Training Institute</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="interestedProgram">Interested Program</label>
                    <select id="interestedProgram" className="form-control" required>
                      <option value="">Select Program</option>
                      <option value="AI">AI</option>
                      <option value="Robotics">Robotics</option>
                      <option value="STEM">STEM</option>
                      <option value="Coding">Coding</option>
                      <option value="IoT">IoT</option>
                      <option value="Custom Program">Custom Program</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" className="form-control" required></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-primary" 
                    disabled={status === 'loading'}
                    style={{ width: '100%', marginTop: '1rem' }}
                  >
                    {status === 'loading' ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
