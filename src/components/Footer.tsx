import { Link } from 'react-router-dom';
import AiroboLogo from './AiroboLogo';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ind-footer">
      <div className="container ind-footer-inner">
        <div className="ind-footer-brand">
          <AiroboLogo size="lg" textColor="#FFFFFF" />
          <p className="ind-footer-tagline">
            Commercial publisher of intelligent AI, robotics, drones, and IoT books, curriculum guides, and buildable learning kits.
          </p>
          <div className="ind-footer-socials">
            <a href="https://linkedin.com/company/airoboskills" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://instagram.com/airoboskills" target="_blank" rel="noopener noreferrer" aria-label="Instagram">ig</a>
            <a href="https://youtube.com/@airoboskills" target="_blank" rel="noopener noreferrer" aria-label="YouTube">yt</a>
          </div>
        </div>

        <div className="ind-footer-cols">
          <div className="ind-footer-col">
            <h4>SOLUTIONS</h4>
            <ul>
              <li><Link to="/programs/robotics">Robotics Systems</Link></li>
              <li><Link to="/programs/artificial-intelligence">AI &amp; Machine Learning</Link></li>
              <li><Link to="/programs/iot">IoT &amp; Sensors</Link></li>
              <li><Link to="/programs/drone-technology">Drone Technology</Link></li>
            </ul>
          </div>
          <div className="ind-footer-col">
            <h4>RESOURCES</h4>
            <ul>
              <li><Link to="/projects">Working Projects</Link></li>
              <li><Link to="/programs">Full Catalog</Link></li>
              <li><Link to="/events">Events &amp; Launches</Link></li>
              <li><Link to="/book-a-demo">Request Demo</Link></li>
            </ul>
          </div>
          <div className="ind-footer-col">
            <h4>COMPANY</h4>
            <ul>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/about">Why Choose Us</Link></li>
              <li><Link to="/contact">Contact Team</Link></li>
              <li><a href="mailto:contact@airoboskills.com">contact@airoboskills.com</a></li>
            </ul>
          </div>
        </div>

        <div className="ind-footer-bottom">
          <span>© {currentYear} AIROBOSKILLS PUBLISHING. ALL RIGHTS RESERVED.</span>
          <div className="ind-footer-legal">
            <Link to="#">PRIVACY POLICY</Link>
            <Link to="#">TERMS &amp; CONDITIONS</Link>
          </div>
        </div>
      </div>

      {/* Subtle robotic arm image anchor at bottom center matching reference */}
      <div className="ind-footer-hero-glow" aria-hidden="true">
        <img src="/robot-standing.jpg" alt="" />
      </div>
    </footer>
  );
}
